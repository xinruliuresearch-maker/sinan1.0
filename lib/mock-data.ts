import {
  AnalysisReportRecord,
  ChatConversationRecord,
  ChatMessageRecord,
  HealthMetricRecord,
  MealLogRecord,
  SymptomFeedbackRecord,
  UploadedReportRecord,
  UserProfileRecord,
  UserRecord
} from "@/lib/types";

const now = new Date("2026-03-23T09:00:00+08:00").toISOString();

export const demoUsers: UserRecord[] = [
  {
    id: "user-crohn-demo",
    email: "crohn@example.com",
    passwordHash: "$2a$10$D5nztV7yZ0zl2D8h5w9fsuA6VGe7XEt3G5UpiRaY1oCbcnZ6FQcmS",
    name: "Lynn SiNan",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "user-glucose-demo",
    email: "glucose@example.com",
    passwordHash: "$2a$10$D5nztV7yZ0zl2D8h5w9fsuA6VGe7XEt3G5UpiRaY1oCbcnZ6FQcmS",
    name: "Alex Zhou",
    createdAt: now,
    updatedAt: now
  }
];

export const demoProfiles: UserProfileRecord[] = [
  {
    id: "profile-crohn-demo",
    userId: "user-crohn-demo",
    age: 29,
    sex: "Female",
    height: 165,
    weight: 52,
    conditions: ["Crohn's disease", "GI sensitivity"],
    preferences: ["light meals", "steamed foods"],
    allergies: ["shrimp"],
    avoidFoods: ["spicy hotpot", "iced drinks", "whole milk"],
    goal: "GI symptom relief",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "profile-glucose-demo",
    userId: "user-glucose-demo",
    age: 42,
    sex: "Male",
    height: 176,
    weight: 79,
    conditions: ["Glucose dysregulation"],
    preferences: ["high protein", "home cooking"],
    allergies: [],
    avoidFoods: ["sugary drinks"],
    goal: "Glucose control",
    createdAt: now,
    updatedAt: now
  }
];

export const demoHealthMetrics: HealthMetricRecord[] = [
  { id: "metric-1", userId: "user-crohn-demo", metricType: "Inflammation marker", metricValue: 12.4, unit: "mg/L", recordedAt: "2026-03-17T08:00:00+08:00", note: "Mild elevation" },
  { id: "metric-2", userId: "user-crohn-demo", metricType: "Sleep", metricValue: 6.2, unit: "h", recordedAt: "2026-03-21T07:00:00+08:00", note: "Interrupted sleep" },
  { id: "metric-3", userId: "user-crohn-demo", metricType: "Bowel movement", metricValue: 3, unit: "times/day", recordedAt: "2026-03-22T19:00:00+08:00", note: "Loose stool" },
  { id: "metric-4", userId: "user-crohn-demo", metricType: "Stress", metricValue: 6, unit: "/10", recordedAt: "2026-03-22T20:00:00+08:00", note: "Moderate stress" },
  { id: "metric-5", userId: "user-glucose-demo", metricType: "Fasting glucose", metricValue: 6.8, unit: "mmol/L", recordedAt: "2026-03-20T07:30:00+08:00", note: "Above target" },
  { id: "metric-6", userId: "user-glucose-demo", metricType: "Post-meal glucose", metricValue: 9.7, unit: "mmol/L", recordedAt: "2026-03-20T14:00:00+08:00", note: "Lunch spike" },
  { id: "metric-7", userId: "user-glucose-demo", metricType: "Stress", metricValue: 7, unit: "/10", recordedAt: "2026-03-22T20:30:00+08:00", note: "Workload pressure" }
];

export const demoReports: UploadedReportRecord[] = [
  { id: "report-1", userId: "user-crohn-demo", fileName: "crohn-colonoscopy.pdf", fileType: "application/pdf", fileUrl: "/uploads/crohn-colonoscopy.pdf", uploadedAt: "2026-03-19T10:20:00+08:00" },
  { id: "report-2", userId: "user-glucose-demo", fileName: "glucose-lab-report.png", fileType: "image/png", fileUrl: "/uploads/glucose-lab-report.png", uploadedAt: "2026-03-20T09:12:00+08:00" }
];

