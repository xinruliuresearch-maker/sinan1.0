import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { createSymptomFeedback, listSymptoms } from "@/services/symptom-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    return ok(await listSymptoms(userId));
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取症状记录失败。", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const symptom = await createSymptomFeedback(body);
    return ok(symptom, "症状反馈已保存。");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "创建症状反馈失败。", 500);
  }
}
