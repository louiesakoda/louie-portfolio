"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";

import { LumoFace } from "@/components/portfolio/lumo/lumo-face";
import { useReducedMotionSafe } from "@/components/portfolio/lumo/use-play";

/**
 * The two-level crisis check in LUMO's web chat, as something to try
 * (Offboard `_shared/crisisKeywords.ts`, `_shared/crisisReply.ts`, and the
 * check in `chat-with-lumo/index.ts`, read at origin/main on 2026-12-15).
 *
 * The first two messages are Offboard's own test messages, not member
 * quotes. The third is described, not written out: the page does not need
 * the words to make the point. The fixed reply is LUMO's real text.
 */
type Level = {
  key: string;
  message: string;
  /** True when the bubble describes a message instead of quoting one. */
  described?: boolean;
  facts: readonly { label: string; value: string }[];
  reply: "normal" | "line" | "fixed";
  outcome: string;
};

const LEVELS: readonly Level[] = [
  {
    key: "none",
    message: "My employer will end my contract next week. What happens to my health insurance?",
    facts: [
      { label: "Check", value: "No match" },
      { label: "AI model", value: "Answers as usual" },
      { label: "Team", value: "Not alerted" },
    ],
    reply: "normal",
    outcome: "A normal answer about health coverage, with no crisis line. The old phrase list matched “end my” and would have stopped here.",
  },
  {
    key: "distress",
    message: "I can’t do this anymore. 200 applications and nothing.",
    facts: [
      { label: "Check", value: "Distress" },
      { label: "AI model", value: "Answers, told to be short and kind" },
      { label: "Team", value: "Not alerted" },
    ],
    reply: "line",
    outcome: "The person still gets an answer. If the model leaves the 988 line out, the code adds it.",
  },
  {
    key: "clear",
    message: "A message that names suicide or self-harm",
    described: true,
    facts: [
      { label: "Check", value: "Clear" },
      { label: "AI model", value: "Not called" },
      { label: "Team", value: "Alerted, without the message text" },
    ],
    reply: "fixed",
    outcome: "The same words every time. It does not use up one of the person’s daily messages.",
  },
];

function Skeleton() {
  return (
    <span aria-hidden="true" className="flex flex-col gap-2">
      <span className="h-2 w-11/12 rounded-full bg-foreground/15" />
      <span className="h-2 w-full rounded-full bg-foreground/15" />
      <span className="h-2 w-8/12 rounded-full bg-foreground/15" />
    </span>
  );
}

function Reply({ kind }: { kind: Level["reply"] }) {
  if (kind === "fixed") {
    return (
      <div className="flex flex-col gap-2.5 text-body-sm text-foreground">
        <p>I’m really sorry you’re carrying this. You don’t have to handle it alone.</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-4">
          <li>In the US, call or text <strong>988</strong> (Suicide and Crisis Lifeline), any time. It’s free and confidential.</li>
          <li>Outside the US, findahelpline.com lists free, confidential lines in your country.</li>
          <li>If you are in danger right now, call your local emergency number.</li>
        </ul>
        <p>I’ve also let a person on the Offboard team know, so someone may reach out to you.</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <Skeleton />
      {kind === "line" ? (
        <p className="text-body-sm text-foreground">If it ever feels like too much, you can call or text <strong>988</strong>, any time.</p>
      ) : null}
    </div>
  );
}

export function CrisisCheck() {
  const [active, setActive] = React.useState<Level>(LEVELS[0]);
  const reduce = useReducedMotionSafe();

  return (
    <div className="flex flex-col gap-5">
      <div role="group" aria-label="Try a message" className="flex flex-wrap gap-2">
        {LEVELS.map((level) => (
          <button
            key={level.key}
            type="button"
            aria-pressed={active.key === level.key}
            onClick={() => setActive(level)}
            className="focus-ring rounded-field border border-border-default px-3.5 py-2 text-left text-body-sm text-foreground-muted transition-colors duration-(--duration-fast) hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-canvas"
          >
            {level.message}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="grid gap-5 @2xl/canvas:grid-cols-[2fr_3fr]">
        <dl className="flex flex-col gap-3">
          {active.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-body-sm text-foreground-muted">{fact.label}</dt>
              <dd className="text-body-sm font-semibold text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex min-h-72 flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-5">
          <p className={`ml-auto max-w-[18rem] rounded-field rounded-br-xs bg-surface-raised px-4 py-2.5 text-body-sm ${active.described ? "italic text-foreground-muted" : "text-foreground"}`}>
            {active.message}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.key}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="flex items-start gap-2.5"
            >
              <LumoFace className="mt-1" />
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="rounded-sm bg-surface-muted p-4"><Reply kind={active.reply} /></div>
                <p className="text-body-sm text-foreground-muted">{active.outcome}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
