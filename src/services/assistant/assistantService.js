import { requestTripAi } from "../ai/tripAiClient";

export async function sendAssistantMessage(payload, signal) {
  const data = await requestTripAi("/chat", payload, signal);
  if (typeof data?.reply !== "string" || !data.reply.trim()) {
    throw new Error("The AI assistant returned an invalid response.");
  }
  return data;
}
