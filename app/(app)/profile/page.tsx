import { Topbar } from "@/components/layout/topbar";
import { ProfileForm } from "@/components/features/profile-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUserId } from "@/lib/auth";
import { displayCondition, displayGoal } from "@/lib/utils";
import { findUserById } from "@/services/auth-service";
import { getProfileByUserId } from "@/services/profile-service";

export default async function ProfilePage() {
  const userId = await getCurrentUserId();
  const [profile, user] = await Promise.all([getProfileByUserId(userId), findUserById(userId)]);

  return (
    <div>
      <Topbar title="用户画像" subtitle="维护驱动所有分析、报告与问答结果的个人画像与营养目标。" />
      <div className="grid gap-6 p-6 xl:grid-cols-[0.72fr_1.28fr]">
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>用户概览卡</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-xs tracking-[0.28em] text-slate-400">姓名</div>
              <div className="mt-2 text-2xl font-semibold text-slate-950">{user?.name ?? "演示用户"}</div>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600">
              <div>目标：{profile?.goal ? displayGoal(profile.goal) : "未设置"}</div>
              <div>健康状况：{profile?.conditions.map(displayCondition).join("、") || "暂无"}</div>
              <div>过敏原：{profile?.allergies.join("、") || "暂无"}</div>
              <div>忌口：{profile?.avoidFoods.join("、") || "暂无"}</div>
            </div>
          </CardContent>
        </Card>
        <ProfileForm profile={profile} userName={user?.name ?? "演示用户"} />
      </div>
    </div>
  );
}
