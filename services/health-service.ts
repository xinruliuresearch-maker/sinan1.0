import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { HealthMetricRecord } from "@/lib/types";

export async function listHealthMetrics(userId: string) {
  if (prisma) {
    const metrics = await prisma.healthMetric.findMany({
      where: { userId },
      orderBy: { recordedAt: "desc" }
    });
    return metrics.map((item) => ({
      ...item,
      unit: item.unit ?? undefined,
      note: item.note ?? undefined,
      recordedAt: item.recordedAt.toISOString()
    }));
  }

  return demoStore.healthMetrics
    .filter((item) => item.userId === userId)
    .sort((a, b) => +new Date(b.recordedAt) - +new Date(a.recordedAt));
}

export async function createHealthMetric(userId: string, input: Omit<HealthMetricRecord, "id" | "userId">) {
  if (prisma) {
    const metric = await prisma.healthMetric.create({
      data: {
        userId,
        ...input,
        recordedAt: new Date(input.recordedAt)
      }
    });
    return {
      ...metric,
      unit: metric.unit ?? undefined,
      note: metric.note ?? undefined,
      recordedAt: metric.recordedAt.toISOString()
    };
  }

  const metric: HealthMetricRecord = {
    id: `metric-${crypto.randomUUID()}`,
    userId,
    ...input
  };
  demoStore.healthMetrics.unshift(metric);
  return metric;
}
