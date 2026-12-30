import { about, credentials, skills } from "@/data/personal";
import { Arrow, Eyebrow } from "./common/Studio";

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
              {about.teaching}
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
