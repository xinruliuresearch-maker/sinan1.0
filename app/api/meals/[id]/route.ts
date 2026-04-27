import { fail, ok } from "@/lib/api-response";
import { getMealById } from "@/services/meal-service";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const meal = await getMealById(params.id);
    if (!meal) {
      return fail("未找到该餐次", 404);
    }
    return ok(meal);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取餐次详情失败", 500);
  }
}
