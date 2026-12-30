# Dawson · 个人作品集

[view.dawsondx.top](https://view.dawsondx.top/) 是「Dawson聊AI提效」主理人、AI FDE Dawson 的个人主页。站点展示精选作品、企业 AI 工作流案例、独立开发产品、知识库和合作方式。

## 本地开发

使用 Node.js 24 和 npm，在仓库根目录运行以下命令。

```bash
npm ci
npm run dev
```

默认访问 [localhost:3000](http://localhost:3000)，端口被占用时以终端输出为准。提交前运行 `npm run check`，依次执行 `npm run lint`、`npm run typecheck` 和 `npm run build`。

## 从哪里改

首页由 Next.js 16 App Router、React 19 和 TypeScript 构建。区块顺序见 [page.tsx](src/app/page.tsx)，大部分内容集中在 [personal.ts](src/data/personal.ts)。

| 要改的内容 | 维护位置 |
| --- | --- |
| 身份、标题和分享预览 | `siteConfig.title`、`hero`、[首屏](src/components/HeroSection.tsx)、[页面元数据](src/app/layout.tsx) 和 [分享图](public/seo/og.png) |
| AI 作品 | `products` 维护全部产品。用 `featured` 指定首页精选、摘要和主链接标签，封面按产品 ID 对应 [ProductCovers](src/components/icons/ProductCovers.tsx)。样例按同一 ID 配置于 [SampleDesk](src/components/SampleDesk.tsx)，仅在浏览器内演示预设数据，不调用模型或扫描设备。其余产品自动列入「其他作品」。 |
| 知识库与 Office 教学 | `resources.knowledgeBases`、`about`、`portfolio.cases` 和 `portfolio.pdfHref`。[LessonBook](src/components/LessonBook.tsx) 中的 PPT 示例取自公开作品集第 12、8、10 页，图片与页面旁的设计解读分开维护。数据变动时同步核对首屏 `hero.proof`。 |
| 服务、企业案例和经历 | `services`、`enterpriseCases`、`about.story`、`credentials` 和 `skills` |
| 联系方式和备案 | `siteConfig`、`contactRows`、`resources.collaborate`、`resources.channels`、`beian` 和 [公开资源](public/) |
| 样式和动效 | [全局样式](src/app/globals.css) 控制布局和封面动画，[SiteMotion](src/components/common/SiteMotion.tsx) 用 GSAP 控制滚动。[GoldDust](src/components/common/GoldDust.tsx) 按需加载 Three.js，关闭动效或无法使用 WebGL 2 时显示静态背景。 |

## 构建与发布

[Next.js 配置](next.config.ts) 启用静态导出。运行 `npm run build` 后，完整站点位于 `out/`。部署前可检查 `out/index.html`、`out/CNAME`、`out/.nojekyll` 和 `out/seo/og.png`。

- [CI](.github/workflows/ci.yml) 检查推送到 `main` 的提交和目标为 `main` 的 PR。
- [GitHub Pages](.github/workflows/deploy.yml) 在推送到 `main` 或手动触发时独立构建并上传 `out/`。确认发布时核对部署任务的提交号和线上页面。
- Cloudflare Web Analytics 脚本随首页导出。可选的页脚计数器需要单独部署 Worker 和 D1，见 [访问统计说明](docs/analytics-setup.md)。

[更新记录](CHANGELOG.md) · 项目骨架源自 [AI Website Cloner Template](https://github.com/JCodesMore/ai-website-cloner-template)，代码沿用 [MIT 许可](LICENSE)。
