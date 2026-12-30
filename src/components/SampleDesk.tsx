"use client";

import { Children, useState, Fragment, type ReactNode } from "react";
import { featured } from "@/data/personal";

function Exam() {
  const [checked, setChecked] = useState(false);
  return (
    <>
      <div>
        <span className="kicker">制度原文　/　培训管理办法</span>
        <h4>第六条　课程考核</h4>
        <p>
          课程结束后，由培训负责人组织考核。
          <br />
          <mark className={checked ? "marked" : undefined}>
            学员须在结课后 3 个工作日内完成线上测试。
          </mark>
          <br />
          未通过者可申请一次补考。
        </p>
      </div>
      <div>
        <span className="kicker">试题　/　单选题</span>
        <h4>结课后，最晚何时完成线上测试？</h4>
        <p className="answers">
          A　3 天内
          <br />
          <strong className={checked ? "verified" : undefined}>B　3 个工作日内</strong>
          <br />
          C　5 个工作日内
        </p>
        <button className="ink-btn" aria-pressed={checked} onClick={() => setChecked(!checked)}>
          {checked ? "取消高亮" : "核对出处"}
        </button>
        <div className="status-row">
          <p role="status">{checked ? "答案 B。第六条规定的是工作日。" : ""}</p>
          {checked && (
            <span className="copper-stamp" aria-hidden="true">
              已核对
            </span>
          )}
        </div>
      </div>
    </>
  );
}

const skills = [
  {
    pattern: /课件|演示|幻灯|ppt|汇报|培训/i,
    task: "做一份培训课件",
    name: "PPT Master",
    id: "hugohe3/ppt-master",
    why: "可以把培训材料转为可编辑的 PPTX。交付后，讲师还能自己调整图表和版式。",
  },
  {
    pattern: /表格|统计|成绩|数据|excel|xlsx/i,
    task: "统计学员成绩",
    name: "XLSX",
    id: "anthropics/skills · xlsx",
    why: "适合读取成绩表、按班级汇总并写入公式，方便后续替换原始数据。",
  },
  {
    pattern: /word|讲义|文档|通知|报告|docx/i,
    task: "整理 Word 讲义",
    name: "DOCX",
    id: "anthropics/skills · docx",
    why: "适合整理讲义的标题、段落和表格，输出可继续编辑的 Word 文件。",
  },
];
function Finder() {
  const [value, setValue] = useState<string>(skills[0].task);
  const [query, setQuery] = useState(value);
  const found = skills.find((skill) => skill.pattern.test(query));
  return (
    <>
      <div>
        <label className="kicker" htmlFor="task">
          工作需求　/　本地关键词匹配
        </label>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setQuery(value.trim());
          }}
        >
          <input
            id="task"
            placeholder="输入你想做的事"
            maxLength={100}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button className="ink-btn" disabled={!value.trim()}>
            查找
          </button>
        </form>
        <div className="examples">
          {skills.map((s) => (
            <button
              key={s.name}
              onClick={() => {
                setValue(s.task);
                setQuery(s.task);
              }}
            >
              {s.task}
            </button>
          ))}
        </div>
      </div>
      <div role="status">
        <span className="kicker">匹配结果　/　{query}</span>
        {found ? (
          <>
            <h4>{found.name}</h4>
            <p>{found.why}</p>
            <small>{found.id}</small>
          </>
        ) : (
          <>
            <h4>样例中未找到匹配项</h4>
            <p>试试课件、表格或 Word，更多任务可打开完整版「Skill 指北」。</p>
          </>
        )}
      </div>
    </>
  );
}
function Checkup() {
  const [choice, setChoice] = useState<"archive" | "keep" | null>(null);
  return (
    <>
      <div>
        <span className="kicker">体检报告　/　疑似重复</span>
        <h4>同一份课件工具装了两次</h4>
        <dl className="file-pair">
          <div>
            <dt>slides</dt>
            <dd>正在使用 · 12 次</dd>
          </div>
          <div>
            <dt>slides-copy</dt>
            <dd>近 30 天未使用</dd>
          </div>
        </dl>
      </div>
      <div>
        <span className="kicker">判断依据　/　内容相同</span>
        <h4>如何处理副本？</h4>
        <p>两个目录的文件内容一致，只有安装路径不同。可先暂存闲置副本，确认无影响后再清理。</p>
        <div className="examples">
          <button
            className="ink-btn"
            aria-pressed={choice === "archive"}
            onClick={() => setChoice("archive")}
          >
            暂存副本
          </button>
          <button aria-pressed={choice === "keep"} onClick={() => setChoice("keep")}>
            全部保留
          </button>
        </div>
        <div className="status-row">
          <p role="status">
            {choice === "archive"
              ? "模拟结果：保留 slides，副本移入暂存区。"
              : choice === "keep"
                ? "模拟结果：两个目录均保留。"
                : "演示不会扫描或更改本机文件。"}
          </p>
          {choice !== null && (
            <span key={choice} className="copper-stamp" aria-hidden="true">
              {choice === "archive" ? "已暂存" : "已保留"}
            </span>
          )}
        </div>
      </div>
    </>
  );
}

const previews = {
  doc2exam: { Preview: Exam, action: "核对一道题" },
  "dawson-skills-radar": { Preview: Finder, action: "试找一个 Skill" },
  "dawson-skill-checkup": { Preview: Checkup, action: "模拟一次体检" },
};
export function SampleDesk({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="projects">
      {Children.toArray(children).map((child, i) => {
        const { Preview, action } = previews[featured[i].id],
          open = active === i,
          id = "sample-" + featured[i].id;
        return (
          <Fragment key={id}>
            <div className="catalog-item">
              {child}
              <button
                className="try"
                aria-label={featured[i].title + (open ? "收起样例" : action)}
                aria-expanded={open}
                aria-controls={open ? id : undefined}
                onClick={() => {
                  setActive(open ? null : i);
                  if (!open)
                    requestAnimationFrame(() =>
                      document.getElementById(id)?.scrollIntoView({ block: "nearest" }),
                    );
                }}
              >
                <span>{open ? "收起样例" : action}</span>
                <span className="try-id">
                  {featured[i].en} {open ? "−" : "+"}
                </span>
              </button>
            </div>
            {open && (
              <section className="sample" id={id} aria-label={featured[i].title + "交互样例"}>
                <div className="sample-header">
                  <h3>{featured[i].title}</h3>
                  <small>互动演示</small>
                </div>
                <div className="sample-body">
                  <Preview />
                </div>
              </section>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
