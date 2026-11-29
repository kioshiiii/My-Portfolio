import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { PROFILE } from "../data/profile";

export default function ChatButton() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! How can I help you?", sender: "bot", time: "Now" },
  ]);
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
  }, [messages, loading, open]);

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

    const next = [...messages, { id: Date.now(), text: trimmedText, sender: "user", time: "Now" }];
    setMessages(next);
    setMessage("");
    setSuggestionsVisible(false);
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        // Don't send earlier error messages back to the API.
        body: JSON.stringify({ messages: next.filter((m) => !m.error && !m.offline) }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(typeof data.error === "string" ? data.error : `Request failed (${res.status})`);
      }
      if (!data.reply) throw new Error("Empty reply");
      setMessages((c) => [...c, { id: Date.now() + 1, text: data.reply, sender: "bot", time: "Now" }]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "";
      const statusMatch = /\((\d+)\)/.exec(errorMessage);
      const apiMessage = errorMessage.startsWith("Groq ")
        ? errorMessage
        : statusMatch
        ? `The chatbot API returned an error (${statusMatch[1]}). Please try again or check the server configuration.`
        : "The chatbot could not reach the AI API. Please try again or check the server configuration.";
      setMessages((c) => [
        ...c,
        { id: Date.now() + 1, text: apiMessage, sender: "bot", error: true, time: "Now" },
      ]);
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
        <section className="chat-panel" role="dialog" aria-label="Chat">
          <header className="chat-header">
            <img className="chat-avatar" src={PROFILE.photo} alt="" />
            <div className="chat-person">
              <strong>{PROFILE.name}</strong>
              <span><i /> Portfolio Assistant</span>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="chat-messages" aria-live="polite">
            {messages.map((item) => (
              <div
                key={item.id}
                className={`chat-message-row chat-message-row-${item.sender}${item.id === 1 ? " chat-message-row-welcome" : ""}`}
              >
                {item.sender === "bot" && (
                  <img className="chat-message-avatar" src={PROFILE.photo} alt="" />
                )}
                <div className={`chat-message chat-message-${item.sender}`}>
                  <span>{item.text}</span>
                  <time>{item.time}</time>
                </div>
              </div>
            ))}
            {loading && (
              <div className="chat-message-row chat-message-row-bot">
                <img className="chat-message-avatar" src={PROFILE.photo} alt="" />
                <div className="chat-message chat-message-bot chat-typing" aria-label="Assistant is typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {suggestionsVisible && !loading && (
            <div className="chat-suggestions" aria-label="Suggested questions">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Type a message..."
              aria-label="Message"
              disabled={loading}
            />
            <button type="submit" aria-label="Send message" disabled={loading || !message.trim()}>
              <Send size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-float-button"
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
        {!open && <span className="chat-float-status" aria-hidden="true" />}
      </button>
    </>
  );
}