import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKFLOW_PATH = path.resolve(__dirname, '../workflows/pr-automation.yml');
const workflowYaml = fs.readFileSync(WORKFLOW_PATH, 'utf8');

function extractScriptFromWorkflow(yamlText) {
  const lines = yamlText.split(/\r?\n/);
  const scriptLineIdx = lines.findIndex((line) => /^\s*script:\s*\|\s*$/.test(line));
  assert.ok(scriptLineIdx !== -1, 'No se encontró el bloque script: | en pr-automation.yml');

  const baseIndent = lines[scriptLineIdx].match(/^(\s*)/)[1].length;
  const scriptLines = [];
  let contentIndent = null;

  for (let i = scriptLineIdx + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.trim() === '') {
      scriptLines.push('');
      continue;
    }
    const indent = line.match(/^(\s*)/)[1].length;
    if (indent <= baseIndent) break;
    if (contentIndent === null) contentIndent = indent;
    scriptLines.push(line.slice(contentIndent));
  }

  return scriptLines.join('\n');
}

const workflowScript = extractScriptFromWorkflow(workflowYaml);
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

function createHarness(options = {}) {
  const {
    eventName = 'pull_request_target',
    actor = 'dev-author',
    payload = {},
    envOverrides = {},
    issuesByNumber = {},
    allIssues = [],
    checkRuns = [],
    commitStatuses = [],
    branchRules = [],
    checksError = null,
    statusesError = null,
    projectToken = '',
  } = options;

  const calls = {
    issuesUpdate: [],
    issuesAddAssignees: [],
    issuesCreateComment: [],
    pullsUpdate: [],
    pullsRequestReviewers: [],
    projectGraphql: [],
    projectClientAuths: [],
  };

  const logs = { info: [], warning: [] };
  const core = {
    info: (msg) => logs.info.push(msg),
    warning: (msg) => logs.warning.push(msg),
  };

  class FakeOctokit {
    constructor(opts = {}) {
      this.auth = opts.auth;
      if (opts.auth) {
        calls.projectClientAuths.push('configured');
      }
    }

    async graphql(query, variables) {
      calls.projectGraphql.push({ query, variables });
      if (query.includes('addProjectV2ItemById')) {
        return { addProjectV2ItemById: { item: { id: `PVTI_${variables.contentId}` } } };
      }
      if (query.includes('updateProjectV2ItemFieldValue')) {
        return { updateProjectV2ItemFieldValue: { projectV2Item: { id: variables.itemId } } };
      }
      return {};
    }
  }

  const github = new FakeOctokit();
  github.rest = {
    issues: {
      get: async ({ issue_number }) => {
        const iss = issuesByNumber[issue_number];
        if (!iss) {
          const err = new Error('Not Found');
          err.status = 404;
          throw err;
        }
        return { data: iss };
      },
      listForRepo: async () => ({ data: allIssues }),
      update: async (args) => {
        calls.issuesUpdate.push(args);
        return { data: { ...issuesByNumber[args.issue_number], state: args.state } };
      },
      addAssignees: async (args) => {
        calls.issuesAddAssignees.push(args);
        return { data: {} };
      },
      createComment: async (args) => {
        calls.issuesCreateComment.push(args);
        return { data: { id: calls.issuesCreateComment.length } };
      },
    },
    pulls: {
      update: async (args) => {
        calls.pullsUpdate.push(args);
        return { data: {} };
      },
      requestReviewers: async (args) => {
        calls.pullsRequestReviewers.push(args);
        return { data: {} };
      },
    },
    checks: {
      listForRef: async () => {
        if (checksError) throw checksError;
        return { data: { check_runs: checkRuns } };
      },
    },
    repos: {
      getCombinedStatusForRef: async () => {
        if (statusesError) throw statusesError;
        return { data: { state: 'pending', statuses: commitStatuses } };
      },
    },
  };

  github.paginate = async (fn, params) => {
    const res = await fn(params);
    if (Array.isArray(res?.data?.check_runs)) return res.data.check_runs;
    return res?.data || [];
  };

  github.request = async (route) => {
    if (route === 'GET /repos/{owner}/{repo}/rules/branches/{branch}') {
      return { data: branchRules };
    }
    return { data: {} };
  };

  const context = {
    eventName,
    actor,
    repo: { owner: 'test-org', repo: 'test-repo' },
    payload,
  };

  const baseEnv = {
    PROJECT_TOKEN: projectToken,
    PROJECT_ID: 'PVT_TEST_PROJECT',
    STATUS_FIELD_ID: 'PVTSSF_TEST_STATUS',
    STATUS_IN_PROGRESS: 'opt_in_progress',
    STATUS_IN_REVIEW: 'opt_in_review',
    STATUS_DONE: 'opt_done',
    REVIEWER_LOGIN: 'test-reviewer',
    REQUIRED_CHECKS: '',
    ...envOverrides,
  };

  return {
    calls,
    logs,
    run: async () => {
      const savedEnv = { ...process.env };
      Object.assign(process.env, baseEnv);
      try {
        const fn = new AsyncFunction('github', 'context', 'core', workflowScript);
        await fn(github, context, core);
      } finally {
        process.env = savedEnv;
      }
    },
  };
}

