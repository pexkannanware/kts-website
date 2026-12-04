import { connection } from "next/server";

/**
 * Liveness + deployed-revision probe used by the container healthcheck and the
 * DigitalOcean deploy script. `connection()` keeps it request-time under
 * Cache Components, so it reports the running image's DEPLOY_REVISION.
 */
export async function GET() {
  await connection();
  return Response.json(
    { status: "ok", revision: process.env.DEPLOY_REVISION ?? "development" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
