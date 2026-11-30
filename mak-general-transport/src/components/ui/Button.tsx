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
  "relative inline-flex items-center justify-center gap-2 select-none whitespace-nowrap font-semibold " +
  "min-h-11 rounded-full transition-[transform,box-shadow,background-color,color,border-color] duration-200 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27ba73] " +
  "active:translate-y-px aria-disabled:opacity-55 aria-disabled:pointer-events-none disabled:opacity-55 disabled:pointer-events-none";

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 text-sm min-h-11",
  md: "px-6 text-[0.95rem] min-h-12",
  lg: "px-8 text-base min-h-14",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#087c41] text-white shadow-[0_8px_24px_rgba(8,124,65,.28)] hover:bg-[#066a37] hover:shadow-[0_12px_30px_rgba(8,124,65,.38)]",
  cta:
    "bg-[#c71924] text-white shadow-[0_8px_26px_rgba(199,25,36,.35)] hover:bg-[#a5121b] hover:shadow-[0_12px_32px_rgba(199,25,36,.45)]",
  glass:
    "bg-white/10 text-white border border-white/25 backdrop-blur-[14px] hover:bg-white/20 focus-visible:outline-white",
  "glass-light":
    "bg-white/70 text-[#101820] border border-white/90 backdrop-blur-[14px] shadow-[0_6px_20px_rgba(16,24,32,.08)] hover:bg-white",
  outline: "border border-current/30 text-current hover:bg-current/5 hover:border-current/60",
  text: "min-h-11 px-2 rounded-lg text-current underline-offset-4 hover:underline",
};

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(props, ref) {
  const { variant = "primary", size = "md", loading, iconStart, iconEnd, fullWidth, className, children, ...rest } =
    props as Common & Record<string, unknown>;
  const cls = cn(base, variant !== "text" && sizes[size], variants[variant], fullWidth && "w-full", className);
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
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={cls} {...btn}>
      {content}
    </button>
  );
});
