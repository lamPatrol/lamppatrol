import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma.ts";
import { RouteError } from "./route.errors.ts";
import type { AssignmentFilters, CreateRouteInput, ScheduleInput } from "./route.types.ts";

const summary = {
  id: true, name: true, sectorId: true, isActive: true,
  _count: { select: { routeLuminarias: true } },
} as const;

const detail = {
  ...summary, description: true,
  routeLuminarias: {
    orderBy: { sortOrder: "asc" },
    select: { luminariaId: true, sortOrder: true },
  },
} as const;

const assignment = {
  id: true, routeId: true, assigneeId: true, scheduledDate: true, status: true,
  route: { select: summary },
} as const;

function withTotal<T extends { _count: { routeLuminarias: number } }>({ _count, ...route }: T) {
  return { ...route, totalLuminarias: _count.routeLuminarias };
}

function formatAssignment<T extends { route: Prisma.RouteGetPayload<{ select: typeof summary }> }>(row: T) {
  return { ...row, route: withTotal(row.route) };
}

export function repository(db: Prisma.TransactionClient) {
  return {
    user: (id: string) => db.user.findUnique({
      where: { id }, select: { isActive: true, role: { select: { code: true } } },
    }),
    sector: (id: string) => db.sector.findUnique({
      where: { id }, select: { isActive: true },
    }),
    lights: (ids: string[]) => db.luminaria.findMany({
      where: { id: { in: ids } }, select: { sectorId: true, isActive: true },
    }),
    async createRoute(input: CreateRouteInput, createdById: string) {
      const { name, description, sectorId, luminariasIds } = input;
      return withTotal(await db.route.create({
        data: {
          name, description, sectorId, createdById,
          routeLuminarias: {
            create: luminariasIds.map((luminariaId, sortOrder) => ({ luminariaId, sortOrder })),
          },
        },
        select: detail,
      }));
    },
    async routes() {
      return (await db.route.findMany({ select: summary, orderBy: { name: "asc" } })).map(withTotal);
    },
    async route(id: string) {
      const row = await db.route.findUnique({ where: { id }, select: detail });
      return row && withTotal(row);
    },
    async schedule({ routeId, scheduledDate, assigneeId }: ScheduleInput, assignedById: string) {
      return formatAssignment(await db.routeAssignment.create({
        data: { routeId, scheduledDate, assigneeId, assignedById }, select: assignment,
      }));
    },
    async assignments({ sectorId, scheduledDate, assigneeId }: AssignmentFilters) {
      return (await db.routeAssignment.findMany({
        where: { scheduledDate, assigneeId, route: { sectorId } },
        select: assignment, orderBy: { scheduledDate: "desc" },
      })).map(formatAssignment);
    },
    async assignment(id: string) {
      const row = await db.routeAssignment.findUnique({
        where: { id }, select: { ...assignment, route: { select: detail } },
      });
      return row && { ...row, route: withTotal(row.route) };
    },
    async reassign(id: string, assigneeId: string, assignedById: string) {
      return formatAssignment(await db.routeAssignment.update({
        where: { id }, data: { assigneeId, assignedById }, select: assignment,
      }));
    },
  };
}

export type RouteRepository = ReturnType<typeof repository>;

export const database = {
  run<T>(work: (db: Prisma.TransactionClient) => Promise<T>, options: { isolationLevel: "Serializable" }) {
    return prisma.$transaction(work, options);
  },
};

export async function transaction<T>(work: (repo: RouteRepository) => Promise<T>) {
  try {
    return await database.run(db => work(repository(db)), { isolationLevel: "Serializable" });
  } catch (error) {
    if (error instanceof Error && "code" in error &&
        ["P2034", "P2002", "P2003", "P2025"].includes(String(error.code))) {
      throw new RouteError(409, "Conflicto de datos. Actualiza la información y vuelve a intentar.");
    }
    throw error;
  }
}
