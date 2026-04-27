import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { AnalysisReportRecord, MealItemRecord, MealLogRecord, MealLogViewRecord, SymptomFeedbackRecord } from "@/lib/types";

function summarizeAnalysis(analysis?: AnalysisReportRecord | null) {
  return analysis
    ? {
        id: analysis.id,
        score: analysis.score,
        riskTags: analysis.riskTags,
        createdAt: analysis.createdAt
      }
    : null;
}

function enrichMeal(
  meal: MealLogRecord,
  symptom?: SymptomFeedbackRecord | null,
  analysis?: AnalysisReportRecord | null
): MealLogViewRecord {
  return {
    ...meal,
    symptom: symptom ?? null,
    analysis: summarizeAnalysis(analysis)
  };
}

export async function listMeals(userId: string): Promise<MealLogViewRecord[]> {
  if (prisma) {
    const meals = await prisma.mealLog.findMany({
      where: { userId },
      include: {
        items: true,
        symptom: true,
        reports: {
          orderBy: { createdAt: "desc" },
          take: 1
        }
      },
      orderBy: { eatenAt: "desc" }
    });

    return meals.map((meal) => ({
      id: meal.id,
      userId: meal.userId,
      mealType: meal.mealType,
      eatenAt: meal.eatenAt.toISOString(),
      notes: meal.notes ?? undefined,
      createdAt: meal.createdAt.toISOString(),
      items: meal.items.map((item) => ({
        ...item,
        notes: item.notes ?? undefined,
        cookingMethod: item.cookingMethod ?? undefined
      })),
      symptom: meal.symptom
        ? {
            ...meal.symptom,
            createdAt: meal.symptom.createdAt.toISOString(),
            notes: meal.symptom.notes ?? undefined
          }
        : null,
      analysis: meal.reports[0]
        ? {
            id: meal.reports[0].id,
            score: meal.reports[0].score,
            riskTags: JSON.parse(meal.reports[0].riskTags) as string[],
            createdAt: meal.reports[0].createdAt.toISOString()
          }
        : null
    }));
  }

  return demoStore.meals
    .filter((item) => item.userId === userId)
    .sort((a, b) => +new Date(b.eatenAt) - +new Date(a.eatenAt))
    .map((meal) => {
      const symptom = demoStore.symptoms.find((item) => item.mealLogId === meal.id);
      const analysis = demoStore.analyses.find((item) => item.mealLogId === meal.id);
      return enrichMeal(meal, symptom, analysis);
    });
}

export async function getMealById(id: string): Promise<MealLogViewRecord | null> {
  if (prisma) {
    const meal = await prisma.mealLog.findUnique({
      where: { id },
      include: {
        items: true,
        symptom: true,
        reports: {
          orderBy: { createdAt: "desc" },
          take: 1
        }
      }
    });
    if (!meal) {
      return null;
    }

    return {
      id: meal.id,
      userId: meal.userId,
      mealType: meal.mealType,
      eatenAt: meal.eatenAt.toISOString(),
      notes: meal.notes ?? undefined,
      createdAt: meal.createdAt.toISOString(),
      items: meal.items.map((item) => ({
        ...item,
        notes: item.notes ?? undefined,
        cookingMethod: item.cookingMethod ?? undefined
      })),
      symptom: meal.symptom
        ? {
            ...meal.symptom,
            createdAt: meal.symptom.createdAt.toISOString(),
            notes: meal.symptom.notes ?? undefined
          }
        : null,
      analysis: meal.reports[0]
        ? {
            id: meal.reports[0].id,
            score: meal.reports[0].score,
            riskTags: JSON.parse(meal.reports[0].riskTags) as string[],
            createdAt: meal.reports[0].createdAt.toISOString()
          }
        : null
    };
  }

  const meal = demoStore.meals.find((item) => item.id === id);
  if (!meal) {
    return null;
  }
  const symptom = demoStore.symptoms.find((item) => item.mealLogId === meal.id);
  const analysis = demoStore.analyses.find((item) => item.mealLogId === meal.id);
  return enrichMeal(meal, symptom, analysis);
}

export async function createMeal(userId: string, input: Omit<MealLogRecord, "id" | "userId" | "createdAt">) {
  if (prisma) {
    const meal = await prisma.mealLog.create({
      data: {
        userId,
        mealType: input.mealType,
        eatenAt: new Date(input.eatenAt),
        notes: input.notes,
        items: {
          create: input.items.map((item) => ({
            foodName: item.foodName,
            category: item.category,
            amount: item.amount,
            unit: item.unit,
            cookingMethod: item.cookingMethod,
            notes: item.notes
          }))
        }
      },
      include: { items: true }
    });

    return {
      id: meal.id,
      userId: meal.userId,
      mealType: meal.mealType,
      eatenAt: meal.eatenAt.toISOString(),
      notes: meal.notes ?? undefined,
      createdAt: meal.createdAt.toISOString(),
      items: meal.items.map((item) => ({
        ...item,
        notes: item.notes ?? undefined,
        cookingMethod: item.cookingMethod ?? undefined
      })),
      symptom: null,
      analysis: null
    } satisfies MealLogViewRecord;
  }

  const mealId = `meal-${crypto.randomUUID()}`;
  const items: MealItemRecord[] = input.items.map((item) => ({
    ...item,
    id: `item-${crypto.randomUUID()}`,
    mealLogId: mealId
  }));
  const meal: MealLogRecord = {
    id: mealId,
    userId,
    mealType: input.mealType,
    eatenAt: input.eatenAt,
    notes: input.notes,
    createdAt: new Date().toISOString(),
    items
  };
  demoStore.meals.unshift(meal);
  return enrichMeal(meal);
}
