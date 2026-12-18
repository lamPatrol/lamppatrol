import { RouteError } from "./route.errors.ts";
import type { AssignmentFilters, CreateRouteInput, ReassignInput, ScheduleInput } from "./route.types.ts";

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new RouteError(400, "Se requiere un objeto JSON.");
  }
  return value as Record<string, unknown>;
}

export function uuid(value: unknown, field = "id"): string {
  if (typeof value !== "string" || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value)) {
    throw new RouteError(400, field + " debe ser un UUID.");
  }
  return value.toLowerCase();
}

function date(value: unknown): Date {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !value.startsWith("0000")) {
    const parsed = new Date(value);
    if (Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value) return parsed;
  }
  throw new RouteError(400, "fechaProgramada debe ser una fecha válida YYYY-MM-DD.");
}

export function validateRoute(value: unknown): CreateRouteInput {
  const { name, description, sectorId, luminariasIds } = object(value);
  if (typeof name !== "string" || !name.trim()) throw new RouteError(400, "Nombre obligatorio.");
  if (description !== undefined && typeof description !== "string") {
    throw new RouteError(400, "Descripción inválida.");
  }
  if (!Array.isArray(luminariasIds) || !luminariasIds.length) {
    throw new RouteError(400, "Se requiere al menos una luminaria.");
  }
  const ids = luminariasIds.map((id: unknown) => uuid(id, "luminariasIds"));
  if (new Set(ids).size !== ids.length) throw new RouteError(400, "Luminarias duplicadas.");
  return { name: name.trim(), description, sectorId: uuid(sectorId, "sectorId"), luminariasIds: ids };
}

export function validateReassignment(value: unknown): ReassignInput {
  return { assigneeId: uuid(object(value).ruteroId, "ruteroId") };
}

export function validateSchedule(value: unknown): ScheduleInput {
  const body = object(value);
  return {
    routeId: uuid(body.routeId, "routeId"),
    scheduledDate: date(body.fechaProgramada),
    ...validateReassignment(body),
  };
}

export function filters(params: URLSearchParams): AssignmentFilters {
  return {
    sectorId: params.has("sectorId") ? uuid(params.get("sectorId"), "sectorId") : undefined,
    assigneeId: params.has("ruteroId") ? uuid(params.get("ruteroId"), "ruteroId") : undefined,
    scheduledDate: params.has("fechaProgramada") ? date(params.get("fechaProgramada")) : undefined,
  };
}