function makePullRequest(overrides = {}) {
  return {
    number: 35,
    node_id: 'PR_NODE_35',
    state: 'open',
    draft: false,
    merged: false,
    title: 'docs(backlog): prueba de automatización',
    body: 'Refs #3',
    user: { login: 'dev-author' },
    author_association: 'COLLABORATOR',
    assignees: [],
    requested_reviewers: [],
    head: {
      ref: 'docs/pb01-prueba',
      sha: 'deadbeef123456',
      repo: {
        fork: false,
        full_name: 'test-org/test-repo',
      },
    },
    base: {
      ref: 'develop',
      repo: {
        full_name: 'test-org/test-repo',
      },
    },
    ...overrides,
  };
}

test('YAML aplica mínimo privilegio, guards de pull_request_target, statuses: read y evita github.getOctokit', () => {
  assert.match(workflowYaml, /^permissions:\s*\{\s*\}/m);
  assert.match(workflowYaml, /^\s*checks:\s*read\s*$/m);
  assert.match(workflowYaml, /^\s*statuses:\s*read\s*$/m);
  assert.match(workflowYaml, /!github\.event\.pull_request\.head\.repo\.fork/);
  assert.match(workflowYaml, /github\.event\.pull_request\.head\.repo\.full_name == github\.repository/);
  assert.doesNotMatch(workflowYaml, /github\.getOctokit\s*\(/);
});

test('Cliente de Projects: funciona con y sin PROJECT_TOKEN en actions/github-script@v7', async () => {
  const issue3 = { number: 3, node_id: 'ISS_NODE_3', state: 'open', title: '[PB-01] Tablero', assignees: [] };

  // Sin PROJECT_TOKEN
  const withoutToken = createHarness({
    projectToken: '',
    issuesByNumber: { 3: issue3 },
    allIssues: [issue3],
    payload: {
      action: 'opened',
      sender: { type: 'User' },
      pull_request: makePullRequest({ body: 'Refs #3' }),
    },
  });
  await withoutToken.run();
  assert.equal(withoutToken.calls.projectGraphql.length, 0);
  assert.equal(withoutToken.logs.warning.filter((w) => w.includes('PROJECT_TOKEN')).length, 1);

  // Con PROJECT_TOKEN (usa instancia compatible de Octokit sin github.getOctokit)
  const withToken = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 3: issue3 },
    allIssues: [issue3],
    payload: {
      action: 'opened',
      sender: { type: 'User' },
      pull_request: makePullRequest({ body: 'Refs #3' }),
    },
  });
  await withToken.run();
  assert.equal(withToken.calls.projectClientAuths.length, 1);
  // 2 mutaciones GraphQL por el PR + 2 por el issue #3 abierto (In Review)
  assert.equal(withToken.calls.projectGraphql.length, 4);
});

test('Referencia informativa Refs #3: se conserva sin inyectar Closes #3 y no cierra ni pasa a Done al hacer merge', async () => {
  const issue3 = { number: 3, node_id: 'ISS_NODE_3', state: 'open', title: '[PB-01] Tablero', assignees: [] };

  // Al abrir el PR con Refs #3 no se muta pr.body
  const opened = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 3: issue3 },
    allIssues: [issue3],
    payload: {
      action: 'opened',
      sender: { type: 'User' },
      pull_request: makePullRequest({ body: '## Issue relacionado\nRefs #3 (pendiente validar tablero)' }),
    },
  });
  await opened.run();
  assert.equal(opened.calls.pullsUpdate.length, 0);

  // Al hacer merge con checks en verde, Refs #3 sigue abierto y NO pasa a Done
  const merged = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 3: issue3 },
    allIssues: [issue3],
    checkRuns: [{ name: 'ci-lint', status: 'completed', conclusion: 'success' }],
    payload: {
      action: 'closed',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        state: 'closed',
        merged: true,
        body: '## Issue relacionado\nRefs #3',
      }),
    },
  });
  await merged.run();
  assert.equal(merged.calls.issuesUpdate.length, 0);
  const doneUpdates = merged.calls.projectGraphql.filter(
    (c) => c.variables?.optionId === 'opt_done'
  );
  assert.equal(doneUpdates.length, 1);
  assert.equal(doneUpdates[0].variables.itemId, 'PVTI_PR_NODE_35');
});

