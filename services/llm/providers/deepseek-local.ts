type LocalMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type LocalProviderMode = "openai-compatible" | "ollama";

function trimTrailingSlash(value: string) {
  return value.replace(/\/$/, "");
}

function resolveProviderMode() {
  const configured = process.env.LOCAL_LLM_PROVIDER?.trim().toLowerCase();
  if (configured === "ollama") {
    return "ollama" as LocalProviderMode;
  }
  return "openai-compatible" as LocalProviderMode;
}

function buildEndpoint(baseUrl: string, providerMode: LocalProviderMode) {
  const normalized = trimTrailingSlash(baseUrl);

  if (providerMode === "ollama") {
    return normalized.endsWith("/api/chat") ? normalized : `${normalized}/api/chat`;
  }

  if (normalized.endsWith("/chat/completions")) {
    return normalized;
  }

  if (normalized.endsWith("/v1")) {
    return `${normalized}/chat/completions`;
  }

  return `${normalized}/v1/chat/completions`;
}

function buildHeaders(apiKey?: string) {
  return {
    "Content-Type": "application/json",
    ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
  };
}

function extractContent(data: unknown, providerMode: LocalProviderMode) {
  const payload = data as {
    choices?: Array<{ message?: { content?: string } }>;
    message?: { content?: string };
  };

  if (providerMode === "ollama") {
    return payload.message?.content;
  }

  return payload.choices?.[0]?.message?.content;
}

export async function callDeepSeekLocal(input: {
  messages: LocalMessage[];
  temperature?: number;
}) {
  const baseUrl = process.env.LOCAL_LLM_BASE_URL;
  const model = process.env.LOCAL_LLM_MODEL;
  const apiKey = process.env.LOCAL_LLM_API_KEY;
  const providerMode = resolveProviderMode();

  if (!baseUrl || !model) {
    throw new Error("Local LLM is not configured.");
  }

  const response = await fetch(buildEndpoint(baseUrl, providerMode), {
    method: "POST",
    headers: buildHeaders(apiKey),
    body: JSON.stringify({
      model,
      messages: input.messages,
      temperature: input.temperature ?? 0.4,
      stream: false
    })
  });

  if (!response.ok) {
    throw new Error(`Local LLM request failed with ${response.status}.`);
  }

  const data = await response.json();
  const content = extractContent(data, providerMode);
  if (!content) {
    throw new Error("Local LLM returned an empty response.");
  }

  return { content };
}
