"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { portfolio } from "@/data/personal";

type TurnDirection = "next" | "prev";

const pages = [
  {
    page: 12,
    title: "活动演示",
    note: "让同一条橙色弧线穿过几张封面，切换主题时，观众依然清楚身处同一场活动。",
  },
  {
    page: 8,
    title: "转正述职",
    note: "用醒目的数字和页签提示章节顺序，听众能随时知道汇报讲到了哪一步。",
  },
  {
    page: 10,
    title: "年终总结",
    note: "目录和内页沿用同一种蓝色。把颜色留给重点，组织关系和关键数字就更容易读。",
  },
];

export function LessonBook() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<TurnDirection>("next");
  const [turnCount, setTurnCount] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const { title, page, note } = pages[index];

  function turn(delta: number) {
    setDirection(delta >= 0 ? "next" : "prev");
    setTurnCount((count) => count + 1);
    setIndex((i) => (i + delta + pages.length) % pages.length);
  }

  return (
    <figure className="lesson" aria-label="PPT 作品翻页">
      <div
        className="lesson-view"
        data-page-index={index}
        data-turn-dir={direction}
        data-turn-phase={turnCount === 0 ? undefined : turnCount % 2 === 1 ? "a" : "b"}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) {
            touchStart.current = { x: touch.clientX, y: touch.clientY };
          }
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current;
          touchStart.current = null;
          const touch = e.changedTouches[0];
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            turn(dx < 0 ? 1 : -1);
          }
        }}
      >
        <Image
          key={page}
          src={`/images/office-${page}.webp`}
          width={1440}
          height={810}
          alt={title + " PPT 作品"}
        />
      </div>
      <figcaption>
        <div className="page-bar">
          <a href={portfolio.pdfHref} target="_blank" rel="noreferrer">
            作品集 · 第 {page} 页 ↗
          </a>
          <button type="button" onClick={() => turn(-1)} aria-label="上一张作品">
            ←
          </button>
          <span>
            0{index + 1} / 0{pages.length}
          </span>
          <button type="button" onClick={() => turn(1)} aria-label="下一张作品">
            →
          </button>
        </div>
        <div className="lesson-caption" aria-live="polite">
          <span className="lesson-tag">{title}</span>
          <p>{note}</p>
        </div>
      </figcaption>
    </figure>
  );
}
