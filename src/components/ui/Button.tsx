import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Magnetic } from "@/components/motion/Magnetic";

type ButtonProps = {
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  icon?: ReactNode;
  iconAfter?: ReactNode;
  className?: string;
  children: ReactNode;
  magnetic?: boolean;
  onClick?: () => void;
};

const base =
  "group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-xl whitespace-nowrap " +
  "px-6 py-3 text-base font-semibold transition duration-300 " +
  "hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variants = {
  primary:
    "text-light border border-white bg-gradient-to-b from-primary to-primary-deep " +
    "shadow-[0_24.721px_16.129px_rgba(255,138,61,0.2),0_4px_2px_rgba(255,138,61,0.16),inset_0_1px_16px_#ffeddb,inset_0_1px_4px_#ffeddb] " +
    "hover:shadow-[0_28px_20px_rgba(255,138,61,0.3),0_4px_2px_rgba(255,138,61,0.16),inset_0_1px_16px_#ffeddb,inset_0_1px_4px_#ffeddb]",
  secondary: "text-light border border-[#fdf5a6] hover:bg-white/5",
  outline: "border border-[#FDF5A6] text-primary hover:bg-glass",
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function Button ( {
  variant = "primary",
  href,
  icon,
  iconAfter,
  className,
  children,
  onClick,
  magnetic = false,
}: ButtonProps )
{
  const classes = cn( base, variants[ variant ], className );

  const content = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
        style={ { backgroundImage: GRAIN, backgroundSize: "160px 160px" } }
      />
      { icon && <span className="relative shrink-0">{ icon }</span> }
      <span className="relative">{ children }</span>
      { iconAfter && <span className="relative shrink-0">{ iconAfter }</span> }
    </>
  );

  const el = href ? (
    <Link href={ href } className={ classes } onClick={ onClick }>
      { content }
    </Link>
  ) : (
    <button type="button" onClick={ onClick } className={ classes }>
      { content }
    </button>
  );

  return magnetic ? <Magnetic className="max-w-full">{ el }</Magnetic> : el;
}