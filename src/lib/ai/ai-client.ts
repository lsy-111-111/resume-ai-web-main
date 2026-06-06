export type AiJsonFailureReason = "missing_api_key" | "api_error" | "invalid_json" | "timeout";

export type AiJsonResult<T> =
  | {
      ok: true;
      data: T;
      model: string;
    }
  | {
      ok: false;
      reason: AiJsonFailureReason;
      model: string;
    };

export type AiTextStreamResult =
  | {
      ok: true;
      stream: ReadableStream<Uint8Array>;
      model: string;
    }
  | {
      ok: false;
      reason: AiJsonFailureReason;
      model: string;
    };

type JsonRecord = Record<string, unknown>;

const defaultApiUrl = "https://api.openai.com/v1/chat/completions";
const deepseekApiUrl = "https://api.deepseek.com/chat/completions";
const defaultTimeoutMs = 12000;

function getTimeoutMs() {
  const timeout = Number(process.env.AI_TIMEOUT_MS);
  return Number.isFinite(timeout) && timeout > 1000 ? timeout : defaultTimeoutMs;
}

export function getConfiguredAiProvider() {
  return process.env.AI_PROVIDER?.trim() || "openai-compatible";
}

export function getConfiguredAiModel(fallback = "mock") {
  return process.env.AI_MODEL?.trim() || fallback;
}

function getApiUrl() {
  const configuredUrl = process.env.AI_API_URL?.trim();
  if (configuredUrl) {
    return configuredUrl;
  }

  const provider = getConfiguredAiProvider().toLowerCase();
  if (provider === "deepseek") {
    return deepseekApiUrl;
  }

  return defaultApiUrl;
}

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function getChoiceContent(payload: JsonRecord): unknown {
  const choices = payload.choices;
  if (Array.isArray(choices)) {
    const firstChoice = asRecord(choices[0]);
    const message = asRecord(firstChoice?.message);
    if (typeof message?.content === "string") {
      return message.content;
    }
  }

  if (typeof payload.output_text === "string") {
    return payload.output_text;
  }

  if (typeof payload.content === "string") {
    return payload.content;
  }

  return payload;
}

function parseAiJson<T>(content: unknown): T | null {
  if (typeof content === "string") {
    try {
      return JSON.parse(content) as T;
    } catch {
      return null;
    }
  }

  if (content && typeof content === "object") {
    return content as T;
  }

  return null;
}

export async function requestAiJson<T>(prompt: string): Promise<AiJsonResult<T>> {
  const provider = getConfiguredAiProvider();
  const apiKey = process.env.AI_API_KEY?.trim();
  const model = getConfiguredAiModel();

  if (provider === "mock" || !apiKey) {
    return { ok: false, reason: "missing_api_key", model: "mock" };
  }

  const controller = new AbortController();
  const timeoutId = windowlessSetTimeout(() => controller.abort(), getTimeoutMs());

  try {
    const response = await fetch(getApiUrl(), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: "You return only valid JSON. Do not invent facts not present in the user input."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.2,
        response_format: {
          type: "json_object"
        }
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      return { ok: false, reason: "api_error", model };
    }

    const payload = asRecord(await response.json());
    if (!payload) {
      return { ok: false, reason: "invalid_json", model };
    }

    const parsedContent = parseAiJson<T>(getChoiceContent(payload));
    if (!parsedContent) {
      return { ok: false, reason: "invalid_json", model };
    }

    return { ok: true, data: parsedContent, model };
  } catch (error) {
    return {
      ok: false,
      reason: error instanceof Error && error.name === "AbortError" ? "timeout" : "api_error",
      model
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function requestAiTextStream(prompt: string, systemPrompt = "You are a careful resume diagnosis assistant."): Promise<AiTextStreamResult> {
  const provider = getConfiguredAiProvider();
  const apiKey = process.env.AI_API_KEY?.trim();
  const model = getConfiguredAiModel();

  if (provider === "mock" || !apiKey) {
    return { ok: false, reason: "missing_api_key", model: provider === "mock" ? "mock" : model };
  }

  const controller = new AbortController();
  const timeoutId = windowlessSetTimeout(() => controller.abort(), getTimeoutMs());

  try {
    const response = await fetch(getApiUrl(), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.2,
        stream: true
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok || !response.body) {
      return { ok: false, reason: "api_error", model };
    }

    return { ok: true, stream: response.body, model };
  } catch (error) {
    clearTimeout(timeoutId);
    return {
      ok: false,
      reason: error instanceof Error && error.name === "AbortError" ? "timeout" : "api_error",
      model
    };
  }
}

function windowlessSetTimeout(callback: () => void, timeout: number) {
  return setTimeout(callback, timeout);
}
