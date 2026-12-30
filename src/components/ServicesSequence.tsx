import "@/app/styles/atmosphere.css";
import { enterpriseCases, services } from "@/data/personal";
import { NightEmbers } from "./common/NightEmbers";
import { ActionLink, Eyebrow } from "./common/Studio";

export function ServicesSequence() {
  return (
    <section className="night services" id="services" aria-labelledby="services-title">
      <div className="services-glow" aria-hidden="true" />
      <NightEmbers />
      <div className="wrap services-reveal">
        <Eyebrow>05 &nbsp; / &nbsp; WORK WITH ME</Eyebrow>
        <h2 id="services-title">
          哪件事，你想交给 <i>AI</i>？
        </h2>
        <div className="case-study split">
          <div>
            <h3>企业内训出题</h3>
            <p>从一份制度文件，到两份可以发下去的 Word 文档。</p>
            <ActionLink href="#contact">聊聊你的业务</ActionLink>
          </div>
          <ol>
            {[
              "导入制度文件，按原文段落提取考点。",
              "AI 起草试题，由培训负责人逐题核对出处。",
              "分别导出学员试卷和讲师用的答案解析。",
            ].map((line, i) => (
              <li key={line}>
                <span>0{i + 1}</span>
                {line}
              </li>
            ))}
          </ol>
        </div>
        <div className="split">
          <div>
            <h3>合作服务</h3>
            <div className="service-list">
              {services.map((service, i) => {
                return (
                  <details key={service.name}>
                    <summary>
                      <span className="serial">0{i + 1}</span>
                      {service.name}
                    </summary>
                    <div className="notes">
                      {service.meta && <b>{service.meta}</b>}
                      <p>{service.description}</p>
                      <ul>
                        {service.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <ActionLink href="#contact">{service.action}</ActionLink>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
          <div>
            <h3>交付案例与技术细节</h3>
            <div className="case-list">
              {enterpriseCases.map((item) => (
                <details key={item.id}>
                  <summary>{item.name}</summary>
                  <div className="notes">
                    <p>{item.description}</p>
                    <small>{item.tags.join(" · ")}</small>
                    <ActionLink href={item.link?.href ?? "#contact"}>
                      {item.link?.label ?? "咨询同类交付"}
                    </ActionLink>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
