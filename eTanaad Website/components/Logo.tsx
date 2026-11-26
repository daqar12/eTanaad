import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  href?: string;
  showTagline?: boolean;
  dark?: boolean;
}

export function Logo({ href = "/", showTagline = false, dark = false }: LogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/logo/etanaad-mark.svg"
        alt="eTanaad logo"
        width={34}
        height={34}
        className="h-8.5 w-8.5 shrink-0 rounded-[10px]"
        priority
      />
      <span className="flex flex-col">
        <span
          className={`font-display text-xl font-bold tracking-tight ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          e<span className="text-primary">Tanaad</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-text-secondary">
            Manage Smarter. Grow Bigger.
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      aria-label="eTanaad Home"
    >
      {content}
    </Link>
  );
}
