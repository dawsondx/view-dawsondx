import "@/app/styles/atmosphere.css";
import { about, credentials, skills } from "@/data/personal";
import { Arrow, Eyebrow } from "./common/Studio";

interface QuoteSegment {
  text: string;
  accent: boolean;
}

const ACCENT_PHRASE = "直接省掉。";

function splitTeachingQuote(text: string): QuoteSegment[] {
  const clauses = text.match(/[^，。]+[，。]?/g) ?? [text];
  const segments: QuoteSegment[] = [];
  let hasAccent = false;

  for (const clause of clauses) {
    const accentIndex = clause.indexOf(ACCENT_PHRASE);
    if (accentIndex !== -1) {
      const leading = clause.slice(0, accentIndex);
      if (leading) {
        segments.push({ text: leading, accent: false });
      }
      segments.push({ text: ACCENT_PHRASE, accent: true });
      const trailing = clause.slice(accentIndex + ACCENT_PHRASE.length);
      if (trailing) {
        segments.push({ text: trailing, accent: false });
      }
      hasAccent = true;
    } else {
      segments.push({ text: clause, accent: false });
    }
  }

  if (!hasAccent && segments.length > 0) {
    segments[segments.length - 1] = {
      ...segments[segments.length - 1],
      accent: true,
    };
  }

  return segments;
}

const teachingSegments = splitTeachingQuote(about.teaching);

export function AboutVision() {
  return (
    <section className="about-stage" id="about" aria-labelledby="about-heading">
      <div className="paper-deck">
        <div className="paper-shadow" aria-hidden="true" />
        <div className="paper-edge paper-edge-2" aria-hidden="true" />
        <div className="paper-edge paper-edge-1" aria-hidden="true" />
        <div className="paper paper-sheet">
          <div className="wrap bio">
            <div className="split">
              <div>
                <Eyebrow>04 &nbsp; / &nbsp; ABOUT DAWSON</Eyebrow>
                <h2 id="about-heading">
                  我为什么
                  <br />
                  开始做工具
                </h2>
              </div>
              <div className="story">
                {about.story.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <details id="vision">
                  <summary>我的技能与实践</summary>
                  <dl className="numbers">
                    {credentials.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <dl className="skillset">
                    {skills.map((item) => (
                      <div key={item.name}>
                        <dt>{item.name}</dt>
                        <dd>{item.note}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </div>
            </div>
            <blockquote>
              <span aria-hidden="true">“</span>
              {teachingSegments.map((segment, index) => (
                <span
                  key={`${index}-${segment.text}`}
                  className={segment.accent ? "ink-segment ink-accent" : "ink-segment"}
                >
                  {segment.text}
                </span>
              ))}
            </blockquote>
          </div>
          <div className="wrap folio-tail-bar">
            <a className="folio-tail" href="#services">
              <span>05 &nbsp; / &nbsp; 合作服务</span>
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
