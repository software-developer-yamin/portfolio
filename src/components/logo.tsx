/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";

/** Logo image, or the name's initial when there is no logo or it fails to load. */
export function Logo({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const base = "size-8 md:size-10 border rounded-full shadow ring-2 ring-border flex-none";

  if (!src || failed) {
    return (
      <div aria-hidden className={`${base} bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground`}>
        {name.charAt(0)}
      </div>
    );
  }

  return <img src={src} alt={name} className={`${base} p-1 overflow-hidden object-contain`} onError={() => setFailed(true)} />;
}
