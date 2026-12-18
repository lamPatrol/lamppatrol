import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { database } from "../src/lib/ruteros/route.repository.ts";
import { asAdmin } from "../src/lib/ruteros/route.service.ts";
import { validateRoute, validateSchedule, filters } from "../src/lib/ruteros/route.validator.ts";
import { GET as listRoutes, POST } from "../src/app/api/routes/route.ts";
import { GET as getRoute } from "../src/app/api/routes/[id]/route.ts";
import { GET as listAssignments, POST as schedule } from "../src/app/api/ruteros/route.ts";
import { GET as getAssignment, PATCH } from "../src/app/api/ruteros/[id]/route.ts";

const id = (n: number) => "aaaaaaaa-0000-4000-8000-" + String(n).padStart(12, "0");
const sectorId = id(1);
const input = { name: "Centro", sectorId, luminariasIds: [id(3), id(2)] };
const plan = { routeId: id(4), ruteroId: id(5), fechaProgramada: "2028-02-29" };
const admin = id(6);

for (const invalid of [
  null, { ...input, name: " " }, { ...input, description: 1 }, { ...input, sectorId: "x" },
  ...[[], [1], [id(2), id(2).toUpperCase()]].map(luminariasIds => ({ ...input, luminariasIds })),
]) {
  test("Rechaza entrada " + JSON.stringify(invalid), () => {
    assert.throws(() => validateRoute(invalid), { status: 400 });
  });
}

test("Valida fecha civil y UUID de rutero", () => {
  for (const fechaProgramada of ["2027-02-29", "2026-04-31", "", null, "2026-12-01T00:00Z"]) {
    assert.throws(() => validateSchedule({ ...plan, fechaProgramada }), { status: 400 });
  }
  assert.throws(() => validateSchedule({ ...plan, ruteroId: 1 }), { status: 400 });
});

test("Deniega escrituras aunque se envíe ADMIN en el cuerpo", async t => {
  const db = fixture(t);
  const request = new Request("http://localhost/", {
    method: "POST", body: JSON.stringify({ ...input, role: "ADMIN", createdById: admin }),
  });
  assert.equal((await POST(request)).status, 401);
  assert.equal((await schedule(request)).status, 401);
  assert.equal((await PATCH(request, { params: Promise.resolve({ id: id(7) }) })).status, 401);
  assertNoWrites(db);
});

test("Deniega los cuatro GET administrativos sin sesión antes de consultar datos", async t => {
  const db = fixture(t);
  const request = new Request("http://localhost/");
  const context = { params: Promise.resolve({ id: plan.routeId }) };
  for (const response of [
    await listRoutes(), await getRoute(request, context),
    await listAssignments(request), await getAssignment(request, context),
  ]) {
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { error: "Autenticación requerida." });
  }
  assert.equal(db.user.findUnique.mock.callCount(), 0);
  assertNoWrites(db);
});

test("Rechaza filtros inválidos de sector, rutero y fecha", () => {
  for (const query of ["sectorId=abc", "ruteroId=", "fechaProgramada=2027-02-29"]) {
    assert.throws(() => filters(new URLSearchParams(query)), { status: 400 });
  }
});

test("Ignora la zona indicada por el cliente", () => {
  assert.equal("zoneId" in validateRoute({ ...input, zoneId: id(9) }), false);
});

const active = { isActive: true };
const light = { ...active, sectorId };
const route = {
  isActive: true,
  id: plan.routeId, name: input.name, sectorId, _count: { routeLuminarias: 2 },
  routeLuminarias: input.luminariasIds.map((luminariaId, sortOrder) => ({ luminariaId, sortOrder })),
};
const assignment = { id: id(7), route, status: "pendiente" };

function fixture(t: TestContext) {
  const db = {
    sector: { findUnique: t.mock.fn((): unknown => active) },
    luminaria: { findMany: t.mock.fn(() => [light, light]) },
    user: { findUnique: t.mock.fn(({ where }: { where: { id: string } }): unknown =>
      ({ ...active, role: { code: where.id === admin ? "ADMIN" : "RUTERO" } })) },
    route: {
      findUnique: t.mock.fn((): typeof route | null => route),
      create: t.mock.fn((args: { data: unknown }) => ({ ...route, data: args.data })),
    },
    routeAssignment: {
      create: t.mock.fn((args: { data: unknown }) => ({ ...assignment, data: args.data })),
      findUnique: t.mock.fn((): typeof assignment | null => assignment),
      findMany: t.mock.fn((args: { where: unknown }) => [{ ...assignment, where: args.where }]),
      update: t.mock.fn((args: { data: unknown }) => ({ ...assignment, data: args.data })),
    },
  };
  t.mock.method(database, "run", async (work: (tx: typeof db) => Promise<unknown>, options: unknown) => {
    assert.deepEqual(options, { isolationLevel: "Serializable" });
    return work(db);
  });
  return db;
}

const create = () => asAdmin(admin, service => service.createRoute(input));
const assign = () => asAdmin(admin, service => service.schedule(validateSchedule(plan)));

