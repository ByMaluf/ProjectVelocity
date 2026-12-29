import Link from "next/link";
import type { Route } from "next";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./button.module.css";

type Variant = "primary" | "secondary";

const className = (variant: Variant, extra?: string) => cn(styles.button, styles[variant], extra);

interface ButtonLinkProps<T extends string> extends Pick<ComponentProps<typeof Link>, "onClick" | "transitionTypes"> {
  href: Route<T>;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

export function ButtonLink<T extends string>({ variant = "primary", className: extra, ...props }: ButtonLinkProps<T>) {
  return <Link className={className(variant, extra)} {...props} />;
}

export function Button({ variant = "primary", className: extra, type = "button", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} className={className(variant, extra)} {...props} />;
}
