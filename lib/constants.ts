export const APP_NAME = "食以司南";
export const APP_TAGLINE = "闭环饮食决策平台 · 可解释营养智能";
export const SESSION_COOKIE = "food-compass-session";
export const DEFAULT_DEMO_USER_ID = "user-crohn-demo";

export const riskLabelTone: Record<string, "danger" | "secondary" | "accent"> = {
  "High glycemic load": "danger",
  "Possible gut irritation": "danger",
  "High fat load": "secondary",
  "Fiber intolerance risk": "secondary",
  "Lactose risk": "secondary",
  "Cold-trigger risk": "accent",
  "Refined carb excess": "danger",
  "Meal imbalance": "accent",
  "Inflammation watch": "danger"
};

export const QUICK_CHAT_PROMPTS = [
  "分析我最近的饮食风险，并说明主要模式。",
  "给我一个更适合控糖的早餐建议。",
  "为什么我最近餐后总会腹胀？",
  "结合最近记录，帮我设计下一餐。",
  "总结最近 7 天最需要注意的 3 个问题。"
];
