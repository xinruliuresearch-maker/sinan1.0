import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { getProfileByUserId, upsertProfile } from "@/services/profile-service";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    const profile = await getProfileByUserId(userId);
    return ok(profile);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "获取资料失败。", 500);
  }
}

export async function PUT(request: Request) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    const profile = await upsertProfile(userId, {
      age: body.age ?? null,
      sex: body.sex ?? null,
      height: body.height ?? null,
      weight: body.weight ?? null,
      conditions: body.conditions ?? [],
      preferences: body.preferences ?? [],
      allergies: body.allergies ?? [],
      avoidFoods: body.avoidFoods ?? [],
      goal: body.goal ?? null
    });
    return ok(profile, "资料已更新。");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "更新资料失败。", 500);
  }
}
