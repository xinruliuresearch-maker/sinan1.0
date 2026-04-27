import type { Route } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QuickActionCard({
  title,
  description,
  href
}: {
  title: string;
  description: string;
  href: Route;
}) {
  return (
    <Link href={href}>
      <Card className="h-full border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbfc_100%)] transition-all hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-soft">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-base text-slate-900">
            {title}
            <ArrowRight className="h-4 w-4 text-cyan-700" />
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-7 text-slate-600">{description}</CardContent>
      </Card>
    </Link>
  );
}
