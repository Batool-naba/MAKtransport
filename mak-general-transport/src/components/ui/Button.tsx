"use client";
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "cta" | "glass" | "glass-light" | "outline" | "text";
export type ButtonSize = "sm" | "md" | "lg";

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
};
export type ButtonProps = Common &
  (
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">)
    | ({ href: string; disabled?: boolean } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href">)
  );

const base =
  "relative inline-flex items-center justify-center gap-2 select-none whitespace-nowrap font-bold tracking-[0.01em] " +
  "min-h-11 rounded-[0.875rem] transition-[transform,box-shadow,background-color,color,border-color] duration-200 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "aria-disabled:opacity-55 aria-disabled:pointer-events-none disabled:opacity-55 disabled:pointer-events-none";

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 text-sm min-h-11",
  md: "px-6 text-[0.95rem] min-h-12",
  lg: "px-8 text-base min-h-14",
};

// "Road plate" family: hi-viz amber is the action, asphalt is the quiet plate, sand/white for light surfaces.
const LEDGE = "shadow-[0_3px_0_0_var(--mak-hiviz-700),0_12px_26px_rgba(245,163,0,.30)]";
const variants: Record<ButtonVariant, string> = {
  cta:
    `btn-hazard bg-hiviz-500 text-ink ${LEDGE} hover:bg-hiviz-400 hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--mak-hiviz-700)]`,
  primary:
    "btn-hazard bg-asphalt-900 text-white border-b-[3px] border-hiviz-500 hover:bg-asphalt-800 hover:-translate-y-0.5 active:translate-y-px",
  glass:
    "bg-white/10 text-white border-2 border-white/30 backdrop-blur-[14px] hover:bg-white/20 hover:border-hiviz-400 focus-visible:outline-hiviz-400",
  "glass-light":
    "bg-white/80 text-ink border-2 border-line backdrop-blur-[14px] hover:bg-white hover:border-hiviz-500",
  outline: "border-2 border-current/30 text-current hover:bg-current/5 hover:border-current/70",
  text: "min-h-11 px-2 rounded-lg text-current underline decoration-hiviz-500 decoration-2 underline-offset-[6px] hover:decoration-4",
};

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(props, ref) {
  const { variant = "primary", size = "md", loading, iconStart, iconEnd, fullWidth, className, children, ...rest } =
    props as Common & Record<string, unknown>;
  const cls = cn(base, variant !== "text" && sizes[size], variants[variant], fullWidth && "w-full", className);
  const dv = { "data-variant": variant };
  const content = (
    <>
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : iconStart}
      <span>{children}</span>
      {!loading && iconEnd}
    </>
  );

  if (typeof (rest as { href?: string }).href === "string") {
    const { href, disabled, onClick, target, rel, ...anchor } = rest as unknown as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
      disabled?: boolean;
    };
    const external = /^(https?:|mailto:|tel:|sms:|#)/.test(href);
    const dis = disabled || loading;
    const common = {
      ...anchor,
      className: cls,
      ...dv,
      "aria-disabled": dis || undefined,
      tabIndex: dis ? -1 : anchor.tabIndex,
      onClick: dis ? (e: React.MouseEvent) => e.preventDefault() : onClick,
    };
    if (external) {
      const blank = target === "_blank";
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} target={target} rel={blank ? rel ?? "noopener noreferrer" : rel} {...common}>
          {content}
        </a>
      );
    }
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...common}>
        {content}
      </Link>
    );
  }

  const { type = "button", disabled, ...btn } = rest as unknown as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={cls} {...dv} {...btn}>
      {content}
    </button>
  );
});
