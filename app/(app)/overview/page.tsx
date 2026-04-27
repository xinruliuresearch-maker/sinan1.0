import Link from "next/link";
import { ArrowRight, HeartPulse, MessageSquareMore, Sparkles } from "lucide-react";
import { QuickActionCard } from "@/components/features/quick-action-card";
import { StatCard } from "@/components/features/stat-card";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUserId } from "@/lib/auth";
import { riskLabelTone } from "@/lib/constants";
import { displayGoal, displayMealType, displayMetricType, displayRiskLabel, formatDateTime } from "@/lib/utils";
import { getDashboardSummary } from "@/services/dashboard-service";
import { getProfileByUserId } from "@/services/profile-service";

export default async function OverviewPage() {
  const userId = await getCurrentUserId();
  const [summary, profile] = await Promise.all([getDashboardSummary(userId), getProfileByUserId(userId)]);

  return (
    <div>
      <Topbar
        title="系统总览"
        subtitle="用于快速理解当前饮食状态、症状信号、最新风险与下一步动作的核心工作台。"
        actions={
          <Button asChild className="rounded-2xl">
            <Link href="/copilot">
              进入智能问答
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <div className="space-y-6 p-6">
        <div className="grid gap-4 xl:grid-cols-5">
          <StatCard title="当前目标" value={profile?.goal ? displayGoal(profile.goal) : "未设置"} hint="本轮核心营养目标" />
          <StatCard title="平均适配分" value={summary.stats.averageScore} hint="基于历史分析报告" />
          <StatCard title="已记录餐次" value={summary.stats.mealsLogged} hint="当前可用饮食证据量" />
          <StatCard title="活跃风险数" value={summary.stats.activeRiskCount} hint="最新风险标签强度" />
          <StatCard title="已上传报告" value={summary.stats.reportsUploaded} hint="体检与检查资料输入" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <Card className="border-slate-200/80 bg-white/82 shadow-sm">
            <CardHeader>
              <CardTitle>今日闭环状态</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-[26px] border border-slate-200 bg-slate-50/90 p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <HeartPulse className="h-4 w-4 text-cyan-700" />
                  最新餐次
                </div>
                <div className="mt-3 text-lg font-semibold text-slate-950">
                  {summary.todaySummary.latestMeal ? displayMealType(summary.todaySummary.latestMeal.mealType) : "暂无记录"}
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {summary.todaySummary.latestMeal?.items.map((item) => item.foodName).join("、") ?? "记录一餐后，这里会自动展示核心饮食结构。"}
                </p>
              </div>
              <div className="rounded-[26px] border border-slate-200 bg-slate-50/90 p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <Sparkles className="h-4 w-4 text-cyan-700" />
                  最新症状
                </div>
                <div className="mt-3 text-lg font-semibold text-slate-950">
                  {summary.todaySummary.latestSymptoms ? `${summary.todaySummary.latestSymptoms.overallScore}/10` : "暂无反馈"}
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {summary.todaySummary.latestSymptoms
                    ? `腹胀 ${summary.todaySummary.latestSymptoms.bloating}/10，腹痛 ${summary.todaySummary.latestSymptoms.abdominalPain}/10。`
                    : "补充餐后反馈后，系统会完善饮食与症状之间的因果链。"}
                </p>
              </div>
              <div className="rounded-[26px] border border-slate-200 bg-slate-50/90 p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <MessageSquareMore className="h-4 w-4 text-cyan-700" />
                  最新指标
                </div>
                <div className="mt-3 text-lg font-semibold text-slate-950">
                  {summary.todaySummary.latestMetric ? displayMetricType(summary.todaySummary.latestMetric.metricType) : "暂无录入"}
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {summary.todaySummary.latestMetric
                    ? `${summary.todaySummary.latestMetric.metricValue}${summary.todaySummary.latestMetric.unit}`
                    : "可录入空腹血糖、餐后血糖、睡眠、压力、排便情况或炎症指标。"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbfd_100%)] shadow-sm">
            <CardHeader>
              <CardTitle>最新分析报告</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-5xl font-semibold tracking-tight text-slate-950">{summary.todaySummary.latestAnalysis?.score ?? "--"}</div>
              <div className="flex flex-wrap gap-2">
                {(summary.todaySummary.latestAnalysis?.riskTags ?? []).map((tag) => (
                  <Badge key={tag} variant={riskLabelTone[tag] ?? "default"}>
                    {displayRiskLabel(tag)}
                  </Badge>
                ))}
              </div>
              <p className="text-sm leading-7 text-slate-600">
                {summary.todaySummary.latestAnalysis?.explanation ?? "生成或查看一份分析报告后，这里会显示原因解释与策略摘要。"}
              </p>
              {summary.todaySummary.latestAnalysis && (
                <Button variant="outline" asChild className="rounded-2xl">
                  <Link href={`/analysis/${summary.todaySummary.latestAnalysis.id}`}>查看完整报告</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <Card className="border-slate-200/80 bg-white/82">
            <CardHeader>
              <CardTitle>近期提示</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {summary.quickInsights.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 bg-white/82">
            <CardHeader>
              <CardTitle>近期餐次与报告时间线</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {summary.recentMeals.slice(0, 3).map((meal) => (
                <div key={meal.id} className="rounded-[24px] border border-slate-200 p-4">
                  <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{displayMealType(meal.mealType)}</div>
                      <div className="text-sm leading-7 text-slate-600">{meal.items.map((item) => item.foodName).join("、")}</div>
                    </div>
                    <div className="text-xs tracking-[0.24em] text-slate-400">{formatDateTime(meal.eatenAt)}</div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {meal.analysis?.riskTags.map((tag) => (
                      <Badge key={tag} variant={riskLabelTone[tag] ?? "default"}>
                        {displayRiskLabel(tag)}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <QuickActionCard title="记录饮食" description="新增一餐并记录食物、份量、烹饪方式与补充说明。" href="/meal-log" />
          <QuickActionCard title="填写反馈" description="将腹胀、腹痛、精力状态等信息与具体餐次建立关联。" href="/symptom-feedback" />
          <QuickActionCard title="生成报告" description="基于规则与 AI 总结生成新的解释型分析报告。" href="/analysis" />
          <QuickActionCard title="继续追问" description="在智能问答中围绕风险、模式与下一餐调整继续深入分析。" href="/copilot" />
        </div>
      </div>
    </div>
  );
}
