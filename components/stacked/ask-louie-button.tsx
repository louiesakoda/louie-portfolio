import { AskLouieTrigger } from "@/components/ai/ask-louie-dialog";
import { cn } from "@/lib/utils";

/**
 * Ask Louie: an ink pill, the one filled control on a page. It sits beside
 * the menu at the top right of every page (`StackedShell`; Louie,
 * 2026-11-30), so it is on the first screen at every width and stays in
 * view as the page scrolls.
 *
 * `detail` adds words after "Ask" (a case study: "about this project"). A
 * narrow canvas has no room for them beside the menu, so there they are
 * hidden from view only: the button keeps its full name (`.ask-detail`).
 */
function AskLouieButton({ detail, className }: { detail?: string; className?: string }) {
  return (
    <AskLouieTrigger
      variant="primary"
      label={detail ? <>Ask<span className="ask-detail"> {detail}</span></> : undefined}
      className={cn("ask-pill w-fit rounded-full font-display font-medium", className)}
    />
  );
}

export { AskLouieButton };
