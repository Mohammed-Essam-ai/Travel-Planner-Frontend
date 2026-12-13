import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Chip from "../../components/common/Chip";
import { Notice } from "../../components/common/Feedback";
import useAssistantChat from "../../hooks/useAssistantChat";

const TEXT = {
  en: {
    dir: "ltr",
    title: "TripMate AI",
    sub: "English & Egyptian Arabic",
    status: "Ready to help",
    thinking: "Thinking…",
    empty: "Start a conversation",
    emptyText: "Tell me where you'd like to go, how long you'll travel, or what kind of trip you want.",
    notice: "Ask in English or Egyptian Arabic for destination ideas and day-by-day trip plans.",
    placeholder: "Ask TripMate anything…",
    shortcuts: "Planner shortcuts",
    you: "You",
    assistant: "TripMate AI",
    send: "Send message",
    voice: "Voice input",
  },
  ar: {
    dir: "rtl",
    title: "TripMate AI",
    sub: "الإنجليزية والعربية المصرية",
    status: "جاهز للمساعدة",
    thinking: "جاري التفكير…",
    empty: "ابدأ محادثة",
    emptyText: "قل لي أين تريد السفر، ومدة الرحلة، أو نوع الرحلة التي تفضلها.",
    notice: "اسأل بالإنجليزية أو العربية المصرية عن الوجهات وخطط الرحلات اليومية.",
    placeholder: "اسأل أي حاجة…",
    shortcuts: "اختصارات التخطيط",
    you: "أنت",
    assistant: "TripMate AI",
    send: "إرسال الرسالة",
    voice: "إدخال صوتي",
  },
};

const SHORTCUTS = [
  { en: "Family beach trip", ar: "رحلة عائلية على الشاطئ", preset: { tripType: "Family", interests: ["beaches"] } },
  { en: "Romantic trip", ar: "رحلة رومانسية", preset: { tripType: "Couple" } },
  { en: "Budget-friendly trip", ar: "رحلة بميزانية قليلة", preset: { budget: "low" } },
];

export default function AssistantPage() {
  const navigate = useNavigate();
  const [lang, setLang] = useState("en");
  const [draft, setDraft] = useState("");
  const { messages, isSending, error, sendMessage } = useAssistantChat();
  const conversationEndRef = useRef(null);
  const t = TEXT[lang];

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  function handleSubmit(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || isSending) return;
    setDraft("");
    void sendMessage(message);
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-5xl flex-col gap-4 px-4 py-6 sm:px-8 lg:min-h-screen lg:py-8" dir={t.dir} lang={lang}>
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-nile to-indigo text-white shadow-soft"><Icon name="sparkles" className="h-6 w-6" /></span>
          <div>
            <h1 className="font-display text-xl font-extrabold leading-tight">{t.title}</h1>
            <p className="flex flex-wrap items-center gap-x-2 text-[13px] text-muted">
              <span className="font-bold text-sand-ink">● {isSending ? t.thinking : t.status}</span><span>· {t.sub}</span>
            </p>
          </div>
        </div>
        <div role="group" aria-label="Language" className="grid grid-cols-2 rounded-full border border-line bg-white p-1 text-sm font-bold" dir="ltr">
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={`min-h-[36px] rounded-full px-4 ${lang === "en" ? "bg-indigo text-white" : "text-muted"}`}>EN</button>
          <button type="button" aria-pressed={lang === "ar"} onClick={() => setLang("ar")} className={`min-h-[36px] rounded-full px-4 font-arabic ${lang === "ar" ? "bg-indigo text-white" : "text-muted"}`}>عربي</button>
        </div>
      </header>

      <Notice tone="info" icon="sparkles"><span className={lang === "ar" ? "font-arabic" : ""}>{t.notice}</span></Notice>

      <section className="card flex min-h-[360px] flex-1 flex-col rounded-[28px] p-4 sm:p-6" aria-label="Conversation">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-2 py-10 text-center">
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-chip text-indigo"><Icon name="sparkles" className="h-8 w-8" /></span>
            <h2 className={`text-xl font-bold ${lang === "ar" ? "font-arabic" : ""}`}>{t.empty}</h2>
            <p className={`mt-2 max-w-md text-sm leading-relaxed text-muted ${lang === "ar" ? "font-arabic" : ""}`}>{t.emptyText}</p>
          </div>
        ) : (
          <div className="max-h-[55vh] min-h-[300px] flex-1 space-y-4 overflow-y-auto p-1" role="log" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] rounded-2xl px-4 py-3 ${message.role === "user" ? "bg-indigo text-white" : "bg-chip text-ink"}`}>
                  <p className="mb-1 text-[11px] font-bold opacity-75">{message.role === "user" ? t.you : t.assistant}</p>
                  <p dir="auto" className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
                </div>
              </div>
            ))}
            {isSending && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-chip px-4 py-3 text-sm text-muted" role="status">
                  <Icon name="sparkles" className="h-4 w-4 animate-pulse" />{t.thinking}
                </div>
              </div>
            )}
            <div ref={conversationEndRef} />
          </div>
        )}
      </section>

      {error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</div>}

      <div>
        <p className={`mb-2 text-xs font-bold uppercase tracking-wide text-muted ${lang === "ar" ? "font-arabic normal-case" : ""}`}>{t.shortcuts}</p>
        <div className="flex flex-wrap gap-2">{SHORTCUTS.map((shortcut) => <Chip key={shortcut.en} tone="outline" icon="sparkles" onClick={() => navigate("/plan", { state: shortcut.preset })} className={lang === "ar" ? "font-arabic" : ""}>{shortcut[lang]}</Chip>)}</div>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 rounded-full border border-line bg-white p-1.5" aria-busy={isSending}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          disabled={isSending}
          aria-label="Message"
          placeholder={t.placeholder}
          className="min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none placeholder:text-[#8793bd]"
        />
        <button type="button" disabled aria-label={t.voice} className="flex h-10 w-10 items-center justify-center rounded-full text-muted"><Icon name="mic" className="h-5 w-5" /></button>
        <button type="submit" disabled={!draft.trim() || isSending} aria-label={t.send} className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo text-white disabled:cursor-not-allowed disabled:opacity-50"><Icon name="send" className="h-5 w-5" /></button>
      </form>
    </div>
  );
}
