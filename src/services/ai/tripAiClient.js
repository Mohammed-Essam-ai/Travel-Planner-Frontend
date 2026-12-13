import { DEFAULT_CHAT_API_BASE_URL } from "../../constants/api";

const configuredBaseUrl = (
  import.meta.env.VITE_CHAT_API_BASE_URL || DEFAULT_CHAT_API_BASE_URL
).replace(/\/+$/, "");
const API_BASE_URL = import.meta.env.DEV
  ? "/chat-api/api"
  : `${configuredBaseUrl}/api`;

export async function requestTripAi(endpoint, payload, signal) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new Error("Couldn't reach the Trip AI service. Check your connection and try again.");
  }

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status >= 500) {
      throw new Error(`Trip AI service unavailable (${response.status}). Please try again later.`);
    }
    const detail = typeof data?.detail === "string" ? data.detail : data?.message;
    throw new Error(detail || `Trip AI request failed (${response.status}).`);
  }

  return data;
}
