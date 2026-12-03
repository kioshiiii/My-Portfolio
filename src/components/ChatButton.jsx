import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { PROFILE } from "../data/profile";

export default function ChatButton() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);
  const [chatError, setChatError] = useState("");
  const [messages, setMessages] = useState([]);
  const suggestions = [
    "What projects have you built?",
    "What technologies do you use?",
    "Tell me about your experience",
    "How can I contact you?",
  ];
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open, chatError]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const sendMessage = async (text) => {
    const trimmedText = text.trim();
    if (!trimmedText || loading) return;

    const userMessageId = Date.now();
    const next = [...messages, { id: userMessageId, text: trimmedText, sender: "user", time: "Now" }];
    const markRequestFailed = () => {
      setMessages((current) =>
        current.map((item) => item.id === userMessageId ? { ...item, failed: true } : item)
      );
    };
    setMessages(next);
    setMessage("");
    setChatError("");
    setSuggestionsVisible(false);
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ messages: next.filter((item) => !item.failed) }),
      });
      const data = await res.json();
      if (!res.ok) {
        markRequestFailed();
        setChatError(typeof data.error === "string" ? data.error : `Request failed (${res.status})`);
        return;
      }
      if (typeof data.reply !== "string" || !data.reply.trim()) {
        markRequestFailed();
        setChatError("The chatbot API returned an empty reply.");
        return;
      }
      setMessages((c) => [...c, { id: Date.now() + 1, text: data.reply.trim(), sender: "bot", time: "Now" }]);
    } catch {
      markRequestFailed();
      setChatError("The chatbot could not reach the AI API. Please try again or check the server configuration.");
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(message);
  };

  const handleSuggestion = (suggestion) => {
    sendMessage(suggestion);
  };

  return (
    <>
      {open && (
        <section className="fixed bottom-[92px] right-6 z-[29] grid h-[min(520px,calc(100vh_-_110px))] w-[min(360px,calc(100vw_-_32px))] grid-rows-[auto_1fr_auto_auto] overflow-hidden rounded-[20px] border border-line bg-surface text-ink shadow-[0_20px_60px_rgba(15,23,42,.22)] animate-chat-open max-[600px]:bottom-20 max-[600px]:right-4" role="dialog" aria-label="Chat">
          <header className="flex h-[68px] items-center gap-[11px] border-b border-line bg-surface px-[14px] py-3">
            <img className="block h-10 w-10 shrink-0 rounded-full border-2 border-surface object-cover shadow-[0_0_0_1px_var(--line)]" src={PROFILE.photo} alt="" />
            <div className="flex min-w-0 flex-1 flex-col">
              <strong>{PROFILE.name}</strong>
              <span className="mt-[3px] flex items-center gap-[5px] text-xs text-muted"><i className="h-[7px] w-[7px] rounded-full bg-green-500" /> Portfolio Assistant</span>
            </div>
            <button
              type="button"
              className="grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full border-0 bg-transparent text-muted transition-[background-color,transform] duration-200 hover:bg-bg hover:text-ink active:scale-[.92]"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="flex flex-col gap-3 overflow-y-auto overscroll-contain bg-bg p-4 [scrollbar-color:var(--line)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-line" aria-live="polite">
            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex max-w-[88%] items-end gap-[7px] ${item.sender === "user" ? "self-end" : "self-start"}`}
              >
                {item.sender === "bot" && (
                  <img className="mb-px h-7 w-7 shrink-0 rounded-full border border-line object-cover" src={PROFILE.photo} alt="" />
                )}
                <div className={`flex max-w-full flex-col gap-1 [overflow-wrap:anywhere] rounded-[15px] px-[11px] pb-[7px] pt-[9px] text-[13px] leading-[1.45] ${item.sender === "user" ? "rounded-br bg-blue text-white shadow-[0_5px_14px_rgba(37,99,235,.14)]" : "rounded-bl border border-line bg-surface shadow-[0_4px_12px_rgba(15,23,42,.04)]"}`}>
                  <span>{item.text}</span>
                  <time className={`self-end text-[9px] leading-none opacity-[.78] ${item.sender === "user" ? "text-white/70" : "text-muted"}`}>{item.time}</time>
                </div>
              </div>
            ))}
            {chatError && (
              <p className="self-center rounded-lg border border-line bg-surface px-3 py-2 text-center text-xs text-muted" role="alert">
                {chatError}
              </p>
            )}
            {loading && (
              <div className="flex max-w-[88%] items-end gap-[7px] self-start">
                <img className="mb-px h-7 w-7 shrink-0 rounded-full border border-line object-cover" src={PROFILE.photo} alt="" />
                <div className="flex min-h-8 w-[52px] flex-row items-center justify-center gap-1 rounded-bl border border-line bg-surface px-[11px] pb-[7px] pt-[9px]" aria-label="Assistant is typing">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted animate-chat-bounce" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted [animation-delay:.15s] animate-chat-bounce" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted [animation-delay:.3s] animate-chat-bounce" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {suggestionsVisible && !loading && (
            <div className="grid grid-cols-2 gap-1.5 bg-transparent px-3 py-1.5" aria-label="Suggested questions">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestion(suggestion)}
                  className="min-h-[30px] w-full cursor-pointer [overflow-wrap:anywhere] rounded-full border border-[rgba(37,99,235,.22)] bg-surface px-2 py-[5px] text-center text-[10.5px] leading-[1.15] text-blue transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-blue hover:bg-[rgba(37,99,235,.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-2"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form className="flex gap-2 border-t border-line bg-surface px-3 pb-3 pt-2" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={1000}
              placeholder="Type a message..."
              aria-label="Message"
              disabled={loading}
              className="h-10 min-w-0 flex-1 rounded-full border border-line bg-bg px-[14px] text-ink outline-none focus:border-blue disabled:cursor-wait disabled:opacity-75"
            />
            <button className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-blue text-white hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-55" type="submit" aria-label="Send message" disabled={loading || !message.trim()}>
              <Send size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="fixed bottom-6 right-6 z-30 grid h-14 w-14 cursor-pointer place-items-center rounded-full border-0 bg-blue text-white shadow-[0_12px_30px_rgba(37,99,235,.32)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-[3px] hover:shadow-[0_16px_36px_rgba(37,99,235,.38)] active:translate-y-[-1px] active:scale-[.96] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-surface focus-visible:outline-offset-[3px] max-[600px]:bottom-4 max-[600px]:right-4 max-[600px]:h-[52px] max-[600px]:w-[52px]"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        title={open ? "Close chat" : "Chat"}
      >
        {open ? (
          <X size={24} strokeWidth={2} aria-hidden="true" />
        ) : (
          <MessageCircle size={24} strokeWidth={2} aria-hidden="true" />
        )}
        {!open && <span className="absolute right-[3px] top-[3px] h-3 w-3 rounded-full border-2 border-surface bg-green-500" aria-hidden="true" />}
      </button>
    </>
  );
}