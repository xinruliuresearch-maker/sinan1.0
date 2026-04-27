import { MealLogRecord, RuleMatch, UserProfileRecord } from "@/lib/types";

type RuleDefinition = {
  code: string;
  label: string;
  severity: RuleMatch["severity"];
  test: (profile: UserProfileRecord | null, meal: MealLogRecord) => boolean;
  reason: string;
};

const mealText = (meal: MealLogRecord) =>
  [meal.notes ?? "", ...meal.items.map((item) => `${item.foodName} ${item.category} ${item.cookingMethod ?? ""}`)]
    .join(" ")
    .toLowerCase();

const includesAny = (value: string, keys: string[]) => keys.some((key) => value.includes(key));

export const ruleCatalog: RuleDefinition[] = [
  {
    code: "crohn-spicy",
    label: "Possible gut irritation",
    severity: "high",
    test: (profile, meal) =>
      Boolean(profile?.conditions.some((item) => item.toLowerCase().includes("crohn") || item.toLowerCase().includes("gi"))) &&
      includesAny(mealText(meal), ["spicy", "chili", "hotpot", "pepper"]),
    reason: "Spicy foods may worsen abdominal pain, bloating, or diarrhea in GI-sensitive or Crohn's disease users."
  },
  {
    code: "crohn-fried-fat",
    label: "High fat load",
    severity: "medium",
    test: (profile, meal) =>
      Boolean(profile?.conditions.some((item) => item.toLowerCase().includes("crohn") || item.toLowerCase().includes("gi"))) &&
      includesAny(mealText(meal), ["fried", "crispy", "cream", "fatty"]),
    reason: "High-fat foods can increase digestive workload when the gut is already vulnerable."
  },
  {
    code: "crohn-lactose",
    label: "Lactose risk",
    severity: "medium",
    test: (profile, meal) =>
      Boolean(profile?.conditions.some((item) => item.toLowerCase().includes("crohn") || item.toLowerCase().includes("gi"))) &&
      includesAny(mealText(meal), ["milk tea", "milk", "latte", "cheese", "ice cream"]),
    reason: "High-lactose foods and drinks may worsen bloating or loose stool in sensitive users."
  },
  {
    code: "crohn-fiber",
    label: "Fiber intolerance risk",
    severity: "medium",
    test: (profile, meal) =>
      Boolean(profile?.conditions.some((item) => item.toLowerCase().includes("crohn"))) &&
      includesAny(mealText(meal), ["raw", "bran", "celery", "rough whole grain"]),
    reason: "In active gut inflammation, coarse fiber may add mechanical irritation."
  },
  {
    code: "glucose-refined-carb",
    label: "Refined carb excess",
    severity: "high",
    test: (profile, meal) =>
      Boolean(profile?.goal?.toLowerCase().includes("glucose") || profile?.conditions.some((item) => item.toLowerCase().includes("glucose") || item.toLowerCase().includes("diabetes"))) &&
      includesAny(mealText(meal), ["white bread", "cake", "pastry", "juice", "sweet bun"]),
    reason: "Refined carbs may drive a rapid post-meal glucose rise."
  },
  {
    code: "glucose-sugary-drink",
    label: "High glycemic load",
    severity: "high",
    test: (profile, meal) =>
      Boolean(profile?.goal?.toLowerCase().includes("glucose") || profile?.conditions.some((item) => item.toLowerCase().includes("glucose") || item.toLowerCase().includes("diabetes"))) &&
      includesAny(mealText(meal), ["juice", "milk tea", "soda", "sweetened"]),
    reason: "Sugary drinks increase glycemic load quickly and provide little satiety."
  },
  {
    code: "gut-cold",
    label: "Cold-trigger risk",
    severity: "medium",
    test: (profile, meal) =>
      Boolean(profile?.conditions.some((item) => item.toLowerCase().includes("gi") || item.toLowerCase().includes("crohn"))) &&
      includesAny(mealText(meal), ["iced", "cold", "chilled"]),
    reason: "Cold foods or drinks may trigger GI discomfort or spasms in some users."
  },
  {
    code: "light-balance",
    label: "Meal imbalance",
    severity: "low",
    test: (_profile, meal) => meal.items.length < 3,
    reason: "The meal structure looks incomplete and may need better balance across carb, protein, and vegetables."
  }
];