test('Incidencia cerrada: no se reabre, no se reasigna y no cambia su estado por rama, título o descripción', async () => {
  const closedIssue27 = {
    number: 27,
    node_id: 'ISS_NODE_27',
    state: 'closed',
    title: '[ID-06] Restringir origen',
    assignees: [],
  };

  // Evento create de rama mencionando #27
  const onBranchCreate = createHarness({
    eventName: 'create',
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 27: closedIssue27 },
    allIssues: [closedIssue27],
    payload: {
      ref_type: 'branch',
      ref: 'fix/27-reglas',
    },
  });
  await onBranchCreate.run();
  assert.equal(onBranchCreate.calls.issuesUpdate.length, 0);
  assert.equal(onBranchCreate.calls.issuesAddAssignees.length, 0);
  assert.equal(onBranchCreate.calls.projectGraphql.length, 0);

  // Evento pull_request_target mencionando #27 en título, rama y cuerpo
  const onPrOpened = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 27: closedIssue27 },
    allIssues: [closedIssue27],
    payload: {
      action: 'opened',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        title: 'docs: seguimiento [ID-06]',
        body: 'Refs #27',
        head: {
          ref: 'fix/27-seguimiento',
          sha: 'abc123',
          repo: { fork: false, full_name: 'test-org/test-repo' },
        },
      }),
    },
  });
  await onPrOpened.run();
  assert.equal(onPrOpened.calls.issuesUpdate.length, 0);
  // Solo asigna el PR al autor, nunca el issue #27 cerrado
  assert.deepEqual(
    onPrOpened.calls.issuesAddAssignees.map((c) => c.issue_number),
    [35]
  );
  // Solo sincroniza PR_NODE_35 en Project, nunca ISS_NODE_27
  assert.ok(
    onPrOpened.calls.projectGraphql.every((c) => c.variables?.contentId !== 'ISS_NODE_27')
  );
});

test('Estado Done bloqueado si hay checks pendientes, fallidos, faltantes o fallo de consulta', async () => {
  const issue18 = { number: 18, node_id: 'ISS_NODE_18', state: 'open', title: '[FE-01] Login', assignees: ['dev-author'] };
  const mergedPrPayload = {
    action: 'closed',
    sender: { type: 'User' },
    pull_request: makePullRequest({
      state: 'closed',
      merged: true,
      body: 'Closes #18',
    }),
  };

  // 1. Check pendiente
  const pendingCase = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    checkRuns: [{ name: 'ci-build', status: 'in_progress', conclusion: null }],
    payload: mergedPrPayload,
  });
  await pendingCase.run();
  assert.equal(pendingCase.calls.issuesUpdate.length, 0);
  assert.equal(pendingCase.calls.projectGraphql.length, 0);
  assert.equal(pendingCase.calls.issuesCreateComment.length, 2);
  assert.match(pendingCase.calls.issuesCreateComment[0].body, /Validaciones pendientes/);

  // 2. Check fallido
  const failedCase = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    checkRuns: [{ name: 'ci-lint', status: 'completed', conclusion: 'failure' }],
    payload: mergedPrPayload,
  });
  await failedCase.run();
  assert.equal(failedCase.calls.issuesUpdate.length, 0);
  assert.equal(failedCase.calls.projectGraphql.length, 0);
  assert.match(failedCase.calls.issuesCreateComment[0].body, /Validaciones fallidas/);

  // 3. Resultado esperado faltante (check requerido ausente y/o sin checks)
  const missingRequiredCase = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    checkRuns: [{ name: 'ci-lint', status: 'completed', conclusion: 'success' }],
    envOverrides: { REQUIRED_CHECKS: 'ci-lint,ci-typecheck' },
    payload: mergedPrPayload,
  });
  await missingRequiredCase.run();
  assert.equal(missingRequiredCase.calls.issuesUpdate.length, 0);
  assert.equal(missingRequiredCase.calls.projectGraphql.length, 0);
  assert.match(missingRequiredCase.calls.issuesCreateComment[0].body, /ci-typecheck \(resultado faltante\)/);

  // 4. Fallo de consulta a GitHub Checks
  const queryErrorCase = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    checksError: new Error('API rate limit'),
    payload: mergedPrPayload,
  });
  await queryErrorCase.run();
  assert.equal(queryErrorCase.calls.issuesUpdate.length, 0);
  assert.equal(queryErrorCase.calls.projectGraphql.length, 0);
  assert.match(queryErrorCase.calls.issuesCreateComment[0].body, /Fallo al consultar check runs/);

  // 5. Commit status fallido (consulta getCombinedStatusForRef / statuses: read)
  const failedStatusCase = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    checkRuns: [{ name: 'ci-lint', status: 'completed', conclusion: 'success' }],
    commitStatuses: [{ context: 'ci/external-gate', state: 'failure' }],
    payload: mergedPrPayload,
  });
  await failedStatusCase.run();
  assert.equal(failedStatusCase.calls.issuesUpdate.length, 0);
  assert.equal(failedStatusCase.calls.projectGraphql.length, 0);
  assert.match(failedStatusCase.calls.issuesCreateComment[0].body, /Validaciones fallidas en commit statuses/);
});

