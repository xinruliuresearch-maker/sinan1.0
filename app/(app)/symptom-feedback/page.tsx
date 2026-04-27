import { SymptomForm } from "@/components/features/symptom-form";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCurrentUserId } from "@/lib/auth";
import { listMeals } from "@/services/meal-service";
import { listSymptoms } from "@/services/symptom-service";

export default async function SymptomFeedbackPage() {
  const userId = await getCurrentUserId();
  const [meals, symptoms] = await Promise.all([listMeals(userId), listSymptoms(userId)]);

  return (
    <div>
      <Topbar title="症状反馈" subtitle="把腹胀、腹痛、恶心、腹泻、便秘、饱腹感与精力状态关联到具体餐次，完善闭环反馈。" />
      <div className="space-y-6 p-6">
        <SymptomForm meals={meals} />
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>历史反馈记录</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>餐次 ID</TableHead>
                  <TableHead>腹胀</TableHead>
                  <TableHead>腹痛</TableHead>
                  <TableHead>精力</TableHead>
                  <TableHead>整体评分</TableHead>
                  <TableHead>备注</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {symptoms.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.mealLogId}</TableCell>
                    <TableCell>{item.bloating}</TableCell>
                    <TableCell>{item.abdominalPain}</TableCell>
                    <TableCell>{item.energyLevel}</TableCell>
                    <TableCell>{item.overallScore}</TableCell>
                    <TableCell>{item.notes ?? "-"}</TableCell>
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
