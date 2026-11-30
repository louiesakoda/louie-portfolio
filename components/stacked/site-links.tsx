"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { useReducedMotionSafe } from "@/components/portfolio/lumo/use-play";
import { CalendlyIcon, GitHubIcon, LinkedInIcon } from "@/components/system/brand-icons";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

// `py-0.5` lifts each link to a 24px tap target (WCAG 2.2, 2.5.8).
const link = "focus-ring inline-block rounded-xs py-0.5 transition-colors duration-(--duration-fast) hover:text-accent-hover";
const current = "text-foreground underline decoration-accent-line underline-offset-[0.25em]";
/** A link with a small mark. The mark takes the text color, so it stays
 *  black and white and greys on hover. */
const withIcon = "inline-flex items-center gap-1.5";
const icon = "size-3.5 shrink-0";

/** The scroll, in px, over which the menu rolls up, and where it starts. */
const ROLL_START = 24;
const ROLL_DISTANCE = 220;

/** LinkedIn, GitHub, and Book a Call, each as a list item. In the menu
 *  (`iconOnly`) LinkedIn and GitHub are marks with no visible label, after
 *  a thin line that sets them apart from the pages (Louie, 2026-11-30: a
 *  mix of labels with and without icons looked disjointed). The email
 *  address is on the résumé (Louie, 2026-10-30: it felt out of place in the
 *  menu). */
function contactItems(itemClassName?: string, iconOnly = false) {
  const contacts = [
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, mark: true },
    { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, mark: true },
    { href: profile.links.calendly, label: "Book a Call", Icon: CalendlyIcon, mark: false },
  ];
  return <>
    {contacts.map(({ href, label, Icon, mark }, index) => href ? (
      <li key={label} className={cn(itemClassName, iconOnly && index === 0 && "border-l border-border-default pl-5")}>
        <a href={href} target="_blank" rel="noreferrer noopener" className={cn(link, withIcon, iconOnly && mark && "p-1")}>
          {iconOnly ? (
            mark ? <><Icon className="size-4 shrink-0" /><span className="sr-only">{label}</span></> : label
          ) : <><Icon className={icon} />{label}</>}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </li>
    ) : null)}
  </>;
}

/**
 * The site menu: a pill at the top right of every page (`.site-bar` in
 * StackedShell; Louie, 2026-10-30). As the page scrolls it rolls up from
 * the left into a round menu button, so it stops sitting over the text.
 * The button opens the menu again, and it closes on Escape, on a click
 * outside, or on a link to another page. Scrolling does not close it: images loading
 * above can move the page by itself.
 *
 * The roll follows the scroll directly: a `--roll` from 0 to 1 on the nav,
 * set each frame, drives the styles in globals.css. Under reduced motion it
 * snaps between the two ends. On a narrow canvas the menu keeps only the
 * pages; the contact links sit under Ask Louie (`ContactLinks`).
 */
function SiteLinks() {
  const pathname = usePathname();
  const reduce = useReducedMotionSafe();
  const navRef = React.useRef<HTMLElement>(null);
  const [rolled, setRolled] = React.useState(false);
  // The page the menu was opened on: it reads as closed on any other page,
  // and whenever the menu has not rolled up.
  const [openOn, setOpenOn] = React.useState<string | null>(null);
  const open = openOn === pathname && rolled;
  // Transitions run only while the menu opens or closes; while scrolling,
  // the roll tracks the scroll with no lag.
  const [toggling, setToggling] = React.useState(false);

  const toggle = React.useCallback((next: boolean) => {
    setToggling(true);
    setOpenOn(next ? pathname : null);
    window.setTimeout(() => setToggling(false), 400);
  }, [pathname]);

  React.useEffect(() => {
    const nav = navRef.current;
    const scroller = nav?.closest<HTMLElement>("[data-canvas-scroll]");
    if (!nav || !scroller) return;
    // A control beside the menu (`.site-bar-extra`, Ask Louie on the
    // homepage) follows the pill's left edge as it rolls up, so no gap
    // opens between the two. The pill's width is measured once and on a
    // resize, never per frame: a layout read while a deep link scrolls
    // made the page land on the wrong section in WebKit.
    const extra = nav.parentElement?.querySelector<HTMLElement>(".site-bar-extra") ?? null;
    let span = 0;
    const measure = () => { if (extra && !nav.hasAttribute("data-open")) span = nav.offsetWidth - nav.offsetHeight; };
    measure();
    // Inter can arrive after the first measure and change the width.
    void document.fonts?.ready.then(measure);
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = scroller.scrollTop;
      const roll = reduce
        ? Number(top > ROLL_START + ROLL_DISTANCE / 2)
        : Math.min(1, Math.max(0, (top - ROLL_START) / ROLL_DISTANCE));
      nav.style.setProperty("--roll", roll.toFixed(3));
      if (extra) extra.style.setProperty("--roll-shift", `${(span * roll).toFixed(1)}px`);
      setRolled(roll > 0.5);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    scroller.addEventListener("scroll", schedule, { passive: true });
    const onResize = () => { measure(); schedule(); };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", schedule);
    };
  }, [reduce]);

  // Close on Escape or on a click outside.
  React.useEffect(() => {
    if (!open) return;
    const nav = navRef.current;
    if (!nav) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      toggle(false);
      nav.querySelector<HTMLButtonElement>(".site-nav-toggle")?.focus();
    };
    const onPointer = (event: PointerEvent) => { if (!nav.contains(event.target as Node)) toggle(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, toggle]);

  const page = (href: string, label: string, Icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>) => (
    <li>
      <Link href={href} aria-current={pathname === href ? "page" : undefined} className={cn(link, Icon && withIcon, pathname === href && current)}>
        {Icon ? <Icon aria-hidden className={icon} /> : null}{label}
      </Link>
    </li>
  );
  const hidden = rolled && !open;
  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      data-rolled={rolled ? "" : undefined}
      data-open={open ? "" : undefined}
      data-toggling={toggling ? "" : undefined}
      // The muted grey, not the quiet one: on the grey pill the quiet grey
      // falls under 4.5:1. Inter, not the serif: the menu is a control,
      // not reading text (Louie, 2026-11-30).
      className="site-nav font-display text-meta font-medium text-foreground-muted"
    >
      <ul id="site-menu" inert={hidden} className="flex items-center gap-x-5">
        {page("/", "Work")}
        {page("/about", "About")}
        {page("/resume", "Resume")}
        {contactItems("site-bar-contact", true)}
      </ul>
      <button
        type="button"
        inert={!rolled}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Menu"}
        onClick={() => toggle(!open)}
        className="site-nav-toggle focus-ring text-foreground"
      >
        <Menu aria-hidden="true" className="site-nav-icon size-4" data-icon="menu" />
        <X aria-hidden="true" className="site-nav-icon size-4" data-icon="close" />
      </button>
    </nav>
  );
}

/** The contact links on a narrow canvas, where the menu has no room for them. */
function ContactLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Contact" className={cn("stacked-narrow-only text-meta text-foreground-quiet", className)}>
      <ul className="flex flex-wrap gap-x-5 gap-y-0.5">{contactItems()}</ul>
    </nav>
  );
}

export { ContactLinks, SiteLinks };
