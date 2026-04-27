import { AIAnalysisOutput, MealLogRecord, RuleEngineOutput, SymptomFeedbackRecord, UserProfileRecord } from "@/lib/types";

export function generateMockAnalysis(params: {
  profile: UserProfileRecord | null;
  meal: MealLogRecord;
  symptom?: SymptomFeedbackRecord | null;
  ruleOutput: RuleEngineOutput;
}): AIAnalysisOutput {
  const { profile, meal, symptom, ruleOutput } = params;
  const foods = meal.items.map((item) => item.foodName).join(", ");
  const symptomLine =
    symptom && symptom.overallScore <= 5
      ? "The post-meal feedback suggests that tolerance was only moderate to poor."
      : "The symptom signal does not suggest a major immediate deterioration.";

  const alternatives =
    ruleOutput.riskTags.length === 0
      ? ["Keep the same meal structure and repeat the carb-protein-vegetable balance.", "If extra satiety is needed, add a low-sugar protein snack."]
      : meal.items.slice(0, 2).map((item) => `Replace ${item.foodName} with a gentler or lower-glycemic alternative from the same category.`);

  return {
    score: ruleOutput.score,
    riskTags: ruleOutput.riskTags,
    explanation: `This analysis focuses on ${foods}. ${ruleOutput.explanation.join(" ")} ${symptomLine} For the goal of ${profile?.goal ?? "current symptom management"}, the system prioritizes irritation risk, glucose load, and meal tolerance so the recommendation remains specific and explainable.`,
    alternatives,
    nextMealSuggestion:
      profile?.goal === "Glucose control"
        ? "Keep the next meal portioned and pair carbohydrate with protein and non-starchy vegetables."
        : "Keep the next meal warm, low-fat, and low-irritation with a soft carb and steamed protein.",
    confidence: "mock"
  };
}
