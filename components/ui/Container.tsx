import { ReactNode } from "react";
import { clsx } from "@/lib/clsx";

export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}) {
  return (
    <Tag className={clsx("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>
      {children}
    </Tag>
  );
}
