import test from "node:test";
import assert from "node:assert/strict";
import { Prisma, PrismaClient } from "@prisma/client";

const databaseUrl = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL or TEST_DATABASE_URL must be set to run PostgreSQL schema integration tests.",
  );
}

const prisma = new PrismaClient({
  datasources: {
    db: { url: databaseUrl },
  },
});

const runSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

test.after(async () => {
  await prisma.$disconnect();
});

test("PostgreSQL schema enforces isCoordinateVerified=false default, 1:0..1 origin finding, and multi-inspection linking", async () => {
  const createdIds: {
    inspectionIds: string[];
    findingIds: string[];
    assignmentIds: string[];
    routeIds: string[];
    luminariaIds: string[];
    sectorIds: string[];
    userIds: string[];
    roleIds: string[];
    categoryIds: string[];
    statusIds: string[];
  } = {
    inspectionIds: [],
    findingIds: [],
    assignmentIds: [],
    routeIds: [],
    luminariaIds: [],
    sectorIds: [],
    userIds: [],
    roleIds: [],
    categoryIds: [],
    statusIds: [],
  };

  try {
    let role = await prisma.role.findUnique({ where: { code: "RUTERO" } });
    if (!role) {
      role = await prisma.role.create({
        data: {
          code: "RUTERO",
          name: `Rutero Test ${runSuffix}`,
        },
      });
      createdIds.roleIds.push(role.id);
    }

    const user = await prisma.user.create({
      data: {
        roleId: role.id,
        fullName: "Inspector Prueba",
        email: `inspector-${runSuffix}@lamppatrol.local`,
        passwordHash: "test-hash-not-for-auth",
      },
    });
    createdIds.userIds.push(user.id);

    const sector = await prisma.sector.create({
      data: {
        code: `SEC-${runSuffix}`,
        name: `Sector Test ${runSuffix}`,
      },
    });
    createdIds.sectorIds.push(sector.id);

    const luminaria = await prisma.luminaria.create({
      data: {
        code: `LUM-${runSuffix}`,
        sectorId: sector.id,
        latitude: 10.9878,
        longitude: -74.7889,
      },
    });
    createdIds.luminariaIds.push(luminaria.id);

    // 1. Default isCoordinateVerified must be false (#26 historical inventory).
    assert.equal(luminaria.isCoordinateVerified, false);

    const route = await prisma.route.create({
      data: {
        code: `RUT-${runSuffix}`,
        name: `Ruta Test ${runSuffix}`,
        sectorId: sector.id,
      },
    });
    createdIds.routeIds.push(route.id);

    const assignment = await prisma.routeAssignment.create({
      data: {
        routeId: route.id,
        assigneeId: user.id,
        scheduledDate: new Date("2026-12-16T00:00:00.000Z"),
      },
    });
    createdIds.assignmentIds.push(assignment.id);

    const category = await prisma.findingCategory.create({
      data: {
        code: `CAT-${runSuffix}`,
        name: "Luminaria apagada",
      },
    });
    createdIds.categoryIds.push(category.id);

    let status = await prisma.findingStatus.findUnique({
      where: { code: "pendiente" },
    });
    if (!status) {
      status = await prisma.findingStatus.create({
        data: {
          code: "pendiente",
          name: "Pendiente",
        },
      });
      createdIds.statusIds.push(status.id);
    }

    const originInspection = await prisma.inspection.create({
      data: {
        routeAssignmentId: assignment.id,
        luminariaId: luminaria.id,
        inspectorId: user.id,
        sectorId: sector.id,
        noFinding: false,
      },
    });
    createdIds.inspectionIds.push(originInspection.id);

    // 2. One inspection can originate one finding, and a second finding with the same inspectionId must fail.
    const finding = await prisma.finding.create({
      data: {
        inspectionId: originInspection.id,
        luminariaId: luminaria.id,
        routeAssignmentId: assignment.id,
        categoryId: category.id,
        statusId: status.id,
        reportedById: user.id,
        locationDescription: "Cra 43 # 72-10",
        description: "Luminaria apagada en inspección inicial",
      },
    });
    createdIds.findingIds.push(finding.id);

    const reloadedOrigin = await prisma.inspection.findUniqueOrThrow({
      where: { id: originInspection.id },
      include: { originatedFinding: true },
    });
    assert.equal(reloadedOrigin.originatedFinding?.id, finding.id);

    await assert.rejects(
      async () => {
        await prisma.finding.create({
          data: {
            inspectionId: originInspection.id,
            luminariaId: luminaria.id,
            routeAssignmentId: assignment.id,
            categoryId: category.id,
            statusId: status.id,
            reportedById: user.id,
            locationDescription: "Cra 43 # 72-10",
            description: "Segundo hallazgo duplicado desde la misma inspección",
          },
        });
      },
      (error: unknown) =>
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002",
    );

    // 3. Subsequent inspections can still link to the open finding via findingId.
    const followUpInspection1 = await prisma.inspection.create({
      data: {
        routeAssignmentId: assignment.id,
        luminariaId: luminaria.id,
        inspectorId: user.id,
        sectorId: sector.id,
        findingId: finding.id,
        noFinding: false,
      },
    });
    createdIds.inspectionIds.push(followUpInspection1.id);

    const followUpInspection2 = await prisma.inspection.create({
      data: {
        routeAssignmentId: assignment.id,
        luminariaId: luminaria.id,
        inspectorId: user.id,
        sectorId: sector.id,
        findingId: finding.id,
        noFinding: false,
      },
    });
    createdIds.inspectionIds.push(followUpInspection2.id);

    const reloadedFinding = await prisma.finding.findUniqueOrThrow({
      where: { id: finding.id },
      include: {
        originInspection: true,
        linkedInspections: true,
      },
    });
    assert.equal(reloadedFinding.originInspection.id, originInspection.id);
    assert.equal(reloadedFinding.linkedInspections.length, 2);
  } finally {
    if (createdIds.findingIds.length > 0) {
      await prisma.finding.deleteMany({
        where: { id: { in: createdIds.findingIds } },
      });
    }
    if (createdIds.inspectionIds.length > 0) {
      await prisma.inspection.deleteMany({
        where: { id: { in: createdIds.inspectionIds } },
      });
    }
    if (createdIds.assignmentIds.length > 0) {
      await prisma.routeAssignment.deleteMany({
        where: { id: { in: createdIds.assignmentIds } },
      });
    }
    if (createdIds.routeIds.length > 0) {
      await prisma.route.deleteMany({
        where: { id: { in: createdIds.routeIds } },
      });
    }
    if (createdIds.luminariaIds.length > 0) {
      await prisma.luminaria.deleteMany({
        where: { id: { in: createdIds.luminariaIds } },
      });
    }
    if (createdIds.sectorIds.length > 0) {
      await prisma.sector.deleteMany({
        where: { id: { in: createdIds.sectorIds } },
      });
    }
    if (createdIds.categoryIds.length > 0) {
      await prisma.findingCategory.deleteMany({
        where: { id: { in: createdIds.categoryIds } },
      });
    }
    if (createdIds.statusIds.length > 0) {
      await prisma.findingStatus.deleteMany({
        where: { id: { in: createdIds.statusIds } },
      });
    }
    if (createdIds.userIds.length > 0) {
      await prisma.user.deleteMany({
        where: { id: { in: createdIds.userIds } },
      });
    }
    if (createdIds.roleIds.length > 0) {
      await prisma.role.deleteMany({
        where: { id: { in: createdIds.roleIds } },
      });
    }
  }
});
