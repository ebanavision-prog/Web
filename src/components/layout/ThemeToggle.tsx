"use client";

import { useState } from "react";
import { Sun, Moon } from "lucide-react";

// The inline script in src/app/layout.tsx already applies the `dark` class
// to <html> before hydration — read it back synchronously here instead of
// defaulting to false and flipping in an effect, which caused the icon to
// flash Moon->Sun on every load for dark-mode visitors.
function getInitialIsDark() {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(getInitialIsDark);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Cambiar tema"
      suppressHydrationWarning
      className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
