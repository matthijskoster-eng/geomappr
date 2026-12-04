import { cn } from "@/lib/cn";

/**
 * Tijdelijk woordmerk: een gestileerde kaartspeld met lengte- en breedtegraad.
 * Vervangen zodra er een definitief logo is. De merknaam wordt niet vertaald.
 */
export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg aria-hidden viewBox="0 0 32 32" className="size-8 shrink-0">
        <circle cx="16" cy="16" r="15" className={inverse ? "fill-teal-400" : "fill-navy-900"} />
        <ellipse cx="16" cy="16" rx="6" ry="15" fill="none" strokeWidth="1.5" className={inverse ? "stroke-navy-900" : "stroke-teal-400"} />
        <path d="M1 16h30" strokeWidth="1.5" className={inverse ? "stroke-navy-900" : "stroke-teal-400"} />
        <circle cx="21.5" cy="10.5" r="3.5" className="fill-amber-400" />
      </svg>
      <span className={cn("text-h4 font-bold tracking-tight", inverse ? "text-fg-inverse" : "text-fg")}>
        Geo<span className={inverse ? "text-teal-400" : "text-action"}>Mappr</span>
      </span>
    </span>
  );
}
