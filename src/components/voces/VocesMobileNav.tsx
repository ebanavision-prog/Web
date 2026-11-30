"use client";

import { useState } from "react";

export default function VocesMobileNav({
  showHistoria = true,
  showMision = true,
}: {
  showHistoria?: boolean;
  showMision?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const links = [
    showHistoria && { href: "#historia", label: "Nuestra historia" },
    showMision && { href: "#mision", label: "Nuestra misión" },
    { href: "#invitados", label: "Invitados" },
    { href: "#participar", label: "Escríbenos ahora" },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <div className="sm:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="flex h-9 w-9 items-center justify-center text-white"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full border-b border-zinc-900 bg-black px-4 py-4">
          <ul className="flex flex-col gap-4 text-sm text-zinc-300">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
