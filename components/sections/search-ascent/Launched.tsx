import Image from "next/image";

import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";

/** Three clients' faces and how many websites we've launched: in the hero, and again beside the price. */
export function Launched({ className }: { className?: string }) {
  const { avatars, label } = searchAscent.hero.proof;
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex -space-x-2.5">
        {avatars.map((src) => (
          <span key={src} className="relative h-9 w-9 overflow-hidden rounded-btn ring-2 ring-white">
            <Image src={src} alt="" fill sizes="36px" className="object-cover" />
          </span>
        ))}
      </div>
      <span className="font-display font-medium">{label}</span>
    </div>
  );
}
