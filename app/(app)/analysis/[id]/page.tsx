import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { riskLabelTone } from "@/lib/constants";
import { displayRiskLabel } from "@/lib/utils";
import { getAnalysisById } from "@/services/analysis-service";

export default async function AnalysisDetailPage({ params }: { params: { id: string } }) {
  const report = await getAnalysisById(params.id);
  if (!report) {
    notFound();
  }

  return (
    <div>
      <Topbar
        title="报告详情"
        subtitle="用于答辩讲解、结构化复盘与进一步追问的完整分析视图。"
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={`/copilot?draft=${encodeURIComponent(`请基于报告 ${report.id} 解释最重要的饮食调整原因，并给出更稳妥的执行建议。`)}`}>
              继续追问
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 p-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>报告摘要</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="text-5xl font-semibold tracking-tight text-slate-950">{report.score}</div>
            <div className="flex flex-wrap gap-2">
              {report.riskTags.length > 0 ? report.riskTags.map((tag) => (
                <Badge key={tag} variant={riskLabelTone[tag] ?? "default"}>
                  {displayRiskLabel(tag)}
                </Badge>
              )) : <Badge>整体稳定</Badge>}
            </div>
            <p className="text-sm leading-7 text-slate-600">{report.explanation}</p>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <div className="text-sm font-semibold text-slate-900">关联餐次</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {report.meal?.items.map((item) => item.foodName).join("、") ?? "未关联餐次"}
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <div className="text-sm font-semibold text-slate-900">症状回访</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {report.symptom
                  ? `腹胀 ${report.symptom.bloating}/10，腹痛 ${report.symptom.abdominalPain}/10，整体耐受 ${report.symptom.overallScore}/10。`
                  : "暂无关联的症状反馈记录。"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>结构化输出</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-900">规则引擎结果</p>
              <pre className="overflow-auto rounded-[24px] bg-slate-950 p-5 text-xs leading-6 text-slate-100">
                {JSON.stringify(report.rawRuleOutput, null, 2)}
              </pre>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-900">AI 总结结果</p>
              <pre className="overflow-auto rounded-[24px] bg-slate-950 p-5 text-xs leading-6 text-slate-100">
                {JSON.stringify(report.rawAiOutput, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
