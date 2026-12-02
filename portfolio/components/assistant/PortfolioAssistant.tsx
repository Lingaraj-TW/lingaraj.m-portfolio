"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, RotateCcw, Sparkles, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import {
  PRESET_QUESTIONS,
  type AssistantAction,
} from "@/lib/assistant/portfolio-knowledge";
import { cn } from "@/lib/cn";
import { resumeDownload } from "@/lib/resume";
import { scrollToSectionId } from "@/lib/scroll-to-section";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  action?: AssistantAction;
  followUps?: string[];
};

const PANEL_SPRING = { type: "spring" as const, stiffness: 380, damping: 32 };

function nextId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Renders simple **bold** inline segments safely without dangerouslySetInnerHTML. */
function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedReply({ content }: { content: string }) {
  const lines = content.split("\n").filter((line) => line.trim().length > 0);
  const items: { type: "bullet" | "para"; text: string }[] = lines.map((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("- ") || trimmed.startsWith("• ")) {
      return { type: "bullet", text: trimmed.slice(2).trim() };
    }
    return { type: "para", text: trimmed };
  });

  return (
    <div className="space-y-1.5 text-[0.8125rem] leading-relaxed text-foreground/90">
      {items.map((item, idx) =>
        item.type === "bullet" ? (
          <div key={idx} className="flex items-start gap-2">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
            <span>{renderInlineBold(item.text)}</span>
          </div>
        ) : (
          <p key={idx}>{renderInlineBold(item.text)}</p>
        ),
      )}
    </div>
  );
}

export function PortfolioAssistant() {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  async function askQuestion(rawText: string) {
    const question = rawText.trim();
    if (!question || loading) return;

    setOpen(true);
    setInput("");

    const userMsg: Message = {
      id: nextId(),
      role: "user",
      content: question,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        action?: AssistantAction;
        followUps?: string[];
      };

      const assistantMsg: Message = {
        id: nextId(),
        role: "assistant",
        content:
          data.reply ??
          "I couldn't process that right now. Try one of the quick questions below.",
        action: data.action,
        followUps: data.followUps ?? PRESET_QUESTIONS.slice(0, 3),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          content:
            "Something went wrong reaching the assistant. Please try again or pick a quick question.",
          followUps: PRESET_QUESTIONS.slice(0, 3),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) {
      setOpen((prev) => !prev);
      inputRef.current?.focus();
      return;
    }
    void askQuestion(input);
  }

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim()) {
        void askQuestion(input);
      } else {
        setOpen(true);
      }
    }
  }

  function handleActionClick(action: AssistantAction) {
    if (action.download) {
      const a = document.createElement("a");
      a.href = resumeDownload.href;
      a.download = resumeDownload.filename;
      a.click();
      return;
    }

    if (action.sectionId) {
      if (pathname === "/") {
        scrollToSectionId(action.sectionId);
        window.history.replaceState(null, "", `#${action.sectionId}`);
      } else {
        router.push(`/#${action.sectionId}`);
      }
      setOpen(false);
      return;
    }

    router.push(action.href);
    setOpen(false);
  }

  function handleReset() {
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  const latestAssistant = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");
  const activeFollowUps = latestAssistant?.followUps ?? [];

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-x-0 bottom-[4.75rem] z-[120] flex flex-col items-center px-3 lg:bottom-5"
    >
      <AnimatePresence>
        {open ? (
          <motion.section
            key="assistant-drawer"
            aria-label="Portfolio AI assistant"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={PANEL_SPRING}
            className="pointer-events-auto mb-2.5 flex w-full max-w-[34rem] flex-col overflow-hidden rounded-3xl border border-border/80 bg-card/95 shadow-[0_18px_48px_rgba(15,23,42,0.16)] backdrop-blur-2xl dark:border-white/12 dark:bg-zinc-900/95 dark:shadow-[0_20px_56px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Portfolio Assistant
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Ask about Linga Raj M&apos;s experience, skills &amp; contact
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="New conversation"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  title="Close"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>

            <div className="max-h-[min(22rem,50vh)] space-y-3 overflow-y-auto px-4 py-3.5">
              {messages.length === 0 ? (
                <div className="space-y-3">
                  <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
                    Hi! Choose a quick question below or type your own to learn
                    about Linga&apos;s technical writing background, API &amp;
                    Docs-as-Code work, or availability.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={loading}
                        onClick={() => void askQuestion(q)}
                        className="cursor-pointer rounded-full border border-border bg-background/85 px-3 py-1.5 text-left text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-accent/10 disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex flex-col gap-2",
                          isUser ? "items-end" : "items-start",
                        )}
                      >
                        <div
                          className={cn(
                            isUser
                              ? "max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-3.5 py-2 text-[0.8125rem] leading-snug text-background"
                              : "max-w-[94%] rounded-2xl rounded-bl-md border border-border/70 bg-background/75 px-3.5 py-2.5",
                          )}
                        >
                          {isUser ? (
                            <p>{msg.content}</p>
                          ) : (
                            <FormattedReply content={msg.content} />
                          )}
                        </div>

                        {!isUser && msg.action ? (
                          <button
                            type="button"
                            onClick={() => handleActionClick(msg.action!)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/15"
                          >
                            {msg.action.label}
                            <ArrowUpRight className="h-3 w-3" aria-hidden />
                          </button>
                        ) : null}
                      </div>
                    );
                  })}

                  {loading ? (
                    <div className="flex items-start">
                      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border/70 bg-background/75 px-3.5 py-2.5 text-xs text-muted-foreground">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:150ms]" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:300ms]" />
                      </div>
                    </div>
                  ) : null}

                  {!loading && activeFollowUps.length > 0 ? (
                    <div className="pt-1">
                      <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                        Suggested follow-ups
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeFollowUps.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => void askQuestion(q)}
                            className="cursor-pointer rounded-full border border-border bg-background/85 px-2.5 py-1 text-left text-[11px] font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-accent/10"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </>
              )}
              <div ref={scrollEndRef} />
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Bottom pill bar */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          "pointer-events-auto flex w-full max-w-[34rem] items-center gap-2.5 rounded-full border bg-card/95 py-1.5 pl-4 pr-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.10)] backdrop-blur-xl transition-all dark:bg-zinc-900/95 dark:shadow-[0_10px_36px_rgba(0,0,0,0.45)]",
          open
            ? "border-accent/45 ring-2 ring-accent/15"
            : "border-border/80 hover:border-border-hover",
        )}
        onClick={() => {
          if (!open) setOpen(true);
          inputRef.current?.focus();
        }}
      >
        <Sparkles
          className={cn(
            "h-4 w-4 shrink-0 transition-colors",
            open ? "text-accent" : "text-muted-foreground",
          )}
          strokeWidth={1.75}
          aria-hidden
        />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={handleInputKeyDown}
          placeholder="Ask AI a question..."
          aria-label="Ask AI a question"
          className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label={input.trim() ? "Send question" : "Toggle AI assistant"}
          className={cn(
            "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50",
            "bg-foreground text-background",
          )}
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.25} aria-hidden />
        </button>
      </form>
    </div>
  );
}
