# 项目记忆

## 匿名访问被自动跳转 /login（Page not found）

- 现象：应用分享设置已是 Public + userNeedLogin=false，但匿名打开首页数秒后被平台重定向到 `/login`，应用无此路由故渲染 NotFound；本地裸 curl 打 API 报 403「csrf token not found」是缺 CSRF token 的假象，不是真因。
- 根因：公共布局 `Layout` 全局挂载 `Sidebar`，Sidebar 匿名态无条件发起登录态请求——裸调 `useCurrentUserProfile()`（返回值未使用）和 `useAdminStatus()` 打的 `GET /api/content/admin/me`（当时带 `@NeedLogin`）。后者匿名返回 401 + `x-login-url`，平台 axios 拦截器据此自动跳 `/login`。
- 修复：① `admin/me` 改为公开接口（去掉 `@NeedLogin`/`AdminGuard`），未登录直接返回 `{isAdmin:false}`，真正的管理数据接口仍由 AdminGuard 保护（匿名 401、非管理员 403）；② 删除 Sidebar 里未使用的 `useCurrentUserProfile()` 裸调。规则：公共布局禁止挂载即调需登录接口。

## 封面资产管理

- 全部 content 封面必须本地化到 `client/src/assets/{article-covers,video-covers}`，DB `cover_url` 一律 `/assets/...`，禁止直引微信 mmbiz CDN（防盗链 + 不持久）。
- ContentCard.tsx 用 import + `articleCoverMap`/`videoCoverMap` 映射表，`resolveCoverUrl()` 按本地路径 token 解析；新增封面需同时放文件、加 import、加映射、UPDATE DB 四处一致。
- 卡片封面比例是冻结约定（图文2.35:1、视频3:4），竖版贴图不改自适应，详见 [topics/cover-aspect-ratio.md](topics/cover-aspect-ratio.md)。
