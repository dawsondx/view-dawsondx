import { hero, featured, products, contactRows } from "@/data/personal";
import { SampleDesk } from "./SampleDesk";
import { ActionLink, Arrow } from "./common/Studio";
import { productCovers } from "./icons/ProductCovers";

type Product = (typeof products)[number];

function ProductNotes({ item }: { item: Product }) {
  return (
    <div className="notes">
      <p>{item.description}</p>
      <ul>
        {item.highlights.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <small>{item.tech}</small>
      <div className="choice">
        {item.links.map((link) => (
          <ActionLink href={link.href} key={link.href}>
            {link.label}
          </ActionLink>
        ))}
      </div>
    </div>
  );
}

function Feature({ entry, number }: { entry: (typeof featured)[number]; number: number }) {
  const item = products.find((p) => p.id === entry.id);
  const action = item?.links.find((link) => link.label === entry.link);
  const source = item?.links.find((link) => link.label === "查看源码");
  if (!item || !action || !source) throw new Error(`Missing featured links for ${entry.id}`);
  const Cover = productCovers[entry.id];
  return (
    <article>
      <a
        className="workart"
        aria-label={`${entry.title}，${entry.action}`}
        target="_blank"
        rel="noreferrer"
        href={action.href}
      >
        <div className={`print cover-${entry.id}`}>
          <svg viewBox="0 0 420 270" aria-hidden="true">
            <g
              fill="none"
              transform="translate(210 135)"
              stroke="currentColor"
              strokeWidth={entry.id === "dawson-skill-checkup" ? 0.87 : 1.25}
            >
              <Cover />
            </g>
          </svg>
          <span>{entry.en}</span>
          <small>{String(number).padStart(2, "0")}</small>
          <b>{entry.caption}</b>
        </div>
      </a>
      <div className="workname">
        <h3>{entry.title}</h3>
        <span>{entry.tag}</span>
      </div>
      <p>{entry.summary}</p>
      <div className="worklinks">
        <ActionLink href={action.href}>{entry.action}</ActionLink>
        <ActionLink href={source.href} className="source">
          源码
        </ActionLink>
      </div>
      <details className="spec">
        <summary>产品详情</summary>
        <ProductNotes item={item} />
      </details>
    </article>
  );
}

export function PortfolioSection() {
  const other = products.filter((item) => !featured.some((entry) => entry.id === item.id));
  const github = contactRows.find((item) => item.key === "GitHub")!;
  return (
    <section className="works paper" id="work" aria-labelledby="work-title">
      <div className="wrap" id="works">
        <div className="folio">
          <span className="tab-label">01 &nbsp; / &nbsp; 作品索引</span>{" "}
          <div className="index">
            {hero.proof.map((item) => (
              <a key={item.label} href={item.href}>
                <strong>
                  {item.value}
                  <span>{item.suffix}</span>
                </strong>
                {item.label}
                <Arrow />
              </a>
            ))}
            <a className="scroll" href="#works-title" aria-label="下滑查看作品">
              WORKS <Arrow />
            </a>
          </div>
        </div>
        <div className="workshead" id="works-title">
          <h2 id="work-title">
            我做的 <i>AI</i> 工具
          </h2>
          <ActionLink href={github.href}>更多开源作品</ActionLink>
        </div>
        <SampleDesk>
          {featured.map((entry, i) => (
            <Feature key={entry.id} entry={entry} number={i + 1} />
          ))}
        </SampleDesk>
        <div className="more-work">
          <h3>其他作品</h3>
          <div className="directory">
            {other.map((item) => (
              <details key={item.id}>
                <summary>{item.name}</summary>
                <ProductNotes item={item} />
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
