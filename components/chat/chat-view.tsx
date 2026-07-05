"use client";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { isTextUIPart, type UIMessage } from "ai";
import { useMemo } from "react";
import { CircleNotchIcon } from "@phosphor-icons/react";
import { MessageBubble } from "./message-bubble";
import { MessageActions } from "./message-actions";
import { PromptInput } from "./prompt-input";

export function ChatView() {
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    [],
  );
  const { messages, sendMessage, status, stop, error, regenerate } = useChat({
    transport,
    experimental_throttle: 10,
  });

  const isBusy = status === "streaming" || status === "submitted";

  const lastAssistantId = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === "assistant") return messages[i].id;
    }
    return null;
  }, [messages]);

  return (
    <div className="flex h-dvh flex-col">
      <div className="relative flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-6">
          {messages.length === 0 && (
            <div className="flex flex-1 items-center justify-center py-20 text-center text-muted-foreground">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Lumin</h2>
                <p className="mt-2 text-sm">Ask anything to get started.</p>
              </div>
            </div>
          )}
          {messages.map((m) => (
            <MessageRow
              key={m.id}
              message={m}
              streaming={status === "streaming"}
              showActions={m.id === lastAssistantId}
              onRegenerate={() => regenerate()}
              canRegenerate={!isBusy}
            />
          ))}
          {status === "submitted" && <ThinkingIndicator />}
        </div>
      </div>
      {error && (
        <p className="border-t bg-destructive/10 px-4 py-2 text-sm text-destructive">
          {error.message}
        </p>
      )}
      <PromptInput
        onSend={(text) => sendMessage({ text })}
        onStop={stop}
        streaming={isBusy}
        disabled={isBusy}
      />
    </div>
  );
}

function MessageRow({
  message,
  streaming,
  showActions,
  onRegenerate,
  canRegenerate,
}: {
  message: UIMessage;
  streaming: boolean;
  showActions: boolean;
  onRegenerate: () => void;
  canRegenerate: boolean;
}) {
  const text = message.parts
    .filter(isTextUIPart)
    .map((p) => p.text)
    .join("");
  const isAssistant = message.role === "assistant";
  return (
    <div
      className={
        isAssistant ? "flex flex-col items-start" : "flex flex-col items-end"
      }
    >
      <MessageBubble
        role={message.role as "user" | "assistant"}
        text={text}
        streaming={streaming}
      />
      {showActions && isAssistant && (
        <MessageActions
          text={text}
          onRegenerate={onRegenerate}
          canRegenerate={canRegenerate}
        />
      )}
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-2 text-muted-foreground text-sm">
      <CircleNotchIcon className="animate-spin" size={16} weight="bold" />
      <span>AI is thinking…</span>
    </div>
  );
}
