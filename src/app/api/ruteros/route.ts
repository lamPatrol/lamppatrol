import { body, respond } from "../../../lib/ruteros/route.http.ts";
import { filters, validateSchedule } from "../../../lib/ruteros/route.validator.ts";

export function GET(request: Request) {
  return respond(async () => {
    const query = filters(new URL(request.url).searchParams);
    return service => service.listAssignments(query);
  });
}

export function POST(request: Request) {
  return respond(async () => {
    const input = validateSchedule(await body(request));
    return service => service.schedule(input);
  }, 201);
}
