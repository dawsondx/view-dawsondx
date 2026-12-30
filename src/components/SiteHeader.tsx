"use client";
import { useState, useRef, useEffect } from "react";
import { Logo, Arrow } from "./common/Studio";

const sections = [
  ["#work", "AI 作品"],
  ["#ima", "ima 知识库"],
  ["#office", "Office 教学"],
  ["#about", "关于我"],
  ["#services", "合作服务"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    const media = matchMedia("(min-width:901px)");
    const close = () => setOpen(false);
    media.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      media.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);
  return (
    <header
      className="wrap"
      ref={root}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Logo />
      <nav id="site-menu" aria-label="主导航" className={open ? "open" : undefined}>
        {sections.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="talk" href="#contact">
        聊聊合作 <Arrow />
      </a>
      <button
        type="button"
        aria-label="导航菜单"
        aria-controls="site-menu"
        aria-expanded={open}
        className="menu"
        ref={button}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
