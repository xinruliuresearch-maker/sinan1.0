import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { listReports } from "@/services/report-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    return ok(await listReports(userId));
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取报告失败", 500);
  }
}
