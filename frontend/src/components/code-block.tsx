import { useState } from "react"
import { ChevronRight, FileCode } from "lucide-react"
import { cn } from "@/lib/utils"

interface CodeBlockProps {
  code: string
  language?: string
  artifact?: string
  className?: string
}

export function CodeBlock({ code, language, artifact, className }: CodeBlockProps) {
  const [open, setOpen] = useState(false)
  const lineCount = code.split("\n").length

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-border bg-[oklch(0.13_0.006_264)]",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 border-b border-border bg-card/50 px-3 py-1.5 text-left transition-colors hover:bg-card"
      >
        <ChevronRight
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-90",
          )}
        />
        <FileCode className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <span className="flex-1 truncate font-mono text-xs text-muted-foreground">
          {artifact ?? language ?? "code"}
        </span>
        <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
          {open ? "收起" : `${lineCount} 行`}
        </span>
        {language && (
          <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
            {language}
          </span>
        )}
      </button>
      {open && (
        <pre className="overflow-x-auto p-3">
          <code className="font-mono text-xs leading-relaxed text-foreground">
            {code}
          </code>
        </pre>
      )}
    </div>
  )
}
