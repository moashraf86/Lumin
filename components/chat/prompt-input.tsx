"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PaperPlaneTiltIcon, StopIcon } from "@phosphor-icons/react";

export interface PromptInputProps {
  onSend: (text: string) => void;
  onStop?: () => void;
  streaming?: boolean;
  disabled?: boolean;
}

export function PromptInput({
  onSend,
  onStop,
  streaming,
  disabled,
}: PromptInputProps) {
  const [text, setText] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText("");
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="border-t bg-background p-4">
      <div className="mx-auto flex max-w-3xl items-end gap-2">
        <Textarea
          ref={ref}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          placeholder="Ask anything…"
          rows={1}
          className="min-h-[44px] resize-none"
          disabled={disabled}
        />
        {streaming ? (
          <Button
            onClick={onStop}
            size="icon"
            variant="outline"
            aria-label="Stop"
          >
            <StopIcon weight="fill" />
          </Button>
        ) : (
          <Button
            onClick={submit}
            size="icon"
            disabled={!text.trim()}
            aria-label="Send"
          >
            <PaperPlaneTiltIcon weight="fill" />
          </Button>
        )}
      </div>
    </div>
  );
}
