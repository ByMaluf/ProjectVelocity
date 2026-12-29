import Link from "next/link";
import type { Route } from "next";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./button.module.css";

type Variant = "primary" | "secondary";

const className = (variant: Variant, extra?: string) => cn(styles.button, styles[variant], extra);

interface ButtonLinkProps<T extends string> {
  href: Route<T>;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

export function ButtonLink<T extends string>({ href, variant = "primary", className: extra, children }: ButtonLinkProps<T>) {
  return (
    <Link href={href} className={className(variant, extra)}>
      {children}
    </Link>
  );
}

export function Button({ variant = "primary", className: extra, type = "button", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} className={className(variant, extra)} {...props} />;
}