export const demoMeals: MealLogRecord[] = [
  {
    id: "meal-1",
    userId: "user-crohn-demo",
    mealType: "Lunch",
    eatenAt: "2026-03-19T12:30:00+08:00",
    notes: "Ate outside and felt discomfort afterwards.",
    createdAt: "2026-03-19T12:40:00+08:00",
    items: [
      { id: "item-1", mealLogId: "meal-1", foodName: "Spicy mixed noodles", category: "Carb", amount: 1, unit: "portion", cookingMethod: "mixed", notes: "Very spicy" },
      { id: "item-2", mealLogId: "meal-1", foodName: "Iced milk tea", category: "Drink", amount: 500, unit: "ml", cookingMethod: "cold" }
    ]
  },
  {
    id: "meal-2",
    userId: "user-crohn-demo",
    mealType: "Dinner",
    eatenAt: "2026-03-21T18:20:00+08:00",
    notes: "Returned to a gentle meal pattern.",
    createdAt: "2026-03-21T18:30:00+08:00",
    items: [
      { id: "item-3", mealLogId: "meal-2", foodName: "Pumpkin congee", category: "Carb", amount: 1, unit: "bowl", cookingMethod: "boiled" },
      { id: "item-4", mealLogId: "meal-2", foodName: "Steamed chicken breast", category: "Protein", amount: 120, unit: "g", cookingMethod: "steamed" },
      { id: "item-5", mealLogId: "meal-2", foodName: "Soft cooked carrot", category: "Vegetable", amount: 80, unit: "g", cookingMethod: "stewed" }
    ]
  },
  {
    id: "meal-3",
    userId: "user-glucose-demo",
    mealType: "Breakfast",
    eatenAt: "2026-03-20T08:10:00+08:00",
    notes: "Rushed breakfast before work.",
    createdAt: "2026-03-20T08:15:00+08:00",
    items: [
      { id: "item-6", mealLogId: "meal-3", foodName: "White bread", category: "Carb", amount: 2, unit: "slices", cookingMethod: "toasted" },
      { id: "item-7", mealLogId: "meal-3", foodName: "Fruit juice", category: "Drink", amount: 300, unit: "ml", cookingMethod: "cold pressed" }
    ]
  },
  {
    id: "meal-4",
    userId: "user-glucose-demo",
    mealType: "Lunch",
    eatenAt: "2026-03-22T12:15:00+08:00",
    notes: "Balanced lunch after reviewing suggestions.",
    createdAt: "2026-03-22T12:20:00+08:00",
    items: [
      { id: "item-8", mealLogId: "meal-4", foodName: "Brown rice", category: "Carb", amount: 120, unit: "g", cookingMethod: "steamed" },
      { id: "item-9", mealLogId: "meal-4", foodName: "Sauteed broccoli", category: "Vegetable", amount: 100, unit: "g", cookingMethod: "sauteed" },
      { id: "item-10", mealLogId: "meal-4", foodName: "Seared salmon", category: "Protein", amount: 120, unit: "g", cookingMethod: "pan seared" }
    ]
  }
];

export const demoSymptoms: SymptomFeedbackRecord[] = [
  {
    id: "symptom-1",
    mealLogId: "meal-1",
    bloating: 8,
    abdominalPain: 7,
    nausea: 3,
    diarrhea: 6,
    constipation: 1,
    satiety: 5,
    energyLevel: 4,
    overallScore: 3,
    notes: "Clear bloating within one hour.",
    createdAt: "2026-03-19T14:00:00+08:00"
  },
  {
    id: "symptom-2",
    mealLogId: "meal-2",
    bloating: 2,
    abdominalPain: 1,
    nausea: 0,
    diarrhea: 1,
    constipation: 0,
    satiety: 7,
    energyLevel: 7,
    overallScore: 8,
    notes: "Stable and well tolerated.",
    createdAt: "2026-03-21T20:00:00+08:00"
  },
  {
    id: "symptom-3",
    mealLogId: "meal-3",
    bloating: 2,
    abdominalPain: 0,
    nausea: 0,
    diarrhea: 0,
    constipation: 0,
    satiety: 4,
    energyLevel: 5,
    overallScore: 5,
    notes: "Hungry again too quickly.",
    createdAt: "2026-03-20T10:00:00+08:00"
  },
  {
    id: "symptom-4",
    mealLogId: "meal-4",
    bloating: 1,
    abdominalPain: 0,
    nausea: 0,
    diarrhea: 0,
    constipation: 0,
    satiety: 8,
    energyLevel: 8,
    overallScore: 8,
    notes: "Felt steady after eating.",
    createdAt: "2026-03-22T14:10:00+08:00"
  }
];

