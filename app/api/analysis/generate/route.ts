import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { generateAnalysisReport } from "@/services/analysis-service";

export async function POST(request: Request) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    const report = await generateAnalysisReport({
      userId,
      mealLogId: body.mealLogId,
      date: body.date
    });
    return ok(report, "分析报告已生成");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "生成分析失败", 500);
  }
}
