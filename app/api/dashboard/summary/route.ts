import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { getDashboardSummary } from "@/services/dashboard-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    return ok(await getDashboardSummary(userId));
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Failed to fetch dashboard summary.", 500);
  }
}
