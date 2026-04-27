import Link from "next/link";
import { DashboardCharts } from "@/components/features/dashboard-charts";
import { QuickActionCard } from "@/components/features/quick-action-card";
import { StatCard } from "@/components/features/stat-card";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUserId } from "@/lib/auth";
import { getDashboardSummary } from "@/services/dashboard-service";

export default async function DashboardPage() {
  const userId = await getCurrentUserId();
  const summary = await getDashboardSummary(userId);

  return (
    <div>
      <Topbar
        title="趋势看板"
        subtitle="从趋势角度观察饮食适配度、症状波动、风险分布与关键健康指标，便于汇报与复盘。"
        actions={
          <Button asChild className="rounded-2xl">
            <Link href="/copilot?draft=请总结我最近 7 天最值得注意的饮食风险与下一步动作。">询问近期风险</Link>
          </Button>
        }
      />

      <div className="space-y-6 p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="平均适配分" value={summary.stats.averageScore} hint="基于历史分析报告计算" />
          <StatCard title="症状负担" value={summary.stats.symptomBurden} hint="近期胃肠不适平均水平" />
          <StatCard title="已记录餐次" value={summary.stats.mealsLogged} hint="当前趋势分析的饮食基数" />
          <StatCard title="最新血糖" value={summary.stats.latestGlucose ?? "-"} hint="最近一次血糖相关指标" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <DashboardCharts summary={summary} />
          <Card className="border-slate-200/80 bg-white/84">
            <CardHeader>
              <CardTitle>解读提示</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {summary.quickInsights.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <QuickActionCard
            title="分析近期风险"
            description="跳转到智能问答，并自动生成围绕近期风险结构的提问。"
            href="/copilot?draft=请分析我最近的饮食风险，并解释最主要的问题模式。"
          />
          <QuickActionCard
            title="获取下一餐建议"
            description="结合最近的饮食、症状和报告，询问更适合的下一餐方向。"
            href="/copilot?draft=结合我最近的记录，下一餐我应该怎么调整？"
          />
          <QuickActionCard
            title="总结近 7 天问题"
            description="让 AI 提炼最近一周最值得注意的 3 个信号与改进重点。"
            href="/copilot?draft=请总结我最近 7 天最需要注意的 3 个饮食问题。"
          />
        </div>
      </div>
    </div>
  );
}
