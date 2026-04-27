import Link from "next/link";
import { AnalysisGenerator } from "@/components/features/analysis-generator";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUserId } from "@/lib/auth";
import { riskLabelTone } from "@/lib/constants";
import { displayRiskLabel, formatDateTime } from "@/lib/utils";
import { listAnalysisReports } from "@/services/analysis-service";
import { listMeals } from "@/services/meal-service";

export default async function AnalysisPage() {
  const userId = await getCurrentUserId();
  const [reports, meals] = await Promise.all([listAnalysisReports(userId), listMeals(userId)]);

  return (
    <div>
      <Topbar
        title="分析报告"
        subtitle="以报告视图集中展示总体评分、风险标签、命中规则、原因解释、替代建议与下一餐方向。"
      />
      <div className="space-y-6 p-6">
        <AnalysisGenerator meals={meals} />
        <div className="grid gap-6">
          {reports.map((report) => (
            <Card key={report.id} className="border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbfc_100%)] shadow-sm">
              <CardHeader className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <div className="text-xs font-semibold tracking-[0.28em] text-cyan-700">智能分析报告</div>
                  <CardTitle className="mt-3 text-4xl tracking-tight">{report.score}</CardTitle>
                  <p className="mt-2 text-sm text-slate-500">{formatDateTime(report.createdAt)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {report.riskTags.length > 0 ? (
                    report.riskTags.map((tag) => (
                      <Badge key={tag} variant={riskLabelTone[tag] ?? "default"}>
                        {displayRiskLabel(tag)}
                      </Badge>
                    ))
                  ) : (
                    <Badge>整体稳定</Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <div className="space-y-5">
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                    <div className="text-sm font-semibold text-slate-900">原因解释</div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{report.explanation}</p>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                    <div className="text-sm font-semibold text-slate-900">命中规则</div>
                    <div className="mt-3 space-y-3">
                      {report.ruleMatches.length > 0 ? (
                        report.ruleMatches.map((item) => (
                          <div key={item.code} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                            <div className="text-sm font-medium text-slate-900">{displayRiskLabel(item.label)}</div>
                            <div className="mt-1 text-sm leading-7 text-slate-600">{item.reason}</div>
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-slate-600">当前未命中高风险规则，整体饮食适配度相对稳定。</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                    <div className="text-sm font-semibold text-slate-900">关联餐次与症状回溯</div>
                    <div className="mt-3 text-sm leading-7 text-slate-600">
                      <div>相关饮食：{report.meal?.items.map((item) => item.foodName).join("、") ?? "未关联餐次"}</div>
                      <div className="mt-1">
                        症状反馈：
                        {report.symptom
                          ? ` 腹胀 ${report.symptom.bloating}/10，腹痛 ${report.symptom.abdominalPain}/10，主观整体 ${report.symptom.overallScore}/10`
                          : " 暂无关联症状反馈"}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                    <div className="text-sm font-semibold text-slate-900">替代建议</div>
                    <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                      {report.alternatives.map((item) => <li key={item}>- {item}</li>)}
                    </ul>
                  </div>

                  <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                    <div className="text-sm font-semibold text-slate-900">下一餐建议</div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{report.nextMealSuggestion}</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" asChild className="rounded-2xl">
                      <Link href={`/analysis/${report.id}`}>查看完整详情</Link>
                    </Button>
                    <Button asChild className="rounded-2xl">
                      <Link href={`/copilot?draft=${encodeURIComponent(`请基于分析报告 ${report.id} 继续解释最重要的饮食调整，并给出下一步可执行建议。`)}`}>
                        继续追问
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
