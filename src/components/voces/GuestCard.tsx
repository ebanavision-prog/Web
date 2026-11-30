import Image from "next/image";
import type { VocesGuest } from "@prisma/client";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function GuestCard({ guest }: { guest: VocesGuest }) {
  const card = (
    <div className="group h-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:border-red-700/60">
      <div className="relative aspect-square w-full bg-zinc-800">
        {guest.photoUrl ? (
          <Image src={guest.photoUrl} alt={guest.name} fill className="object-cover" unoptimized />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-zinc-600">
            {initials(guest.name)}
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-lg font-semibold text-white">{guest.name}</p>
        <p className="mt-1 text-sm text-red-500">{guest.role}</p>
        {guest.topic && <p className="mt-3 text-sm text-zinc-400">&ldquo;{guest.topic}&rdquo;</p>}
        {guest.episodeUrl && (
          <span className="mt-4 inline-block text-sm font-medium text-white underline decoration-red-600 underline-offset-4 group-hover:text-red-500">
            Ver episodio
          </span>
        )}
      </div>
    </div>
  );

  if (guest.episodeUrl) {
    return (
      <a href={guest.episodeUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
        {card}
      </a>
    );
  }

  return card;
}
