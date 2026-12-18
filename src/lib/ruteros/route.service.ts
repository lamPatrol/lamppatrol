import { RouteError } from "./route.errors.ts";
import { transaction, type RouteRepository } from "./route.repository.ts";
import type {
  Assignment, AssignmentFilters, CreateRouteInput, ReassignInput, RouteDetail, ScheduleInput,
} from "./route.types.ts";

async function validateInventory(repo: RouteRepository, sectorId: string, ids: string[]) {
  const sector = await repo.sector(sectorId);
  if (!sector) throw new RouteError(404, "Sector inexistente.");
  if (!sector.isActive) throw new RouteError(400, "Sector inactivo.");
  if (!ids.length) throw new RouteError(400, "Ruta sin luminarias.");
  const lights = await repo.lights(ids);
  if (lights.length !== ids.length) throw new RouteError(404, "Luminaria inexistente.");
  if (lights.some(light => !light.isActive || light.sectorId !== sectorId)) {
    throw new RouteError(400, "Hay luminarias inactivas o de otro sector.");
  }
}

async function validateAssignment(repo: RouteRepository, route: RouteDetail, assigneeId: string) {
  const user = await repo.user(assigneeId);
  if (!user) throw new RouteError(404, "Rutero inexistente.");
  if (!user.isActive || user.role.code !== "RUTERO") {
    throw new RouteError(400, "Se requiere un rutero activo.");
  }
  await validateInventory(repo, route.sectorId, route.routeLuminarias.map(item => item.luminariaId));
}

export function asAdmin<T>(actorId: string | null, work: (service: ReturnType<typeof services>) => Promise<T>) {
  if (!actorId) throw new RouteError(401, "Autenticación requerida.");
  return transaction(async repo => {
    const actor = await repo.user(actorId);
    if (!actor?.isActive || actor.role.code !== "ADMIN") {
      throw new RouteError(403, "Se requiere un administrador activo.");
    }
    return work(services(repo, actorId));
  });
}

function services(repo: RouteRepository, actorId: string) {
  async function getRoute(id: string) {
    const route = await repo.route(id);
    if (!route) throw new RouteError(404, "Ruta inexistente.");
    return route;
  }

  async function getAssignment(id: string) {
    const assignment = await repo.assignment(id);
    if (!assignment) throw new RouteError(404, "Recorrido inexistente.");
    return assignment;
  }

  return {
    getRoute,
    getAssignment,
    listRoutes: repo.routes,
    listAssignments: (filters: AssignmentFilters) => repo.assignments(filters),
    async createRoute(input: CreateRouteInput): Promise<RouteDetail> {
      await validateInventory(repo, input.sectorId, input.luminariasIds);
      return repo.createRoute(input, actorId);
    },
    async schedule(input: ScheduleInput): Promise<Assignment> {
      const route = await getRoute(input.routeId);
      if (!route.isActive) throw new RouteError(400, "No se puede programar una ruta inactiva.");
      await validateAssignment(repo, route, input.assigneeId);
      return repo.schedule(input, actorId);
    },
    async reassign(id: string, input: ReassignInput): Promise<Assignment> {
      const { route } = await getAssignment(id);
      await validateAssignment(repo, route, input.assigneeId);
      return repo.reassign(id, input.assigneeId, actorId);
    },
  };
}
