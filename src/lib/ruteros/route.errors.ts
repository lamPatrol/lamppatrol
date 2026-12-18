export class RouteError extends Error {
  readonly status: 400 | 401 | 403 | 404 | 409;

  constructor(status: RouteError["status"], message: string) {
    super(message);
    this.status = status;
  }
}
