import { NextResponse } from "next/server";
import { checkHealth } from "@/lib/health";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/**
 * Health check endpoint used to verify application uptime and PostgreSQL connectivity.
 */
export async function GET() {
  const result = await checkHealth(() => prisma.$queryRaw`SELECT 1`);

  if (result.httpStatus !== 200) {
    console.error("[GET /api/health] Database health check failed");
  }

  return NextResponse.json(result.body, { status: result.httpStatus });
}
