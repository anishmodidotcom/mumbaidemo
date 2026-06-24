import Link from "next/link";
import { CLIENT_NAME, STUDIO_NAME } from "@/lib/config";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-6">
        <Link href="/" className="flex flex-col leading-none">
          {/* [ANISH TODO: real client logo SVG at /public/client-logo.svg] */}
          <span className="font-display text-[22px] font-semibold text-navy">
            {CLIENT_NAME}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Specialty Chemicals
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-accent-tint px-2.5 py-1 text-[11px] font-semibold text-accent">
            PROTOTYPE
          </span>
          <span className="hidden text-xs text-muted sm:inline">
            by {STUDIO_NAME}
          </span>
        </div>
      </div>
    </header>
  );
}
