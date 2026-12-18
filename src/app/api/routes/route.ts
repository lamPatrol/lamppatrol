import { body, respond } from "../../../lib/ruteros/route.http.ts";
import { validateRoute } from "../../../lib/ruteros/route.validator.ts";

export function GET() {
  return respond(async () => {
    return service => service.listRoutes();
  });
}

export function POST(request: Request) {
  return respond(async () => {
    const input = validateRoute(await body(request));
    return service => service.createRoute(input);
  }, 201);
}
