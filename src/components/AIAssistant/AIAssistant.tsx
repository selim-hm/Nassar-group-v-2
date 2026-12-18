"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  ChevronDown,
  Trash2,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";

type NavAction = {
  label: string;
  href: string;
  type: "push" | "scroll";
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  actions?: NavAction[];
};

type QuickAction = {
  label: string;
  action: () => void;
};

const NAV_SECTIONS = [
  { id: "home", label: { ar: "الرئيسية", en: "Home" } },
  { id: "about", label: { ar: "من نحن", en: "About" } },
  { id: "courses", label: { ar: "الدورات", en: "Courses" } },
  { id: "faculty", label: { ar: "الاعتمادات", en: "Accreditations" } },
  { id: "contact", label: { ar: "تواصل", en: "Contact" } },
];

export function AIAssistant({ locale }: { locale?: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showQuickActions, setShowQuickActions] = useState(true);

  const { locale: savedLocale } = usePrefs();

  const pathname = usePathname() ?? "/";
  const router = useRouter();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLocale: Locale = locale ?? savedLocale;
  const isArabic = activeLocale === "ar";

  const scrollToBottom = () => {
    const el = messagesEndRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false);
    }
  };

  const handleAction = (action: NavAction) => {
    if (action.href.endsWith(".pdf")) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (action.type === "scroll") {
      const id = action.href.replace("/#", "");
      if (pathname === "/") {
        scrollToSection(id);
      } else {
        router.push(`/#${id}`);
        setIsOpen(false);
      }
      return;
    }
    router.push(action.href);
    setIsOpen(false);
  };

  const handleQuickAction = (sectionId: string) => {
    const section = NAV_SECTIONS.find((s) => s.id === sectionId);
    if (section) {
      const userMsg = section.label[isArabic ? "ar" : "en"];
      addMessage("user", userMsg);
      scrollToSection(sectionId);
    }
  };

  const addMessage = (
    role: "user" | "assistant",
    content: string,
    actions?: NavAction[]
  ) => {
    const newMessage: Message = {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date(),
      actions,
    };
    setMessages((prev) => [...prev, newMessage]);
    setShowQuickActions(false);
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
    setShowQuickActions(true);
    setInput("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setInput("");
    setError(null);
    addMessage("user", userMessage);
    setIsLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          locale: activeLocale,
          pathname,
          history: historyPayload,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      addMessage(
        "assistant",
        data.content || "",
        Array.isArray(data.actions) ? data.actions : []
      );
    } catch {
      const errorMsg = isArabic
        ? "عذراً، حدث خطأ. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة."
        : "Sorry, an error occurred. Please try again or contact us directly.";
      setError(errorMsg);
      addMessage("assistant", errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const welcomeMessage = isArabic
    ? "مرحباً! كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن الدورات، المنهجية، أو التنقل في الموقع."
    : "Hello! How can I help you today? You can ask me about courses, methodology, or site navigation.";

  // Show only last 6 messages + welcome
  const displayMessages = messages.slice(-6);

  const quickActions: QuickAction[] = NAV_SECTIONS.map((section) => ({
    label: section.label[isArabic ? "ar" : "en"],
    action: () => handleQuickAction(section.id),
  }));

  return (
    <>
      <style jsx>{`
        .assistant-container {
          position: fixed;
          bottom: 32px;
          z-index: 1000;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .assistant-container.rtl {
          left: 24px;
        }
        .assistant-container.ltr {
          right: 24px;
        }

        .toggle-btn {
          position: relative;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary), color-mix(in srgb, var(--color-primary) 70%, #000));
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 30px color-mix(in srgb, var(--color-primary) 45%, transparent), 0 4px 10px rgba(0, 0, 0, 0.12);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;
        }
        .toggle-btn:hover {
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 16px 38px color-mix(in srgb, var(--color-primary) 55%, transparent), 0 6px 14px rgba(0, 0, 0, 0.16);
        }
        .toggle-btn:active {
          transform: scale(0.96);
        }
        .toggle-btn:focus-visible {
          outline: 2px solid var(--color-primary);
          outline-offset: 3px;
        }
        .toggle-btn svg {
          width: 25px;
          height: 25px;
        }
        @keyframes onlinePulse {
          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.6); }
          70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }

        .chat-window {
          position: absolute;
          bottom: 72px;
          width: 360px;
          max-height: 420px;
          background: var(--color-surface);
          border: 1px solid var(--color-primary)/15;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          opacity: 0;
          visibility: hidden;
          transform: translateY(20px) scale(0.95);
          transition: opacity 0.2s ease, visibility 0.2s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .assistant-container.rtl .chat-window {
          left: 0;
          transform-origin: bottom left;
        }
        .assistant-container.ltr .chat-window {
          right: 0;
          transform-origin: bottom right;
        }
        .chat-window.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
          animation: chatOpen 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .chat-window.open .chat-header {
          animation: fadeSlideDown 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.12s both;
        }
        .chat-window.open .messages {
          animation: fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;
        }
        .chat-window.open .input-area {
          animation: fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.26s both;
        }
        @keyframes chatOpen {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.35);
          }
          50% {
            opacity: 1;
            transform: translateY(-4px) scale(1.06);
          }
          72% {
            transform: translateY(1px) scale(0.97);
          }
          88% {
            transform: translateY(0) scale(1.01);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          border-bottom: 1px solid var(--color-primary)/10;
          background: var(--color-primary)/5;
        }
        .chat-header h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: var(--color-text-primary);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .close-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: none;
          background: transparent;
          color: var(--color-text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, color 0.2s;
        }
        .close-btn:hover {
          background: var(--color-primary)/10;
          color: var(--color-primary);
        }
        .close-btn svg {
          width: 16px;
          height: 16px;
        }

        .messages {
          flex: 1;
          overflow-y: auto;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .messages::-webkit-scrollbar {
          width: 5px;
        }
        .messages::-webkit-scrollbar-track {
          background: transparent;
        }
        .messages::-webkit-scrollbar-thumb {
          background: var(--color-primary)/30;
          border-radius: 3px;
        }

        .message {
          display: flex;
          gap: 6px;
          max-width: 85%;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .assistant-container.rtl .message.user {
          align-self: flex-start;
          flex-direction: row-reverse;
        }
        .assistant-container.ltr .message.user {
          align-self: flex-end;
        }
        .assistant-container.rtl .message.assistant {
          align-self: flex-end;
          flex-direction: row-reverse;
        }
        .assistant-container.ltr .message.assistant {
          align-self: flex-start;
        }

        .message-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .message.user .message-avatar {
          background: var(--color-primary);
          color: white;
        }
        .message.assistant .message-avatar {
          background: var(--color-primary)/10;
          color: var(--color-primary);
        }
        .message-avatar svg {
          width: 14px;
          height: 14px;
        }

        .message-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }
        .message-content {
          padding: 8px 12px;
          border-radius: 14px;
          font-size: 12px;
          line-height: 1.4;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .message.user .message-content {
          background: var(--color-primary);
          color: white;
          border-bottom-right-radius: 4px;
        }
        .assistant-container.rtl .message.user .message-content {
          border-bottom-right-radius: 4px;
          border-bottom-left-radius: 14px;
        }
        .assistant-container.ltr .message.user .message-content {
          border-bottom-left-radius: 4px;
          border-bottom-right-radius: 14px;
        }
        .message.assistant .message-content {
          background: var(--color-background);
          color: var(--color-text-primary);
          border: 1px solid var(--color-primary)/10;
          border-bottom-left-radius: 4px;
        }
        .assistant-container.rtl .message.assistant .message-content {
          border-bottom-left-radius: 4px;
          border-bottom-right-radius: 14px;
        }
        .assistant-container.ltr .message.assistant .message-content {
          border-bottom-right-radius: 4px;
          border-bottom-left-radius: 14px;
        }

        .msg-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .assistant-container.rtl .msg-actions {
          justify-content: flex-end;
        }
        .assistant-container.ltr .msg-actions {
          justify-content: flex-start;
        }
        .nav-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          border-radius: 16px;
          border: 1px solid var(--color-primary);
          background: var(--color-primary);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
        }
        .nav-action-btn:hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }
        .nav-action-btn svg {
          width: 12px;
          height: 12px;
        }

        .quick-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 10px 12px;
          border-top: 1px solid var(--color-primary)/10;
        }
        .quick-action-btn {
          padding: 5px 10px;
          border-radius: 16px;
          border: 1px solid var(--color-primary)/20;
          background: var(--color-background);
          color: var(--color-text-secondary);
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        .quick-action-btn:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
          background: var(--color-primary)/5;
        }

        .input-area {
          padding: 12px;
          border-top: 1px solid var(--color-primary)/10;
          background: var(--color-surface);
        }
        .input-wrapper {
          display: flex;
          gap: 8px;
          align-items: flex-end;
        }
        .input-field {
          flex: 1;
          min-height: 40px;
          max-height: 100px;
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid var(--color-primary)/20;
          background: var(--color-background);
          color: var(--color-text-primary);
          font-size: 12px;
          line-height: 1.4;
          resize: none;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px var(--color-primary)/15;
        }
        .input-field::placeholder {
          color: var(--color-text-secondary);
        }
        .send-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--color-primary);
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, transform 0.2s;
          flex-shrink: 0;
        }
        .send-btn:hover:not(:disabled) {
          background: var(--color-primary)/90;
        }
        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .send-btn svg {
          width: 18px;
          height: 18px;
        }
        .send-btn.loading svg {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .error-toast {
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          margin-bottom: 8px;
          padding: 8px 12px;
          border-radius: 8px;
          background: #fee2e2;
          color: #991b1b;
          font-size: 12px;
          white-space: nowrap;
          animation: slideUp 0.2s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        .loading-dots span {
          animation: blink 1.4s infinite both;
        }
        .loading-dots span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .loading-dots span:nth-child(3) {
          animation-delay: 0.4s;
        }
        @keyframes blink {
          0%, 80%, 100% { opacity: 0.2; }
          40% { opacity: 1; }
        }
      `}</style>

      <div
        ref={containerRef}
        className={`assistant-container ${isArabic ? "rtl" : "ltr"}`}
        dir={isArabic ? "rtl" : "ltr"}
      >
        <button
          className="toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open Nassar Assistant"
          aria-expanded={isOpen}
        >
          <MessageSquare />
        </button>

        {isOpen && (
          <div className={`chat-window open`} role="dialog" aria-label="Nassar Assistant">
            {error && (
              <div className="error-toast" role="alert">{error}</div>
            )}

            <div className="chat-header">
              <h3>Nassar Assistant</h3>
              <div className="header-actions">
                <button
                  className="close-btn"
                  onClick={clearChat}
                  aria-label={isArabic ? "مسح المحادثة" : "Clear chat"}
                  title={isArabic ? "مسح المحادثة" : "Clear chat"}
                >
                  <Trash2 />
                </button>
                <button
                  className="close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label={isArabic ? "إغلاق" : "Close"}
                >
                  <X />
                </button>
              </div>
            </div>

            <div className="messages" ref={messagesEndRef}>
              {messages.length === 0 && (
                <div
                  className="message assistant"
                  style={{ maxWidth: "100%", alignSelf: isArabic ? "flex-end" : "flex-start" }}
                >
                  <div className="message-avatar">
                    <MessageSquare size={14} />
                  </div>
                  <div className="message-body">
                    <div className="message-content">{welcomeMessage}</div>
                  </div>
                </div>
              )}
              {displayMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.role}`}
                >
                  <div className="message-avatar">
                    {msg.role === "user" ? (
                      <ChevronDown size={14} />
                    ) : (
                      <MessageSquare size={14} />
                    )}
                  </div>
                  <div className="message-body">
                    {msg.content && (
                      <div className="message-content">{msg.content}</div>
                    )}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="msg-actions">
                        {msg.actions.map((action, idx) => (
                          <button
                            key={idx}
                            className="nav-action-btn"
                            onClick={() => handleAction(action)}
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="message assistant">
                  <div className="message-avatar">
                    <Loader2 size={14} className="loading" />
                  </div>
                  <div className="message-body">
                    <div className="message-content">
                      <span className="loading-dots">
                        <span>.</span><span>.</span><span>.</span>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {showQuickActions && messages.length > 0 && (
              <div className="quick-actions" role="group" aria-label={isArabic ? "إجراءات سريعة" : "Quick actions"}>
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    className="quick-action-btn"
                    onClick={action.action}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}

            <form className="input-area" onSubmit={handleSubmit}>
              <div className="input-wrapper">
                <textarea
                  ref={inputRef}
                  className="input-field"
                  placeholder={isArabic ? "اكتب سؤالك هنا..." : "Type your question..."}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  rows={1}
                  aria-label={isArabic ? "رسالتك" : "Your message"}
                />
                <button
                  type="submit"
                  className={`send-btn ${isLoading ? "loading" : ""}`}
                  disabled={!input.trim() || isLoading}
                  aria-label={isArabic ? "إرسال" : "Send"}
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}