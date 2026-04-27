import { buildAnalysisPrompt } from "@/ai/prompt";
import { AIAnalysisOutput, MealLogRecord, RuleEngineOutput, SymptomFeedbackRecord, UserProfileRecord } from "@/lib/types";

export async function generateOpenAIAnalysis(params: {
  profile: UserProfileRecord | null;
  meal: MealLogRecord;
  symptom?: SymptomFeedbackRecord | null;
  ruleOutput: RuleEngineOutput;
}): Promise<AIAnalysisOutput | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const prompt = buildAnalysisPrompt(params);
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a careful clinical nutrition assistant. Return only valid JSON. Avoid definitive diagnosis."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    return null;
  }

  const parsed = JSON.parse(content) as Omit<AIAnalysisOutput, "confidence">;
  return {
    ...parsed,
    confidence: "model"
  };
}