test('Ramas feat/ y feature/: ambas vinculan la misma incidencia abierta sin cerrarla', async () => {
  const makeOpenIssue20 = () => ({
    number: 20,
    node_id: 'ISS_NODE_20',
    state: 'open',
    title: '[FE-03] Formulario de inspección',
    assignees: [],
  });

  for (const branch of ['feat/20-formulario-inspeccion', 'feature/20-formulario-inspeccion']) {
    const onCreate = createHarness({
      eventName: 'create',
      actor: 'dev-author',
      projectToken: 'test-project-token-placeholder',
      issuesByNumber: { 20: makeOpenIssue20() },
      payload: {
        ref_type: 'branch',
        ref: branch,
      },
    });
    await onCreate.run();

    assert.equal(onCreate.calls.issuesUpdate.length, 0, `${branch} no debe cerrar #20`);
    assert.deepEqual(
      onCreate.calls.issuesAddAssignees,
      [{ owner: 'test-org', repo: 'test-repo', issue_number: 20, assignees: ['dev-author'] }],
      `${branch} debe asignar #20`
    );
    const statusUpdates = onCreate.calls.projectGraphql.filter(
      (c) => c.variables?.optionId === 'opt_in_progress'
    );
    assert.equal(statusUpdates.length, 1, `${branch} debe actualizar Project #3 a In Progress`);
    assert.equal(statusUpdates[0].variables.itemId, 'PVTI_ISS_NODE_20');
  }

  // En PR con rama feature/20-... y sin Closes #20: vincula en In Review y al fusionar NO cierra #20
  const onPrOpened = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 20: makeOpenIssue20() },
    payload: {
      action: 'opened',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        body: 'Avance de formulario de inspección',
        head: {
          ref: 'feature/20-formulario-inspeccion',
          sha: 'abc123',
          repo: { fork: false, full_name: 'test-org/test-repo' },
        },
      }),
    },
  });
  await onPrOpened.run();
  assert.equal(onPrOpened.calls.issuesUpdate.length, 0);
  assert.ok(
    onPrOpened.calls.issuesAddAssignees.some((c) => c.issue_number === 20),
    'feature/20-... debe asignar #20 al abrir PR'
  );
  assert.ok(
    onPrOpened.calls.projectGraphql.some(
      (c) => c.variables?.itemId === 'PVTI_ISS_NODE_20' && c.variables?.optionId === 'opt_in_review'
    ),
    'feature/20-... debe mover #20 a In Review'
  );

  const onPrMerged = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 20: makeOpenIssue20() },
    checkRuns: [{ name: 'Ejecutar pruebas unitarias de pr-automation.yml', status: 'completed', conclusion: 'success' }],
    payload: {
      action: 'closed',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        state: 'closed',
        merged: true,
        body: 'Avance de formulario de inspección',
        head: {
          ref: 'feature/20-formulario-inspeccion',
          sha: 'abc123',
          repo: { fork: false, full_name: 'test-org/test-repo' },
        },
      }),
    },
  });
  await onPrMerged.run();
  assert.equal(onPrMerged.calls.issuesUpdate.length, 0, 'Merge con feature/20-... sin Closes #20 no cierra #20');
  assert.ok(
    onPrMerged.calls.projectGraphql.every((c) => c.variables?.contentId !== 'ISS_NODE_20'),
    'Merge con feature/20-... sin Closes #20 no mueve #20 a Done'
  );
});

