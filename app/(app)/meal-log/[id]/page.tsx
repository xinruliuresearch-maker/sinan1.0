import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { riskLabelTone } from "@/lib/constants";
import { displayCategory, displayMealType, displayRiskLabel, formatDateTime } from "@/lib/utils";
import { getMealById } from "@/services/meal-service";

export default async function MealDetailPage({ params }: { params: { id: string } }) {
  const meal = await getMealById(params.id);
  if (!meal) {
    notFound();
  }

  return (
    <div>
      <Topbar
        title="餐次详情"
        subtitle="查看单次饮食的组成、关联症状与分析快照，并把这顿饭作为问答上下文继续追问。"
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={`/copilot?draft=${encodeURIComponent("请分析这顿饭为什么可能导致不适，并给出更安全的替代建议。")}`}>
              基于此餐提问
            </Link>
          </Button>
        }
      />
      <div className="grid gap-6 p-6 xl:grid-cols-[1fr_1fr]">
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>{displayMealType(meal.mealType)}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-slate-500">{formatDateTime(meal.eatenAt)}</div>
            <div className="space-y-3">
              {meal.items.map((item) => (
                <div key={item.id} className="rounded-[20px] border border-slate-200 bg-slate-50 p-4">
                  <div className="text-sm font-semibold text-slate-900">{item.foodName}</div>
                  <div className="mt-1 text-sm text-slate-600">
                    {displayCategory(item.category)} · {item.amount} {item.unit} · {item.cookingMethod ?? "未填写烹饪方式"}
                  </div>
                </div>
              ))}
            </div>
            {meal.notes && <p className="text-sm leading-7 text-slate-600">{meal.notes}</p>}
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>关联反馈与分析</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <div className="text-sm font-semibold text-slate-900">症状反馈</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {meal.symptom
                  ? `腹胀 ${meal.symptom.bloating}/10，腹痛 ${meal.symptom.abdominalPain}/10，腹泻 ${meal.symptom.diarrhea}/10，整体评分 ${meal.symptom.overallScore}/10。`
                  : "当前还没有关联的症状反馈。"}
              </p>
            </div>

            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <div className="text-sm font-semibold text-slate-900">最新分析快照</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {meal.analysis?.riskTags?.map((tag) => (
                  <Badge key={tag} variant={riskLabelTone[tag] ?? "default"}>{displayRiskLabel(tag)}</Badge>
                ))}
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {meal.analysis ? `最近一次关联适配分：${meal.analysis.score}` : "当前还没有关联分析报告。"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
