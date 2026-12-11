import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Status } from "@/data/site";

export const Section = ({
  id,
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) => (
  <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={className}>
    <div className="container">
      <div className="border-t border-border pb-20 pt-16 sm:pb-24 sm:pt-20">
        <header className="max-w-3xl">
          <h2 id={id ? `${id}-title` : undefined} className="text-[clamp(1.875rem,1.35rem+2vw,2.75rem)] leading-[1.1]">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-measure text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        </header>
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </div>
  </section>
);

const statusLabel: Record<Status, string> = {
  done: "Works",
  progress: "In progress",
  planned: "Planned",
};

export const StatusLabel = ({ status, label }: { status: Status; label?: string }) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium">
    <span
      aria-hidden
      className={cn(
        "size-2 rounded-full",
        status === "done" && "bg-done",
        status === "progress" && "bg-progress",
        status === "planned" && "border border-muted-foreground",
      )}
    />
    <span
      className={cn(
        status === "done" && "text-done",
        status === "progress" && "text-progress",
        status === "planned" && "text-muted-foreground",
      )}
    >
      {label ?? statusLabel[status]}
    </span>
  </span>
);

export const TextLink = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary",
      className,
    )}
  >
    {children}
  </a>
);

// a term the reader may not know, linked to where it is explained
export const Term = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline decoration-muted-foreground/50 decoration-dotted underline-offset-[5px] transition-colors hover:text-primary hover:decoration-primary"
  >
    {children}
  </a>
);

export const ExternalLink = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

// Comments are dimmed; a comment that cites a formula takes the tag color
const CodeLine = ({ line, mark }: { line: string; mark?: string }) => {
  const at = line.trimStart().startsWith("#") ? line.indexOf("#") : line.indexOf("  #");
  if (at < 0) return <>{line || " "}</>;
  const code = line.slice(0, at);
  const comment = line.slice(at);
  const isTag = comment.includes("Formula (");
  return (
    <>
      {code}
      <span className={isTag ? "text-tag" : "text-panel-muted"}>
        {mark && comment.includes(mark) ? <span className="tag-mark tag-mark-late rounded-sm">{comment}</span> : comment}
      </span>
    </>
  );
};

export const CodeBlock = ({
  code,
  label,
  className,
  mark,
  copy = true,
}: {
  code: string;
  label?: string;
  className?: string;
  mark?: string;
  copy?: boolean;
}) => {
  const [copied, setCopied] = useState(false);
  const onCopy = () => {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => setCopied(false));
  };
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-lg border border-panel-border bg-panel text-panel-foreground", className)}>
      {(label || copy) && (
        <div className="flex min-h-11 items-center justify-between gap-3 border-b border-panel-border pl-4 pr-1.5">
          <span className="truncate font-mono text-xs text-panel-muted">{label ?? ""}</span>
          {copy && (
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex h-11 items-center gap-1.5 rounded px-3 text-xs text-panel-muted transition-colors hover:text-panel-foreground sm:h-9"
              aria-label={copied ? "Copied" : "Copy to clipboard"}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 sm:px-5">
        <code>
          {code.split("\n").map((line, i) => (
            <div key={i}>
              <CodeLine line={line} mark={mark} />
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};
