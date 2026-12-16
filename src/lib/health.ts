export interface HealthPayload {
  status: "ok" | "error";
  service: string;
  database: "connected" | "disconnected";
  timestamp: string;
}

export interface HealthResult {
  httpStatus: 200 | 503;
  body: HealthPayload;
}

/**
 * Evaluates application and database readiness using an injected DB ping callback.
 */
export async function checkHealth(
  pingDatabase: () => Promise<unknown>,
): Promise<HealthResult> {
  const timestamp = new Date().toISOString();

  try {
    await pingDatabase();
    return {
      httpStatus: 200,
      body: {
        status: "ok",
        service: "lamppatrol",
        database: "connected",
        timestamp,
      },
    };
  } catch {
    return {
      httpStatus: 503,
      body: {
        status: "error",
        service: "lamppatrol",
        database: "disconnected",
        timestamp,
      },
    };
  }
}
