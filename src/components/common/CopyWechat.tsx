"use client";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/personal";

export function CopyWechat() {
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(""), 3500);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.wechat);
      setFeedback("微信号已复制");
    } catch {
      setFeedback("请手动复制微信号");
    }
  }
  return (
    <button className="link copy" type="button" onClick={copy}>
      <span aria-live="polite">{feedback || "复制微信"}</span>{" "}
      <span className="select-all">{siteConfig.wechat}</span>
    </button>
  );
}
