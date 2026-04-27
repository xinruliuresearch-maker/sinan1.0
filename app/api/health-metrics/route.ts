import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { createHealthMetric, listHealthMetrics } from "@/services/health-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    const data = await listHealthMetrics(userId);
    return ok(data);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取健康数据失败。", 500);
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    const item = await createHealthMetric(userId, body);
    return ok(item, "健康指标已记录。");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "创建健康指标失败。", 500);
  }
}
