import { cn } from "@/lib/utils";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import "streamdown/styles.css";

export type MessageRole = "user" | "assistant";
export interface MessageRoleProps {
  role: MessageRole;
  text: string;
  streaming: boolean;
}

export function MessageBubble({ role, text, streaming }: MessageRoleProps) {
  const isUser = role === "user";
  return (
    <div
      className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-full rounded-2xl px-4 py-2.5 text-sm",
          isUser
            ? "bg-muted text-foreground"
            : "bg-transparent text-foreground",
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{text}</p>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <Streamdown
              animated={{
                animation: "blurIn", // "fadeIn" | "blurIn" | "slideUp" | custom string
                duration: 200, // milliseconds (default: 150)
                easing: "ease-out", // CSS timing function (default: "ease")
                sep: "word", // "word" | "char" (default: "word")
              }}
              isAnimating={streaming}
              plugins={{ code }}
            >
              {text}
            </Streamdown>
          </div>
        )}
      </div>
    </div>
  );
}
