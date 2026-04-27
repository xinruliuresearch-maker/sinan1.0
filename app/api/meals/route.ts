import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { createMeal, listMeals } from "@/services/meal-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    return ok(await listMeals(userId));
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取餐次记录失败。", 500);
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    return ok(await createMeal(userId, body), "餐次已保存。");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "创建餐次失败。", 500);
  }
}
