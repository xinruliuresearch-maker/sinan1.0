export type GoalType = "Glucose control" | "GI symptom relief" | "Weight gain" | "Fat loss" | "Daily health";
export type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack";
export type ChatRole = "user" | "assistant" | "system";

export type UserRecord = {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type UserProfileRecord = {
  id: string;
  userId: string;
  age: number | null;
  sex: string | null;
  height: number | null;
  weight: number | null;
  conditions: string[];
  preferences: string[];
  allergies: string[];
  avoidFoods: string[];
  goal: GoalType | string | null;
  createdAt: string;
  updatedAt: string;
};

export type HealthMetricRecord = {
  id: string;
  userId: string;
  metricType: string;
  metricValue: number;
  unit?: string;
  recordedAt: string;
  note?: string;
};

export type UploadedReportRecord = {
  id: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileUrl: string;
  uploadedAt: string;
};

export type MealItemRecord = {
  id: string;
  mealLogId: string;
  foodName: string;
  category: string;
  amount: number;
  unit: string;
  cookingMethod?: string;
  notes?: string;
};

export type MealLogRecord = {
  id: string;
  userId: string;
  mealType: MealType | string;
  eatenAt: string;
  notes?: string;
  createdAt: string;
  items: MealItemRecord[];
};

export type SymptomFeedbackRecord = {
  id: string;
  mealLogId: string;
  bloating: number;
  abdominalPain: number;
  nausea: number;
  diarrhea: number;
  constipation: number;
  satiety: number;
  energyLevel: number;
  overallScore: number;
  notes?: string;
  createdAt: string;
};

export type RuleMatch = {
  code: string;
  label: string;
  reason: string;
  severity: "low" | "medium" | "high";
};

export type RuleEngineOutput = {
  score: number;
  riskTags: string[];
  matches: RuleMatch[];
  explanation: string[];
};

export type AIAnalysisOutput = {
  score: number;
  riskTags: string[];
  explanation: string;
  alternatives: string[];
  nextMealSuggestion: string;
  confidence: "mock" | "model";
};

export type AnalysisReportRecord = {
  id: string;
  userId: string;
  mealLogId: string | null;
  score: number;
  riskTags: string[];
  explanation: string;
  alternatives: string[];
  nextMealSuggestion: string;
  rawRuleOutput: RuleEngineOutput | unknown;
  rawAiOutput: AIAnalysisOutput | unknown;
  createdAt: string;
};

export type MealLogViewRecord = MealLogRecord & {
  symptom?: SymptomFeedbackRecord | null;
  analysis?: Pick<AnalysisReportRecord, "id" | "score" | "riskTags" | "createdAt"> | null;
};

export type AnalysisReportViewRecord = AnalysisReportRecord & {
  meal?: MealLogViewRecord | null;
  symptom?: SymptomFeedbackRecord | null;
  ruleMatches: RuleMatch[];
};

export type ChatConversationRecord = {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type ChatMessageRecord = {
  id: string;
  conversationId: string;
  role: ChatRole;
  content: string;
  createdAt: string;
};

export type DemoStore = {
  users: UserRecord[];
  profiles: UserProfileRecord[];
  healthMetrics: HealthMetricRecord[];
  reports: UploadedReportRecord[];
  meals: MealLogRecord[];
  symptoms: SymptomFeedbackRecord[];
  analyses: AnalysisReportRecord[];
  chatConversations: ChatConversationRecord[];
  chatMessages: ChatMessageRecord[];
};

export type DashboardSummary = {
  stats: {
    averageScore: number;
    symptomBurden: number;
    mealsLogged: number;
    latestGlucose?: number;
    activeRiskCount: number;
    reportsUploaded: number;
  };
  todaySummary: {
    mealCount: number;
    latestMeal?: MealLogViewRecord | null;
    latestSymptoms?: SymptomFeedbackRecord | null;
    latestMetric?: HealthMetricRecord | null;
    latestAnalysis?: AnalysisReportViewRecord | null;
  };
  scoreTrend: { date: string; score: number }[];
  symptomTrend: { date: string; symptomScore: number }[];
  categoryFrequency: { category: string; count: number }[];
  riskDistribution: { label: string; value: number }[];
  metricTrend: { date: string; value: number; type: string }[];
  recentMeals: MealLogViewRecord[];
  recentAnalyses: AnalysisReportViewRecord[];
  quickInsights: string[];
};

export type NutritionChatContext = {
  user: {
    name: string;
    goal: string | null;
    conditions: string[];
    allergies: string[];
    avoidFoods: string[];
  };
  recentMetrics: HealthMetricRecord[];
  recentMeals: MealLogViewRecord[];
  recentSymptoms: SymptomFeedbackRecord[];
  recentAnalyses: AnalysisReportViewRecord[];
  summaryText: string;
};

export type ChatReplyPayload = {
  reply: string;
  usedMock: boolean;
  provider: string;
  conversation: ChatConversationRecord;
  messages: ChatMessageRecord[];
  contextSummary: NutritionChatContext;
};
