import Image from "next/image";
import { SiteHeader } from "./SiteHeader";
import { Arrow, Eyebrow } from "./common/Studio";
import { GoldDust } from "./common/GoldDust";
import { hero } from "@/data/personal";

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="film" aria-hidden="true">
        <div className="negative">
          <Image src="/images/tool-studio.webp" alt="" width={1586} height={992} preload />
          <svg viewBox="0 0 1586 992" className="engraving">
            <text x="983" y="700" textAnchor="middle" transform="rotate(3.4 983 691)">
              Dawson
            </text>
          </svg>
        </div>
        <GoldDust />
      </div>
      <SiteHeader />
      <div className="intro wrap">
        <Eyebrow>DAWSON &nbsp; / &nbsp; AI TOOLMAKER</Eyebrow>
        <h1 id="hero-title">
          <span>{hero.title}</span>
          <span>
            现在用 <i>AI</i> 造工具。
          </span>
        </h1>
        <p>
          {hero.intro}
          <br />
          {hero.background}
          <br />
          {hero.focus}
        </p>
        <div className="actions">
          <a className="cta" href="#work">
            看我的 AI 作品 <Arrow />
          </a>
          <a className="quiet" href="#ima">
            逛逛知识库 <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
