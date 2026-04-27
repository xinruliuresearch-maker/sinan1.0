import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatCard({ title, value, hint }: { title: string; value: string | number; hint: string }) {
  return (
    <Card className="border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f9fcfd_100%)] shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-slate-500">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold tracking-tight text-slate-900">{value}</div>
        <p className="mt-2 text-sm leading-6 text-slate-500">{hint}</p>
      </CardContent>
    </Card>
  );
}
