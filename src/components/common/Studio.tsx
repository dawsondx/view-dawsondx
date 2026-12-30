import type { ReactNode } from "react";
import { BrandMark } from "@/components/icons/BrandMark";
import { siteConfig } from "@/data/personal";

export function Arrow() {
  return (
    <svg
      className="arrow"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
    >
      <path d="M4 20 20 4 M5 4h15v15" />
    </svg>
  );
}
export function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Dawson 首页">
      <BrandMark />
      {siteConfig.name}
    </a>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <svg className="spark" aria-hidden="true" viewBox="0 0 60 60" fill="currentColor">
        <path d="M30 0C34 24 36 26 60 30C36 34 34 36 30 60C26 36 24 34 0 30C24 26 26 24 30 0Z" />
      </svg>
      {children}
    </div>
  );
}
export function ActionLink({
  href,
  children,
  className = "link",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target={href.startsWith("https://") ? "_blank" : undefined}
      rel="noreferrer"
    >
      {children}
      <Arrow />
    </a>
  );
}
