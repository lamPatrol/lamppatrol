import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Prisma } from "@prisma/client";

const ROOT_DIR = process.cwd();
const MIGRATION_PATH = resolve(
  ROOT_DIR,
  "prisma/migrations/20261216000000_init_lamppatrol_der/migration.sql",
);
const CANONICAL_DER_PATH = resolve(
  ROOT_DIR,
  "documentation/canonical/02_modelo_datos_y_reglas_negocio.md",
);

function getModel(name: string) {
  const model = Prisma.dmmf.datamodel.models.find((m) => m.name === name);
  assert.ok(model, `Expected Prisma model ${name} to exist`);
  return model;
}

function getField(modelName: string, fieldName: string) {
  const model = getModel(modelName);
  const field = model.fields.find((f) => f.name === fieldName);
  assert.ok(field, `Expected field ${modelName}.${fieldName} to exist`);
  return field;
}

test("Canonical DER and Prisma enforce 1:0..1 Inspection-to-Finding origin cardinality", () => {
  const derDoc = readFileSync(CANONICAL_DER_PATH, "utf8");
  assert.match(
    derDoc,
    /INSPECCIONES\s+\|\|--o\|\s+HALLAZGOS\s+:\s+"puede generar"/,
  );

  const inspectionModel = getModel("Inspection");
  assert.equal(
    inspectionModel.fields.some((f) => f.name === "originatedFindings"),
    false,
    "Inspection must not expose a list relation for originated findings",
  );

  const originatedFinding = getField("Inspection", "originatedFinding");
  assert.equal(originatedFinding.kind, "object");
  assert.equal(originatedFinding.type, "Finding");
  assert.equal(originatedFinding.isList, false);
  assert.equal(originatedFinding.isRequired, false);
  assert.equal(originatedFinding.relationName, "FindingOriginInspection");

  const findingInspectionId = getField("Finding", "inspectionId");
  assert.equal(findingInspectionId.isRequired, true);
  assert.equal(findingInspectionId.isUnique, true);

  const originInspection = getField("Finding", "originInspection");
  assert.equal(originInspection.kind, "object");
  assert.equal(originInspection.type, "Inspection");
  assert.equal(originInspection.isList, false);
  assert.equal(originInspection.isRequired, true);
  assert.equal(originInspection.relationName, "FindingOriginInspection");
  assert.deepEqual(originInspection.relationFromFields, ["inspectionId"]);
});

test("Subsequent inspections can still link to an already-open Finding", () => {
  const linkedFinding = getField("Inspection", "linkedFinding");
  assert.equal(linkedFinding.kind, "object");
  assert.equal(linkedFinding.type, "Finding");
  assert.equal(linkedFinding.isList, false);
  assert.equal(linkedFinding.isRequired, false);
  assert.equal(linkedFinding.relationName, "InspectionLinkedFinding");
  assert.deepEqual(linkedFinding.relationFromFields, ["findingId"]);

  const linkedInspections = getField("Finding", "linkedInspections");
  assert.equal(linkedInspections.kind, "object");
  assert.equal(linkedInspections.type, "Inspection");
  assert.equal(linkedInspections.isList, true);
  assert.equal(linkedInspections.relationName, "InspectionLinkedFinding");
});

test("SQL migration enforces unique origin inspection on findings", () => {
  const sql = readFileSync(MIGRATION_PATH, "utf8");
  assert.match(
    sql,
    /CREATE UNIQUE INDEX "findings_inspection_id_key" ON "findings"\("inspection_id"\);/,
  );
  assert.doesNotMatch(
    sql,
    /CREATE INDEX "findings_inspection_id_idx" ON "findings"\("inspection_id"\);/,
  );
});

test("Luminaria.isCoordinateVerified defaults to false in Prisma and SQL migration", () => {
  const isCoordinateVerified = getField("Luminaria", "isCoordinateVerified");
  assert.equal(isCoordinateVerified.type, "Boolean");
  assert.equal(isCoordinateVerified.isRequired, true);
  assert.equal(isCoordinateVerified.hasDefaultValue, true);
  assert.equal(isCoordinateVerified.default, false);

  const sql = readFileSync(MIGRATION_PATH, "utf8");
  assert.match(
    sql,
    /"is_coordinate_verified" BOOLEAN NOT NULL DEFAULT false,/,
  );
});
