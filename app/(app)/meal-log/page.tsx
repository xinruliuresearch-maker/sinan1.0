import Link from "next/link";
import { MealForm } from "@/components/features/meal-form";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCurrentUserId } from "@/lib/auth";
import { displayMealType, formatDateTime } from "@/lib/utils";
import { listMeals } from "@/services/meal-service";

export default async function MealLogPage() {
  const userId = await getCurrentUserId();
  const meals = await listMeals(userId);

  return (
    <div>
      <Topbar title="饮食记录" subtitle="记录每一餐的时间、食物组成、份量与烹饪方式，为后续症状反馈与分析报告提供基础。" />
      <div className="space-y-6 p-6">
        <MealForm />
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>历史餐次记录</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>时间</TableHead>
                  <TableHead>餐次</TableHead>
                  <TableHead>食物</TableHead>
                  <TableHead>信号</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {meals.map((meal) => (
                  <TableRow key={meal.id}>
                    <TableCell>{formatDateTime(meal.eatenAt)}</TableCell>
                    <TableCell>{displayMealType(meal.mealType)}</TableCell>
                    <TableCell>{meal.items.map((item) => `${item.foodName}（${item.amount}${item.unit}）`).join("、")}</TableCell>
                    <TableCell>{meal.analysis ? `评分 ${meal.analysis.score}` : meal.symptom ? `症状 ${meal.symptom.overallScore}/10` : "-"}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" asChild className="rounded-xl">
                        <Link href={`/meal-log/${meal.id}`}>查看详情</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
