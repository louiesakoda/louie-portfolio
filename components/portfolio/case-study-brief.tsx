import { cn } from "@/lib/utils";

export type CaseStudyBriefContent = {
  problem: string;
  did: string;
  result: string;
};

const ROWS = [
  { key: "problem", label: "Problem" },
  { key: "did", label: "What I did" },
  { key: "result", label: "Result" },
] as const;

/**
 * The case study in three lines (Plan 045): the problem, what Louie did,
 * and the result, before the hero image. A hiring manager who reads only
 * this still leaves with the story. Every line restates the case study;
 * the brief adds no claim of its own.
 *
 * Each row is a heading over its text, ruled like the homepage list
 * (Louie, 2026-12-01: the small label off to the side was too quiet for
 * the three lines that carry the story). The rows share the 40rem measure
 * of the sections below.
 */
function CaseStudyBrief({ brief, className }: { brief: CaseStudyBriefContent; className?: string }) {
  return (
    <dl className={cn("border-t border-border-default", className)}>
      {ROWS.map((row) => (
        <div key={row.key} className="border-b border-border-default py-6">
          <dt className="max-w-[40rem] font-display text-heading-md text-foreground">{row.label}</dt>
          <dd className="mt-1.5 max-w-[40rem] text-body text-foreground-muted">{brief[row.key]}</dd>
        </div>
      ))}
    </dl>
  );
}

export { CaseStudyBrief };
