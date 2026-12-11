import type { ReactNode } from "react";
import "katex/dist/katex.min.css";
import { display as displayHtml, inline as inlineHtml } from "virtual:tex-html";
import { cn } from "@/lib/utils";
import type { SpecFigureData } from "@/data/site";
import { useInView } from "@/hooks/use-in-view";
import { CodeBlock } from "./common";

// KaTeX output made at build time from src/data/tex.ts
export const TeX = ({ tex, display = false, className }: { tex: string; display?: boolean; className?: string }) => {
  const html = (display ? displayHtml : inlineHtml)[tex];
  if (!html) return <code className={className}>{tex}</code>;
  const Tag = display ? "div" : "span";
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

// prose with $...$ math, as the Gray Paper writes it
const Prose = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/).map((part, i) =>
      part.startsWith("$") ? <TeX key={i} tex={part.slice(1, -1)} className="tex-inline" /> : <span key={i}>{part}</span>,
    )}
  </>
);

export const SpecFigure = ({
  figure,
  caption,
  className,
  codeClassName,
  stacked = false,
}: {
  figure: SpecFigureData;
  caption?: ReactNode;
  className?: string;
  codeClassName?: string;
  stacked?: boolean;
}) => {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <figure
      ref={ref}
      className={cn("overflow-hidden rounded-lg border border-border bg-background", seen && "in-view", className)}
    >
      <div className={cn("grid", !stacked && "xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
        <div className="flex min-w-0 flex-col gap-6 p-5 sm:p-8">
          <p className="text-sm text-muted-foreground">{figure.source}</p>
          {figure.lead && (
            <p className="max-w-measure font-serif text-[17px] leading-[1.65] sm:text-lg">
              <Prose text={figure.lead} />
            </p>
          )}
          <div className="space-y-3">
            {figure.equations.map((eq) => (
              <div key={eq.tag} className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1">
                <TeX display tex={eq.tex} className="tex max-w-full flex-[1_1_auto]" />
                <span
                  className={cn(
                    "shrink-0 rounded-sm px-1 font-serif text-[17px] text-muted-foreground",
                    figure.mark === eq.tag && "tag-mark text-foreground",
                  )}
                >
                  ({eq.tag})
                </span>
              </div>
            ))}
          </div>
        </div>
        <CodeBlock
          code={figure.code}
          label={figure.file}
          mark={figure.mark ? `Formula (${figure.mark})` : undefined}
          copy={false}
          className={cn("rounded-none border-0 border-t", !stacked && "xl:border-l xl:border-t-0", codeClassName)}
        />
      </div>
      {caption && (
        <figcaption className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-8">
          <p className="max-w-measure">{caption}</p>
        </figcaption>
      )}
    </figure>
  );
};
