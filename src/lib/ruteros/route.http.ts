import { RouteError } from "./route.errors.ts";
import { asAdmin } from "./route.service.ts";

// PB-04: devolver el ID de la sesión verificada en el servidor.
async function sessionUserId(): Promise<string | null> {
  return null;
}

export type DetailContext = { params: Promise<{ id: string }> };

export async function body(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new RouteError(400, "JSON inválido.");
  }
}

export async function respond(prepare: () => Promise<Parameters<typeof asAdmin>[1]>, status = 200) {
  try {
    const actorId = await sessionUserId();
    if (!actorId) throw new RouteError(401, "Autenticación requerida.");
    const operation = await prepare();
    return Response.json(await asAdmin(actorId, operation), { status });
  } catch (error) {
    if (error instanceof RouteError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("[PB-06] Error inesperado al procesar la solicitud.");
    return Response.json({ error: "Error interno del servidor." }, { status: 500 });
  }
}
