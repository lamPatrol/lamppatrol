import { body, respond, type DetailContext } from "../../../../lib/ruteros/route.http.ts";
import { uuid, validateReassignment } from "../../../../lib/ruteros/route.validator.ts";

export function GET(request: Request, context: DetailContext) {
  return respond(async () => {
    const id = uuid((await context.params).id);
    return service => service.getAssignment(id);
  });
}

export function PATCH(request: Request, context: DetailContext) {
  return respond(async () => {
    const id = uuid((await context.params).id);
    const input = validateReassignment(await body(request));
    return service => service.reassign(id, input);
  });
}
