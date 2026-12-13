import { useCallback, useEffect, useRef, useState } from "react";
import { sendAssistantMessage } from "../services/assistant/assistantService";

export default function useAssistantChat() {
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const requestRef = useRef(null);

  useEffect(() => () => {
    requestRef.current?.abort();
    requestRef.current = null;
  }, []);

  const sendMessage = useCallback(async (value) => {
    const message = typeof value === "string" ? value.trim() : "";
    if (!message || requestRef.current) return;

    const controller = new AbortController();
    const history = messages.slice(-4).map(({ role, content }) => ({ role, content }));
    requestRef.current = controller;
    setError("");
    setIsSending(true);
    setMessages((current) => [...current, { role: "user", content: message }]);

    try {
      const response = await sendAssistantMessage({ message, history }, controller.signal);
      setMessages((current) => [...current, { role: "assistant", content: response.reply }]);
    } catch (requestError) {
      if (requestError?.name !== "AbortError") {
        setError(requestError instanceof Error ? requestError.message : "The AI assistant request failed.");
      }
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        setIsSending(false);
      }
    }
  }, [messages]);

  return { messages, isSending, error, sendMessage };
}
