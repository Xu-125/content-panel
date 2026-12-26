# 豆包工作 对外传播案例

## 应用概述

「豆包工作 对外传播案例」集中展示豆包工作的对外传播内容，包括微信公众号图文和微信视频号视频，方便内部同事浏览、查找与互动。同一主题归为一条内容，发布主题图文+视频联动展示。

## 设计方向

- 风格：白底黑字浅蓝选框风格，白色侧栏 + 顶部Banner横幅 + 瀑布流卡片，整体以Banner「AI时代，我们都用豆包工作」为视觉锚点
- 主色：浅蓝（primary: hsl(215 100% 48%)），仅用于选中态、焦点环、少量操作强调
- 背景：近白（hsl(0 0% 99%)），大面积留白，无渐变
- 文字：近黑（hsl(0 0% 4%)），标题粗体
- 布局：桌面端左侧固定导航栏 + 右侧主内容区；移动端导航收起为抽屉
- 品牌Logo：黑字组合标（侧栏）、图形标（favicon/头部），现有Logo保持不变
- Banner：顶部横幅，白底，按原始比例完整显示，不拉伸不裁切；右侧四个二维码必须完整可见
- 瀑布流：图文卡片2.35:1横版、视频卡片3:4竖版，同宽不同高；视频封面叠加播放标识
- 卡片：白底 + 细灰边 + 极轻阴影 + 圆角12px；hover 浅蓝边 + 阴影略加深
- 分类标签：统一黑白灰/浅蓝语系，禁用彩虹彩色
- 选中态语言：浅蓝细线选框 + 浅蓝底（hsl(215 100% 96%)），不用实心色块
- 信息密度：偏疏朗，卡片不显示简介行/日期/平台行
- 响应式：桌面3列→平板2列→移动单列（CSS columns 瀑布流）
- 禁用：深蓝渐变、紫色、玻璃面板、浮夸3D装饰、重阴影

## 分类（固定 6 类，支持多选）

1. KOL 分享 (kol)
2. 客户用例 (customer)
3. 产品更新 (product)
4. 职业用法 (career)
5. 使用教程 (tutorial)
6. 其他 (other)

图文记录均为单分类，视频记录可多分类（如「职业用法 + 使用教程」双标）。

## 数据模型

### content（内容条目）
- id, title, summary, category(JSONB string[] 多分类), cover_url
- social_links: JSONB [{ platform, url }]（多平台链接）
- doc_links: JSONB [{ title, url }]（多飞书文档链接）
- publish_date: date
- like_count: integer
- media_type: varchar(20) — 'image'（图文）/ 'video'（视频），默认 image
- 审计列 _created_at, _created_by, _updated_at, _updated_by

### content_like（点赞记录）
- id, content_id, user_id
- 唯一约束 (content_id, user_id)
- 审计列

### submission（投稿/分享内容）
- id, title, category, summary, cover_url
- social_links JSONB, doc_links JSONB
- submit_type: document / interview（区分提交文档 / 留下方向待采访）
- contact_name, contact_info, interview_preference 存于 summary 尾部（便于复用现有字段）
- submitter user_profile
- status: pending / approved / rejected
- 审计列

## 技术架构

- 前端：React + Tailwind + shadcn/ui
- 后端：NestJS + Drizzle ORM + Postgres
- 首页内容区标题：「更新」，不显示发布数量
- 排序：按发布日期倒序
- 搜索：按标题模糊匹配
- 筛选：左侧分类导航 + 全部；顶部全部/图文/视频媒体类型筛选
- 点赞：登录用户可点赞，支持取消点赞，即时计数更新
- 分享表单：弹窗二选一（提交文档 / 留下方向待采访），提交后存 submission 表，状态 pending
- 内容卡片：整卡点击跳转社媒链接（新标签打开）；底部「查看推文」跳社媒、「原稿」跳飞书文档；无社媒时不回退飞书；点赞按钮阻止冒泡不触发跳转
- 封面：object-contain 完整显示、留白自适应，不做强制裁切；跨域防盗链时 referrerPolicy=no-referrer + onError 兜底
- 封面资产：全部 167 条封面已本地化到 `client/src/assets/`（图文 article-covers、视频 video-covers），数据库 cover_url 一律 `/assets/...` 本地路径，禁止再直引微信 mmbiz CDN；ContentCard 用 import 映射表 resolveCoverUrl 解析本地资源
- 卡片标题：逐字使用源标题，不做改写或追加；不展示传播数据、不显示简介行/日期/平台
- 发布主题关联：首页全部/产品更新筛选时，「豆包工作，正式发布」图文+视频在顶部组成发布主题推荐区，其余列表正常瀑布流
- Admin 管理页：标题可编辑、分类支持多选编辑、文档链接可编辑、媒体类型列展示

## 权限模型

### 公开访问（匿名可用）
- 首页内容列表、搜索、分类筛选、卡片跳转：免登录
- /share 投稿页及投稿提交：免登录
- 内容详情读取：免登录
- `GET /api/content/admin/me` 管理员状态查询：公开，未登录直接返回 `{isAdmin:false}`（不能加 @NeedLogin，否则匿名 401 带 x-login-url 会被平台拦截器自动跳 /login）

### 登录用户可用
- 点赞 / 取消点赞：需登录（@NeedLogin），不需管理员

### 管理员白名单（唯一管理员）
- 判定依据：服务端 `AdminService.isAdmin(userId)`，同时校验 userId 白名单和邮箱白名单
- userId 白名单来源：环境变量 `ADMIN_USER_IDS`（逗号分隔）+ 服务端配置文件 `server/config/admin.config.ts` 兜底
- 邮箱白名单来源：环境变量 `ADMIN_EMAILS`（逗号分隔）+ 服务端配置文件兜底；邮箱验证通过飞书 OAuth2 连接 + 通讯录 API 实现，无飞书连接时邮箱白名单不生效
- 管理员判定完全在服务端，不依赖客户端传入参数、URL 或 localStorage
- 前端 `useAdminStatus` hook 直接调用 `GET /api/content/admin/me` 判断，不依赖本地用户信息
- 保护范围（均为 `@NeedLogin()` → `AdminGuard`）：
  - `GET /api/content/admin` — 管理列表（匿名 401、非管理员 403）
  - `PATCH /api/content/admin/:id` — 更新内容（标题/分类/文档链接/媒体类型）
  - `POST /api/content/admin/migrate` — 数据迁移
  - 全部 `/api/debug/*` 接口
- 注意：`GET /api/content/admin/me` 不在保护范围（见公开访问），仅返回布尔状态，不泄露管理数据
- 守卫链路：`@NeedLogin()` → `AdminGuard`（注入 AdminService）
  - 匿名访问受保护接口 → 401（由 NeedLogin 拦截）
  - 已登录非管理员 → 403
- 前端公共布局（Sidebar）禁止挂载即调用需登录接口或 useCurrentUserProfile，避免匿名态触发登录跳转
- 前端：Sidebar 管理入口和 /admin 页守卫均基于 `useAdminStatus` hook
- 非管理员访问 /admin 显示 403 页，仅展示「无管理员权限」文案与返回首页按钮，不显示用户 ID 等技术信息

