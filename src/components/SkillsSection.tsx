import { LessonBook } from "./LessonBook";
import Image from "next/image";
import { resources, portfolio, about } from "@/data/personal";
import { ActionLink, Eyebrow } from "./common/Studio";

export function SkillsSection() {
  const [library, ai] = resources.knowledgeBases;
  return (
    <div className="paper" id="resources">
      <section id="ima" aria-labelledby="resources-title" className="chapter wrap">
        <div className="photo">
          <Image
            src="/images/library.webp"
            width={1536}
            height={1024}
            alt="摆在书桌上的工具索引卡和放大镜"
          />
        </div>
        <div className="story">
          <Eyebrow>02 &nbsp; / &nbsp; IMA LIBRARY</Eyebrow>
          <h2 id="resources-title">工具神器搜罗</h2>
          <p>{library.description}</p>
          <p>{library.feature}</p>
          <div className="choice">
            <ActionLink href={library.href}>打开工具神器搜罗</ActionLink>
            <ActionLink href={ai.href}>AI 工具与实战库</ActionLink>
          </div>
          <details>
            <summary>扫码加入知识库</summary>
            <div className="qr">
              {resources.knowledgeBases.map((kb) => (
                <figure key={kb.id}>
                  <Image src={kb.qr} alt={kb.qrAlt} width={128} height={128} />
                  <figcaption>{kb.title}</figcaption>
                </figure>
              ))}
            </div>
            <p>
              {ai.title}收录{ai.description}
            </p>
          </details>
        </div>
      </section>
      <section id="office" aria-labelledby="office-title" className="chapter wrap">
        <LessonBook />
        <div className="story">
          <Eyebrow>03 &nbsp; / &nbsp; OFFICE &amp; TEACHING</Eyebrow>
          <h2 id="office-title">
            从 <i>Office</i> 课堂出发
          </h2>
          <p>{about.office}</p>

          <div className="choice">
            <ActionLink href={portfolio.pdfHref}>查看完整作品集</ActionLink>
          </div>
          <details>
            <summary>教学与设计作品</summary>
            {portfolio.cases.map((item) => (
              <a
                className="teaching"
                href={portfolio.pdfHref}
                target="_blank"
                rel="noreferrer"
                key={item.id}
              >
                <b>{item.title} ↗</b>
                {item.description}
              </a>
            ))}
            {portfolio.also.map((item) => (
              <p key={item.title}>
                {item.title} · {item.detail}
              </p>
            ))}
          </details>
        </div>
      </section>
    </div>
  );
}