test('Transición válida a Done: checks requeridos satisfactorios + Closes #18 y conserva Refs #3', async () => {
  const issue3 = { number: 3, node_id: 'ISS_NODE_3', state: 'open', title: '[PB-01] Tablero', assignees: ['dev-author'] };
  const issue18 = { number: 18, node_id: 'ISS_NODE_18', state: 'open', title: '[FE-01] Login', assignees: ['dev-author'] };

  const validDone = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 3: issue3, 18: issue18 },
    allIssues: [issue3, issue18],
    branchRules: [
      {
        type: 'required_status_checks',
        parameters: { required_status_checks: [{ context: 'ci-lint' }, { context: 'ci-build' }] },
      },
    ],
    checkRuns: [
      { name: 'ci-lint', status: 'completed', conclusion: 'success' },
      { name: 'ci-build', status: 'completed', conclusion: 'success' },
    ],
    payload: {
      action: 'closed',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        state: 'closed',
        merged: true,
        body: 'Closes #18\nRefs #3',
      }),
    },
  });

  await validDone.run();

  // Solo cierra #18, no #3
  assert.equal(validDone.calls.issuesUpdate.length, 1);
  assert.equal(validDone.calls.issuesUpdate[0].issue_number, 18);
  assert.equal(validDone.calls.issuesUpdate[0].state, 'closed');
  assert.equal(validDone.calls.issuesUpdate[0].state_reason, 'completed');

  // Solo mueve a Done #18 y el PR #35, no #3
  const doneItems = validDone.calls.projectGraphql
    .filter((c) => c.variables?.optionId === 'opt_done')
    .map((c) => c.variables.itemId);
  assert.deepEqual(doneItems, ['PVTI_ISS_NODE_18', 'PVTI_PR_NODE_35']);
  assert.equal(validDone.calls.issuesCreateComment.length, 0);
});

test('Permisos de escritura: bloquea forks, participantes no autorizados y eventos no permitidos', async () => {
  const issue18 = { number: 18, node_id: 'ISS_NODE_18', state: 'open', title: '[FE-01] Login', assignees: [] };

  // Fork PR
  const forkPr = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    payload: {
      action: 'closed',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        merged: true,
        body: 'Closes #18',
        head: {
          ref: 'feat/18-fork',
          sha: 'abc123',
          repo: { fork: true, full_name: 'external-user/test-repo' },
        },
      }),
    },
  });
  await forkPr.run();
  assert.equal(forkPr.calls.issuesUpdate.length, 0);
  assert.equal(forkPr.calls.issuesAddAssignees.length, 0);
  assert.equal(forkPr.calls.projectGraphql.length, 0);
  assert.match(forkPr.logs.warning[0], /fork o repositorio externo/i);

  // Participante sin permisos (author_association = NONE)
  const unauthorizedActor = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    payload: {
      action: 'opened',
      sender: { type: 'User' },
      pull_request: makePullRequest({
        author_association: 'NONE',
        body: 'Closes #18',
      }),
    },
  });
  await unauthorizedActor.run();
  assert.equal(unauthorizedActor.calls.issuesAddAssignees.length, 0);
  assert.equal(unauthorizedActor.calls.projectGraphql.length, 0);
  assert.match(unauthorizedActor.logs.warning[0], /Participante no autorizado/i);

  // Evento o acción no permitida (synchronize)
  const disallowedAction = createHarness({
    projectToken: 'test-project-token-placeholder',
    issuesByNumber: { 18: issue18 },
    payload: {
      action: 'synchronize',
      sender: { type: 'User' },
      pull_request: makePullRequest({ body: 'Closes #18' }),
    },
  });
  await disallowedAction.run();
  assert.equal(disallowedAction.calls.issuesAddAssignees.length, 0);
  assert.equal(disallowedAction.calls.projectGraphql.length, 0);
  assert.match(disallowedAction.logs.warning[0], /Acción de pull_request_target no permitida/i);
});
