import { fail, ok } from "@/lib/api-response";
import { getAnalysisById } from "@/services/analysis-service";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const report = await getAnalysisById(params.id);
    if (!report) {
      return fail("未找到分析报告", 404);
    }
    return ok(report);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取分析详情失败", 500);
  }
}
