"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowCounterClockwiseIcon,
  CheckIcon,
  CopyIcon,
} from "@phosphor-icons/react";

export interface MessageActionsProps {
  text: string;
  onRegenerate: () => void;
  canRegenerate: boolean;
}

export function MessageActions({
  text,
  onRegenerate,
  canRegenerate,
}: MessageActionsProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore: clipboard may be unavailable
    }
  };

  return (
    <div className="mt-1 flex items-center gap-1">
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Copy message"
        onClick={onCopy}
        disabled={!text}
      >
        {copied ? (
          <CheckIcon weight="bold" size={14} />
        ) : (
          <CopyIcon size={14} />
        )}
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Regenerate response"
        onClick={onRegenerate}
        disabled={!canRegenerate}
      >
        <ArrowCounterClockwiseIcon size={14} />
      </Button>
    </div>
  );
}
