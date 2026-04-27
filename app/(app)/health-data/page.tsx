import { ReportUpload } from "@/components/features/report-upload";
import { HealthMetricForm } from "@/components/features/health-metric-form";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCurrentUserId } from "@/lib/auth";
import { displayMetricType, formatDateTime } from "@/lib/utils";
import { listHealthMetrics } from "@/services/health-service";
import { listReports } from "@/services/report-service";

export default async function HealthDataPage() {
  const userId = await getCurrentUserId();
  const [metrics, reports] = await Promise.all([listHealthMetrics(userId), listReports(userId)]);

  return (
    <div>
      <Topbar title="健康数据" subtitle="录入血糖、睡眠、压力、排便情况、炎症指标及体检报告，为饮食分析提供医学上下文。" />
      <div className="space-y-6 p-6">
        <HealthMetricForm />

        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <ReportUpload />
          <Card className="border-slate-200/80 bg-white/84">
            <CardHeader><CardTitle>录入建议</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm leading-7 text-slate-600">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">控糖场景优先补充空腹血糖、餐后血糖等与餐次相关的指标。</div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">睡眠、压力、排便情况有助于解释症状波动，而不仅是看单次饮食。</div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">炎症指标与体检报告能增强科研展示与医疗健康科技场景的可信度。</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card className="border-slate-200/80 bg-white/84">
            <CardHeader><CardTitle>历史指标</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>指标名称</TableHead>
                    <TableHead>数值</TableHead>
                    <TableHead>记录时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metrics.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{displayMetricType(item.metricType)}</TableCell>
                      <TableCell>{item.metricValue} {item.unit}</TableCell>
                      <TableCell>{formatDateTime(item.recordedAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 bg-white/84">
            <CardHeader><CardTitle>已上传报告</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>文件名</TableHead>
                    <TableHead>类型</TableHead>
                    <TableHead>上传时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.fileName}</TableCell>
                      <TableCell>{item.fileType}</TableCell>
                      <TableCell>{formatDateTime(item.uploadedAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