function assertNoWrites(db: ReturnType<typeof fixture>) {
  assert.equal(db.route.create.mock.callCount(), 0);
  assert.equal(db.routeAssignment.create.mock.callCount(), 0);
  assert.equal(db.routeAssignment.update.mock.callCount(), 0);
}

test("Ruta inexistente devuelve 404 al consultar y programar", async t => {
  const db = fixture(t);
  db.route.findUnique.mock.mockImplementation(() => null);
  await assert.rejects(asAdmin(admin, s => s.getRoute(plan.routeId)), { status: 404 });
  await assert.rejects(assign(), { status: 404 });
  assertNoWrites(db);
});

test("Recorrido inexistente devuelve 404 al consultar y reasignar", async t => {
  const db = fixture(t);
  db.routeAssignment.findUnique.mock.mockImplementation(() => null);
  await assert.rejects(asAdmin(admin, s => s.getAssignment(id(7))), { status: 404 });
  await assert.rejects(asAdmin(admin, s => s.reassign(id(7), { assigneeId: id(8) })), { status: 404 });
  assertNoWrites(db);
});

test("Una ruta inactiva admite consulta pero bloquea la programación sin escrituras", async t => {
  const db = fixture(t);
  db.route.findUnique.mock.mockImplementation(() => ({ ...route, isActive: false }));
  assert.equal((await asAdmin(admin, s => s.getRoute(plan.routeId))).isActive, false);
  await assert.rejects(assign(), { status: 400, message: "No se puede programar una ruta inactiva." });
  assertNoWrites(db);
});

test("Desactivar la plantilla permite reasignar un recorrido ya existente", async t => {
  const db = fixture(t);
  db.routeAssignment.findUnique.mock.mockImplementation(() => ({
    ...assignment, route: { ...route, isActive: false },
  }));
  await asAdmin(admin, s => s.reassign(assignment.id, { assigneeId: id(8) }));
  assert.equal(db.routeAssignment.update.mock.callCount(), 1);
});

test("Crea en orden con autor y total", async t => {
  const db = fixture(t);
  assert.equal((await create()).totalLuminarias, 2);
  assert.deepEqual(db.route.create.mock.calls[0].arguments[0].data, {
    name: input.name, sectorId, description: undefined, createdById: admin,
    routeLuminarias: { create: route.routeLuminarias },
  });
});

for (const sector of [null, { isActive: false }]) {
  test("Sector " + JSON.stringify(sector), async t => {
    const db = fixture(t);
    db.sector.findUnique.mock.mockImplementation(() => sector);
    await assert.rejects(create(), { status: sector ? 400 : 404 });
    assertNoWrites(db);
  });
}

for (const lights of [[light], [light, { ...light, isActive: false }], [light, { ...light, sectorId: id(9) }]]) {
  test("Rechaza lote completo " + JSON.stringify(lights), async t => {
    const db = fixture(t);
    db.luminaria.findMany.mock.mockImplementation(() => lights);
    await assert.rejects(create(), { status: lights.length === 1 ? 404 : 400 });
    await assert.rejects(assign(), { status: lights.length === 1 ? 404 : 400 });
    assertNoWrites(db);
  });
}

for (const user of [null, { isActive: false, role: { code: "RUTERO" } }, { ...active, role: { code: "ADMIN" } }]) {
  test("Rutero inválido " + JSON.stringify(user), async t => {
    const db = fixture(t);
    db.user.findUnique.mock.mockImplementationOnce(() => user, 1);
    await assert.rejects(assign(), { status: user ? 400 : 404 });
    assertNoWrites(db);
  });
}

test("Impide acceso administrativo a rutero", async t => {
  const db = fixture(t);
  await assert.rejects(asAdmin(plan.ruteroId, s => s.listRoutes()), { status: 403 });
  await assert.rejects(asAdmin(plan.ruteroId, s => s.createRoute(input)), { status: 403 });
  assertNoWrites(db);
});

test("Programa, filtra, consulta y reasigna sin cambiar estado", async t => {
  const db = fixture(t);
  assert.equal((await assign()).route.totalLuminarias, 2);
  assert.deepEqual(db.routeAssignment.create.mock.calls[0].arguments[0].data,
    { ...validateSchedule(plan), assignedById: admin });
  const query = filters(new URLSearchParams({ ...plan, sectorId }));
  const rows = await asAdmin(admin, s => s.listAssignments(query));
  assert.equal(rows[0].route.totalLuminarias, 2);
  assert.deepEqual(db.routeAssignment.findMany.mock.calls[0].arguments[0].where,
    { route: { sectorId }, assigneeId: plan.ruteroId, scheduledDate: new Date(plan.fechaProgramada) });
  assert.equal((await asAdmin(admin, s => s.getAssignment(id(7)))).route.routeLuminarias.length, 2);
  await asAdmin(admin, s => s.reassign(id(7), { assigneeId: id(8) }));
  assert.deepEqual(db.routeAssignment.update.mock.calls[0].arguments[0].data,
    { assigneeId: id(8), assignedById: admin });
});

test("Propaga fallo de escritura anidada como conflicto", async t => {
  const db = fixture(t);
  db.route.create.mock.mockImplementation(() => { throw Object.assign(new Error(), { code: "P2034" }); });
  await assert.rejects(create(), { status: 409 });
});
