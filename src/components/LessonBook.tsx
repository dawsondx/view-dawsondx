"use client";
import Image from "next/image";
import { useState } from "react";
import { portfolio } from "@/data/personal";
const pages = [
  {
    page: 12,
    title: "活动演示",
    note: "让同一条橙色弧线穿过几张封面，切换主题时，观众依然知道自己在同一场活动里。",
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
  const { title, page, note } = pages[index];
  function turn(delta: number) {
    setIndex((i) => (i + delta + pages.length) % pages.length);
  }
  return (
    <figure className="lesson" aria-label="PPT 作品翻页">
      <div className="lesson-view">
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
          <button onClick={() => turn(-1)} aria-label="上一张作品">
            ←
          </button>
          <span>
            0{index + 1} / 0{pages.length}
          </span>
          <button onClick={() => turn(1)} aria-label="下一张作品">
            →
          </button>
        </div>
        <p aria-live="polite">
          <b>{title}　</b>
          {note}
        </p>
      </figcaption>
    </figure>
  );
}
