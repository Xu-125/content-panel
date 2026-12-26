# 对外传播内容面板

豆包工作 对外传播案例的内容面板。

集中展示豆包工作的对外传播内容：微信公众号图文与微信视频号视频，同一主题归为一条、图文与视频联动展示。本仓库是该应用的源码与封面资源存档。

## 在线浏览

对外展示页（GitHub Pages，可直接分享）：https://xu-125.github.io/content-panel/

页面为 167 条内容的静态快照，按图文/视频与分类筛选，点击卡片跳转原文或原视频。封面使用 `assets-web/` 下的轻量缩略图（167 张，合计 17MB），原始封面仍在 `client/src/assets/`。

## 当前规模

| 项目 | 数量 |
| --- | --- |
| 内容条目 | 167 条（图文 103 / 视频 64） |
| 图文封面 `client/src/assets/article-covers/` | 103 张 |
| 视频封面 `client/src/assets/video-covers/` | 64 张 |
| 品牌素材（logo / banner） | 5 个 |
| 源码文件合计 | 460 个 |

## 技术栈

- 前端：React + TypeScript + Vite + Tailwind CSS
- 后端：NestJS
- 数据：内容条目通过飞书多维表格能力（`feishu_bitable_main_table_read_5`）实时读取，点赞等互动数据存本地表

## 目录结构

```
client/                 前端应用
  src/components/       卡片、布局、分享等组件（封面映射见 ContentCard.tsx）
  src/assets/           封面与品牌素材（article-covers / video-covers / logos / banner）
  src/pages/            首页、详情分享页、管理页
server/                 后端（modules/content 为内容读取与聚合）
  database/schema.ts    数据表结构
shared/                 前后端共享类型
baseline/               历史内容基线快照（2026-11-04）
scripts/                构建与开发脚本
AGENTS.md               协作与实现约定
```

## 本地运行

```bash
npm install
npm run dev          # 前后端同时启动
npm run build        # 生产构建
npm run type:check   # 类型检查
```

依赖内部脚手架与飞书多维表格能力，需在具备相应环境的机器上运行。

## 封面资源规范

- 封面一律本地化存放在 `client/src/assets/`，数据库中 `cover_url` 为 `/assets/...` 本地路径，不直引微信 CDN。
- `ContentCard.tsx` 内的 import 映射表 + `resolveCoverUrl` 负责把路径解析到本地资源。
- 新增条目须同时提供公开页真实封面、发布日期与作品链接；内部排期稿、交付原稿、二维码入口卡不作为作品封面。

## 数据说明

本仓库只保存代码与封面素材，**不包含 167 条内容数据本身**——条目从飞书多维表格实时读取。需要离线存档时可按批次导出 JSON 快照另存。

## 更新记录

- 2026-12-15：新增 36 条（15 图文 + 21 视频），总量 131 → 167，封面同步本地化。
- 2026-12-05：新增 20 条，总量 111 → 131。
- 2026-11-26：新增 22 条，总量 89 → 111。
