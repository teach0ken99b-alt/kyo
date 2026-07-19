"use client";

import { useState } from "react";
import Image from "next/image";
import { ShowroomPhoto } from "@/types/showroomDetail";

export function PhotoGallery({ photos, alt }: { photos: ShowroomPhoto[]; alt: string }) {
  const [activeId, setActiveId] = useState(photos[0]?.id);
  const active = photos.find((p) => p.id === activeId) ?? photos[0];

  if (!active) return null;

  return (
    <div className="space-y-2">
      <div className="relative h-64 w-full overflow-hidden rounded-lg bg-slate-100 sm:h-80">
        <Image
          src={active.url}
          alt={alt}
          fill
          sizes="(min-width: 640px) 600px, 100vw"
          className="object-cover"
          priority
        />
      </div>

      {photos.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveId(photo.id)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 ${
                photo.id === active.id ? "border-slate-900" : "border-transparent"
              }`}
            >
              <Image
                src={photo.url}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
