import test from "node:test";
import assert from "node:assert/strict";
import { checkHealth } from "../src/lib/health.ts";

test("checkHealth returns HTTP 200 when PostgreSQL ping succeeds (mock)", async () => {
  const result = await checkHealth(async () => [{ "?column?": 1 }]);

  assert.equal(result.httpStatus, 200);
  assert.equal(result.body.status, "ok");
  assert.equal(result.body.service, "lamppatrol");
  assert.equal(result.body.database, "connected");
  assert.ok(Date.parse(result.body.timestamp) > 0);
});

test("checkHealth returns HTTP 503 when PostgreSQL ping fails (mock)", async () => {
  const result = await checkHealth(async () => {
    throw new Error("Connection refused");
  });

  assert.equal(result.httpStatus, 503);
  assert.equal(result.body.status, "error");
  assert.equal(result.body.service, "lamppatrol");
  assert.equal(result.body.database, "disconnected");
  assert.ok(Date.parse(result.body.timestamp) > 0);
});