export const demoAnalyses: AnalysisReportRecord[] = [
  {
    id: "analysis-1",
    userId: "user-crohn-demo",
    mealLogId: "meal-1",
    score: 34,
    riskTags: ["Possible gut irritation", "Lactose risk", "Cold-trigger risk"],
    explanation: "This meal combines spicy noodles, milk tea, and cold temperature exposure, which is a poor fit for a Crohn's disease user with GI sensitivity. It raises the chance of bloating, cramping, and loose stool while offering limited gentle protein support.",
    alternatives: ["Replace the spicy noodles with soft chicken noodle soup.", "Replace the iced milk tea with warm soy milk or warm water."],
    nextMealSuggestion: "Choose a warm, low-fat, low-irritation meal next. A soft porridge plus steamed protein would reduce the gut load.",
    rawRuleOutput: {
      score: 34,
      riskTags: ["Possible gut irritation", "Lactose risk", "Cold-trigger risk"],
      explanation: ["Spicy foods may worsen abdominal pain and diarrhea.", "High-lactose drinks can worsen bloating in sensitive users.", "Cold drinks may increase GI spasm and discomfort."],
      matches: [
        { code: "crohn-spicy", label: "Possible gut irritation", reason: "Spicy foods may worsen abdominal pain and diarrhea.", severity: "high" },
        { code: "crohn-lactose", label: "Lactose risk", reason: "High-lactose drinks can worsen bloating in sensitive users.", severity: "medium" },
        { code: "gut-cold", label: "Cold-trigger risk", reason: "Cold drinks may increase GI spasm and discomfort.", severity: "medium" }
      ]
    },
    rawAiOutput: { mode: "mock", confidence: "mock" },
    createdAt: "2026-03-19T14:20:00+08:00"
  },
  {
    id: "analysis-2",
    userId: "user-crohn-demo",
    mealLogId: "meal-2",
    score: 88,
    riskTags: ["Meal imbalance"],
    explanation: "The meal is warm, low-irritation, and much better aligned with GI symptom control. The only watchout is that energy intake may be slightly low if the user is losing weight or recovering from a flare.",
    alternatives: ["Add a small serving of mashed potato or rice if energy intake remains low."],
    nextMealSuggestion: "Keep the next meal warm and soft. Egg custard and ripe banana would work well for breakfast.",
    rawRuleOutput: {
      score: 88,
      riskTags: ["Meal imbalance"],
      explanation: ["The meal is overall gentle but still slightly light in total energy density."],
      matches: [{ code: "light-balance", label: "Meal imbalance", reason: "The meal is overall gentle but still slightly light in total energy density.", severity: "low" }]
    },
    rawAiOutput: { mode: "mock", confidence: "mock" },
    createdAt: "2026-03-21T20:20:00+08:00"
  },
  {
    id: "analysis-3",
    userId: "user-glucose-demo",
    mealLogId: "meal-3",
    score: 42,
    riskTags: ["High glycemic load", "Refined carb excess", "Meal imbalance"],
    explanation: "White bread plus fruit juice creates a fast glucose load with limited protein or fiber buffering. The pattern also fits the user's report of getting hungry quickly after breakfast.",
    alternatives: ["Replace white bread with oats or whole-grain toast.", "Replace juice with unsweetened yogurt or water and add boiled eggs."],
    nextMealSuggestion: "Keep the next meal portioned and pair carbs with protein and non-starchy vegetables.",
    rawRuleOutput: {
      score: 42,
      riskTags: ["High glycemic load", "Refined carb excess", "Meal imbalance"],
      explanation: ["Refined carbs can drive a quick glucose spike.", "Sugary drinks increase glycemic load without much satiety."],
      matches: [
        { code: "glucose-refined-carb", label: "Refined carb excess", reason: "Refined carbs can drive a quick glucose spike.", severity: "high" },
        { code: "glucose-sugary-drink", label: "High glycemic load", reason: "Sugary drinks increase glycemic load without much satiety.", severity: "high" },
        { code: "light-balance", label: "Meal imbalance", reason: "The meal lacks enough protein and vegetables.", severity: "low" }
      ]
    },
    rawAiOutput: { mode: "mock", confidence: "mock" },
    createdAt: "2026-03-20T10:20:00+08:00"
  },
  {
    id: "analysis-4",
    userId: "user-glucose-demo",
    mealLogId: "meal-4",
    score: 84,
    riskTags: [],
    explanation: "This lunch is well balanced across carb, protein, and vegetables. The use of brown rice improves the glucose profile and the meal looks sustainable for daily repetition.",
    alternatives: ["Add a small serving of tofu if afternoon hunger remains high."],
    nextMealSuggestion: "Maintain measured carbs at the next meal and avoid late-night sugary snacks.",
    rawRuleOutput: {
      score: 84,
      riskTags: [],
      explanation: ["No major high-risk rule was triggered."],
      matches: []
    },
    rawAiOutput: { mode: "mock", confidence: "mock" },
    createdAt: "2026-03-22T14:30:00+08:00"
  }
];

export const demoChatConversations: ChatConversationRecord[] = [
  {
    id: "chat-conv-1",
    userId: "user-crohn-demo",
    title: "为什么午餐后会腹胀？",
    createdAt: "2026-03-22T21:00:00+08:00",
    updatedAt: "2026-03-22T21:06:00+08:00"
  }
];

export const demoChatMessages: ChatMessageRecord[] = [
  {
    id: "chat-msg-1",
    conversationId: "chat-conv-1",
    role: "user",
    content: "为什么我最近这顿午餐容易引发腹胀？",
    createdAt: "2026-03-22T21:00:00+08:00"
  },
  {
    id: "chat-msg-2",
    conversationId: "chat-conv-1",
    role: "assistant",
    content: "根据你最近的记录，最可能的诱因是同一餐中同时出现了 **辛辣刺激**、**乳糖负担** 和 **冷饮摄入**。这个组合同时符合规则命中结果，也与你的餐后症状反馈相匹配。",
    createdAt: "2026-03-22T21:01:00+08:00"
  }
];
