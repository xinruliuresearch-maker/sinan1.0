import { MealLogRecord, RuleEngineOutput, SymptomFeedbackRecord, UserProfileRecord } from "@/lib/types";

export function buildAnalysisPrompt(params: {
  profile: UserProfileRecord | null;
  meal: MealLogRecord;
  symptom?: SymptomFeedbackRecord | null;
  ruleOutput: RuleEngineOutput;
}) {
  const { profile, meal, symptom, ruleOutput } = params;

  return `
You are a careful personalized nutrition assistant for chronic disease meal review.
Return JSON with keys: score, riskTags, explanation, alternatives, nextMealSuggestion.

Profile:
- age: ${profile?.age ?? "unknown"}
- sex: ${profile?.sex ?? "unknown"}
- conditions: ${profile?.conditions.join(", ") || "none"}
- allergies: ${profile?.allergies.join(", ") || "none"}
- avoidFoods: ${profile?.avoidFoods.join(", ") || "none"}
- goal: ${profile?.goal ?? "unknown"}

Meal:
- type: ${meal.mealType}
- eatenAt: ${meal.eatenAt}
- notes: ${meal.notes ?? ""}
- items: ${meal.items.map((item) => `${item.foodName}/${item.category}/${item.amount}${item.unit}/${item.cookingMethod ?? ""}`).join("; ")}

Symptoms:
- bloating: ${symptom?.bloating ?? "n/a"}
- abdominalPain: ${symptom?.abdominalPain ?? "n/a"}
- nausea: ${symptom?.nausea ?? "n/a"}
- diarrhea: ${symptom?.diarrhea ?? "n/a"}
- constipation: ${symptom?.constipation ?? "n/a"}
- satiety: ${symptom?.satiety ?? "n/a"}
- energyLevel: ${symptom?.energyLevel ?? "n/a"}
- overallScore: ${symptom?.overallScore ?? "n/a"}
- notes: ${symptom?.notes ?? ""}

Rule layer:
- score: ${ruleOutput.score}
- riskTags: ${ruleOutput.riskTags.join(", ") || "none"}
- reasons: ${ruleOutput.explanation.join(" | ")}

Requirements:
- explain why, not only what
- stay medically cautious
- do not provide a definitive diagnosis
- provide practical substitutions
- align with the user's recent records
  `.trim();
}
