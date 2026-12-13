"use client";
import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "./Icons";

// Switches between light and dark mode and remembers the choice on this device.
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  }
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-fg">
      {dark ? <IconSun /> : <IconMoon />}
    </button>
  );
}
