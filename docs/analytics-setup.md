# 访问统计

两套统计独立运行。首页导出时包含 Cloudflare Web Analytics 脚本。页脚计数器默认关闭，部署静态站不会创建数据库或发布 Worker。

## Web Analytics 看板

[根布局](../src/app/layout.tsx) 已嵌入 Cloudflare 提供的脚本片段。更换站点时，在 Cloudflare 控制台获取对应域名的手动安装片段，替换原片段，避免重复插入。

运行 `npm run build` 后，在 `out/index.html` 中检查 `script` 标签的 `data-cf-beacon` 属性。发布后再查看浏览器网络请求和 Cloudflare 看板。构建中存在脚本只能证明页面包含该片段，浏览器拦截或网络问题仍可能影响上报。

## 可选的页脚计数器

[VisitCounter](../src/components/common/VisitCounter.tsx) 读取 [visitsApi](../src/data/analytics.ts)。空字符串会隐藏计数器并跳过请求。填写公开接口地址后，等待响应或请求失败时显示「—」。

[Worker](../worker/visits-worker.js) 每成功处理一次 GET 就把 D1 中的 `total` 加一，返回含数字字段 `count` 的 JSON。刷新、重复请求和接口测试都会计数。接口允许跨域访问，不能据此推算独立访客数，也不应要求它与看板数据一致。

### 首次启用

以下是可选的远端操作，需有对应 Cloudflare 账户的部署权限。先从仓库根目录进入 `worker/`，后续命令都在该目录执行。

```bash
cd worker
npx wrangler login
npx wrangler d1 create view-visits
```

已有数据库时跳过创建。将目标数据库的 ID 填入 [wrangler.toml](../worker/wrangler.toml) 的 `database_id`，保持绑定名 `DB`。确认账户和数据库无误后，执行 [建表脚本](../worker/schema.sql) 并发布 Worker。

```bash
npx wrangler d1 execute view-visits --remote --file=./schema.sql
npx wrangler deploy
```

1. 访问部署返回的地址，检查 `count` 是否为数字。再次访问应看到数值增长。
2. 将该地址填入 `src/data/analytics.ts` 的 `visitsApi`。前端产物公开可见，地址中不要包含凭据。
3. 回到仓库根目录运行 `npm run check`。按 [站点发布流程](../README.md#构建与发布) 发布后，在页脚核对显示和请求结果。

### 维护

修改 Worker 逻辑后，在 `worker/` 重新运行 `npx wrangler deploy`。要关闭前端计数，将 `visitsApi` 清空并重新发布静态站，已部署的 Worker 仍可被直接访问。

只查看总数时可在 `worker/` 执行以下查询，避免访问接口增加计数。

```bash
npx wrangler d1 execute view-visits --remote --command "SELECT count FROM visits WHERE id = 'total'"
```
