import { MealLogRecord, RuleEngineOutput, UserProfileRecord } from "@/lib/types";
import { ruleCatalog } from "@/rules/catalog";

const severityPenalty = {
  low: 6,
  medium: 12,
  high: 18
};

export function evaluateMealByRules(profile: UserProfileRecord | null, meal: MealLogRecord): RuleEngineOutput {
  const matches = ruleCatalog
    .filter((rule) => rule.test(profile, meal))
    .map((rule) => ({
      code: rule.code,
      label: rule.label,
      reason: rule.reason,
      severity: rule.severity
    }));

  const score = Math.max(
    20,
    Math.min(
      95,
      92 - matches.reduce((total, match) => total + severityPenalty[match.severity], 0) + (meal.items.length >= 3 ? 8 : 0)
    )
  );

  return {
    score,
    riskTags: [...new Set(matches.map((item) => item.label))],
    matches,
    explanation: matches.length
      ? matches.map((item) => item.reason)
      : ["No major high-risk rule was triggered for this meal."]
  };
}
