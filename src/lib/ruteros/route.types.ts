export interface CreateRouteInput {
  name: string;
  description?: string;
  sectorId: string;
  luminariasIds: string[];
}

export interface ReassignInput {
  assigneeId: string;
}

export interface ScheduleInput extends ReassignInput {
  routeId: string;
  scheduledDate: Date;
}

export interface AssignmentFilters {
  assigneeId?: string;
  scheduledDate?: Date;
  sectorId?: string;
}

export interface RouteSummary {
  isActive: boolean;
  id: string;
  name: string;
  sectorId: string;
  totalLuminarias: number;
}

export interface RouteDetail extends RouteSummary {
  description: string | null;
  routeLuminarias: { luminariaId: string; sortOrder: number }[];
}

export interface Assignment extends ScheduleInput {
  id: string;
  status: import("@prisma/client").RouteAssignmentStatus;
  route: RouteSummary;
}
