import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { listAnalysisReports } from "@/services/analysis-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    return ok(await listAnalysisReports(userId));
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Failed to fetch analysis reports.", 500);
  }
}
