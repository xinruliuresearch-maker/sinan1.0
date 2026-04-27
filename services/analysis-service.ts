import { generateMockAnalysis } from "@/ai/mock";
import { generateOpenAIAnalysis } from "@/ai/openai";
import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { AnalysisReportRecord, AnalysisReportViewRecord, RuleEngineOutput } from "@/lib/types";
import { evaluateMealByRules } from "@/rules/engine";
import { getMealById, listMeals } from "@/services/meal-service";
import { getProfileByUserId } from "@/services/profile-service";
import { findSymptomByMealId } from "@/services/symptom-service";

function serializeJson(value: unknown) {
  return JSON.stringify(value);
}

function parseJson<T>(value: string) {
  return JSON.parse(value) as T;
}

function toAnalysisView(report: AnalysisReportRecord, extra?: { meal?: Awaited<ReturnType<typeof getMealById>>; symptom?: Awaited<ReturnType<typeof findSymptomByMealId>> }): AnalysisReportViewRecord {
  const rawRuleOutput = report.rawRuleOutput as RuleEngineOutput;

  return {
    ...report,
    meal: extra?.meal ?? null,
    symptom: extra?.symptom ?? null,
    ruleMatches: rawRuleOutput?.matches ?? []
  };
}

export async function listAnalysisReports(userId: string): Promise<AnalysisReportViewRecord[]> {
  if (prisma) {
    const reports = await prisma.analysisReport.findMany({
      where: { userId },
      include: {
        mealLog: {
          include: {
            items: true,
            symptom: true,
            reports: { orderBy: { createdAt: "desc" }, take: 1 }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return reports.map((item) => {
      const parsed: AnalysisReportRecord = {
        ...item,
        riskTags: parseJson<string[]>(item.riskTags),
        alternatives: parseJson<string[]>(item.alternatives),
        rawRuleOutput: parseJson(item.rawRuleOutput),
        rawAiOutput: parseJson(item.rawAiOutput),
        createdAt: item.createdAt.toISOString()
      };

      return {
        ...parsed,
        meal: item.mealLog
          ? {
              id: item.mealLog.id,
              userId: item.mealLog.userId,
              mealType: item.mealLog.mealType,
              eatenAt: item.mealLog.eatenAt.toISOString(),
              notes: item.mealLog.notes ?? undefined,
              createdAt: item.mealLog.createdAt.toISOString(),
              items: item.mealLog.items.map((mealItem) => ({
                ...mealItem,
                notes: mealItem.notes ?? undefined,
                cookingMethod: mealItem.cookingMethod ?? undefined
              })),
              symptom: item.mealLog.symptom
                ? {
                    ...item.mealLog.symptom,
                    createdAt: item.mealLog.symptom.createdAt.toISOString(),
                    notes: item.mealLog.symptom.notes ?? undefined
                  }
                : null,
              analysis: {
                id: parsed.id,
                score: parsed.score,
                riskTags: parsed.riskTags,
                createdAt: parsed.createdAt
              }
            }
          : null,
        symptom: item.mealLog?.symptom
          ? {
              ...item.mealLog.symptom,
              createdAt: item.mealLog.symptom.createdAt.toISOString(),
              notes: item.mealLog.symptom.notes ?? undefined
            }
          : null,
        ruleMatches: (parsed.rawRuleOutput as RuleEngineOutput)?.matches ?? []
      };
    });
  }

  const reports = demoStore.analyses
    .filter((item) => item.userId === userId)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  return Promise.all(
    reports.map(async (report) => {
      const meal = report.mealLogId ? await getMealById(report.mealLogId) : null;
      const symptom = report.mealLogId ? await findSymptomByMealId(report.mealLogId) : null;
      return toAnalysisView(report, { meal, symptom });
    })
  );
}

export async function getAnalysisById(id: string): Promise<AnalysisReportViewRecord | null> {
  if (prisma) {
    const item = await prisma.analysisReport.findUnique({ where: { id } });
    if (!item) {
      return null;
    }
    const parsed: AnalysisReportRecord = {
      ...item,
      riskTags: parseJson<string[]>(item.riskTags),
      alternatives: parseJson<string[]>(item.alternatives),
      rawRuleOutput: parseJson(item.rawRuleOutput),
      rawAiOutput: parseJson(item.rawAiOutput),
      createdAt: item.createdAt.toISOString()
    };
    const meal = parsed.mealLogId ? await getMealById(parsed.mealLogId) : null;
    const symptom = parsed.mealLogId ? await findSymptomByMealId(parsed.mealLogId) : null;
    return toAnalysisView(parsed, { meal, symptom });
  }

  const report = demoStore.analyses.find((item) => item.id === id);
  if (!report) {
    return null;
  }
  const meal = report.mealLogId ? await getMealById(report.mealLogId) : null;
  const symptom = report.mealLogId ? await findSymptomByMealId(report.mealLogId) : null;
  return toAnalysisView(report, { meal, symptom });
}

export async function generateAnalysisReport(input: { userId: string; mealLogId?: string; date?: string }) {
  const meals = await listMeals(input.userId);
  const meal = input.mealLogId
    ? await getMealById(input.mealLogId)
    : meals.find((item) => item.eatenAt.startsWith(input.date ?? ""));

  if (!meal) {
    throw new Error("No meal log found for analysis.");
  }

  const profile = await getProfileByUserId(input.userId);
  const symptom = await findSymptomByMealId(meal.id);
  const ruleOutput = evaluateMealByRules(profile, meal);
  const aiOutput =
    (await generateOpenAIAnalysis({ profile, meal, symptom, ruleOutput })) ??
    generateMockAnalysis({ profile, meal, symptom, ruleOutput });

  const payload: Omit<AnalysisReportRecord, "id" | "createdAt"> = {
    userId: input.userId,
    mealLogId: meal.id,
    score: aiOutput.score,
    riskTags: aiOutput.riskTags,
    explanation: aiOutput.explanation,
    alternatives: aiOutput.alternatives,
    nextMealSuggestion: aiOutput.nextMealSuggestion,
    rawRuleOutput: ruleOutput,
    rawAiOutput: aiOutput
  };

  if (prisma) {
    const created = await prisma.analysisReport.create({
      data: {
        ...payload,
        riskTags: serializeJson(payload.riskTags),
        alternatives: serializeJson(payload.alternatives),
        rawRuleOutput: serializeJson(payload.rawRuleOutput),
        rawAiOutput: serializeJson(payload.rawAiOutput)
      }
    });

    return toAnalysisView({
      ...created,
      riskTags: parseJson<string[]>(created.riskTags),
      alternatives: parseJson<string[]>(created.alternatives),
      rawRuleOutput: parseJson(created.rawRuleOutput),
      rawAiOutput: parseJson(created.rawAiOutput),
      createdAt: created.createdAt.toISOString()
    }, { meal, symptom });
  }

  const report: AnalysisReportRecord = {
    id: `analysis-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    ...payload
  };
  demoStore.analyses.unshift(report);
  return toAnalysisView(report, { meal, symptom });
}
