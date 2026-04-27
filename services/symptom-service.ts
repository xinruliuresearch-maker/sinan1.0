import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { SymptomFeedbackRecord } from "@/lib/types";

export async function listSymptoms(userId: string) {
  if (prisma) {
    const symptoms = await prisma.symptomFeedback.findMany({
      where: { mealLog: { userId } },
      orderBy: { createdAt: "desc" }
    });
    return symptoms.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
      notes: item.notes ?? undefined
    }));
  }

  const mealIds = demoStore.meals.filter((item) => item.userId === userId).map((meal) => meal.id);
  return demoStore.symptoms
    .filter((item) => mealIds.includes(item.mealLogId))
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function findSymptomByMealId(mealLogId: string) {
  if (prisma) {
    const symptom = await prisma.symptomFeedback.findUnique({ where: { mealLogId } });
    return symptom
      ? {
          ...symptom,
          createdAt: symptom.createdAt.toISOString(),
          notes: symptom.notes ?? undefined
        }
      : null;
  }

  return demoStore.symptoms.find((item) => item.mealLogId === mealLogId) ?? null;
}

export async function createSymptomFeedback(input: Omit<SymptomFeedbackRecord, "id" | "createdAt">) {
  if (prisma) {
    const symptom = await prisma.symptomFeedback.upsert({
      where: { mealLogId: input.mealLogId },
      update: { ...input, notes: input.notes },
      create: input
    });
    return {
      ...symptom,
      createdAt: symptom.createdAt.toISOString(),
      notes: symptom.notes ?? undefined
    };
  }

  const existing = demoStore.symptoms.find((item) => item.mealLogId === input.mealLogId);
  if (existing) {
    Object.assign(existing, input);
    return existing;
  }

  const symptom: SymptomFeedbackRecord = {
    id: `symptom-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    ...input
  };
  demoStore.symptoms.unshift(symptom);
  return symptom;
}
