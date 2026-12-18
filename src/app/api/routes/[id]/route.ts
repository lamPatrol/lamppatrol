import { respond, type DetailContext } from "../../../../lib/ruteros/route.http.ts";
import { uuid } from "../../../../lib/ruteros/route.validator.ts";

export function GET(request: Request, context: DetailContext) {
  return respond(async () => {
    const id = uuid((await context.params).id);
    return service => service.getRoute(id);
  });
}
