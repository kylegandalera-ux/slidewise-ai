import Link from "next/link";
import { clsx } from "clsx";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-royal text-white hover:bg-blue-700",
  secondary: "border border-line bg-white text-navy hover:border-royal hover:text-royal",
  ghost: "text-navy hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700"
};

const base = "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

type LinkProps = { href: string; variant?: ButtonVariant } & AnchorHTMLAttributes<HTMLAnchorElement>;
type NativeButtonProps = { href?: undefined; variant?: ButtonVariant } & ButtonHTMLAttributes<HTMLButtonElement>;
type Props = LinkProps | NativeButtonProps;

export function AppButton(props: Props) {
  const { className, variant = "primary" } = props;
  const classes = clsx(base, variants[variant], className);

  if (props.href) {
    const { href, variant: _variant, className: _className, ...linkProps } = props;
    return <Link className={classes} href={href} {...linkProps} />;
  }

  const { variant: _variant, className: _className, ...buttonProps } = props as NativeButtonProps;
  return <button className={classes} {...buttonProps} />;
}
