"use client";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { IconClose, IconMenu } from "./Icons";

type Props = { name: string; links: { href: string; label: string }[]; cvHref?: string };

// Sticky top bar with a menu button on phones.
export default function Navbar({ name, links, cvHref }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="/#top" className="font-mono text-sm font-semibold tracking-tight">{name}</a>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-fg">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {cvHref && <a href={cvHref} target="_blank" rel="noopener" className="btn btn-primary hidden !py-1.5 sm:inline-flex">See my CV</a>}
          <ThemeToggle />
          <button className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-bg lg:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="rounded-lg px-1 py-3 text-base text-fg hover:text-accent">{l.label}</a>
            ))}
            {cvHref && <a href={cvHref} target="_blank" rel="noopener" onClick={close} className="btn btn-primary mt-2">See my CV</a>}
          </div>
        </nav>
      )}
    </header>
  );
}
