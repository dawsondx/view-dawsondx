<!-- AUTO-GENERATED from AGENTS.md — do not edit directly.
     Run `bash scripts/sync-agent-rules.sh` to regenerate. -->

---
description: Project conventions for Dawson's portfolio
alwaysApply: true
---
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Dawson 个人作品集

本站是 view.dawsondx.top 的单页静态站。使用 Next.js 16 App Router、React 19、TypeScript、Tailwind CSS 4、GSAP 和 Three.js。维护入口见仓库根目录的 `README.md`。

## 开发与验收

- 使用 Node.js 24 和 npm，在仓库根目录执行 `npm ci`、`npm run dev`。
- 交付前运行 `npm run check`，依次检查 ESLint、类型和静态构建。涉及页面时检查桌面、移动端和减少动态效果模式下的相关交互。
- 保持 `next.config.ts` 的静态导出方式。Pages 上传 `out/`，保留 `public/CNAME` 和 `public/.nojekyll`。计数 Worker 独立部署，见 `docs/analytics-setup.md`。

## 修改边界

- 页面结构以 `src/app/page.tsx` 为准。调整区块顺序或类名时，同步核对导航锚点和 `src/components/common/SiteMotion.tsx` 中的滚动目标。
- 站点文案和链接优先维护 `src/data/personal.ts`。变更身份时核对首屏、页脚、页面元数据和分享图。项目描述里提到的技术栈只属于对应产品。
- TypeScript 严格模式，禁用 `any`。组件用 PascalCase 和具名导出，框架约定的默认导出除外。工具函数用 camelCase，缩进两空格。
- 遵循现有组件类名和 `src/app/globals.css`，可用 Tailwind 工具类，避免内联样式。保留键盘访问、移动端适配和减少动态效果支持。首屏粒子是可选增强，无 WebGL 时保持图文可读。
- `public/` 只放需要公开发布的文件。临时材料放忽略的 `temp/`，不提交依赖、构建产物或密钥。
- 若使用 Claude Code 团队，每人使用独立工作树和分支，由主任务统一合并并处理冲突。
- 修改本文件后运行 `bash scripts/sync-agent-rules.sh`，一并更新生成的规则。Windows 可用 Git Bash。
