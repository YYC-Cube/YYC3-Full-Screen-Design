# YYC3-Full-Screen-Design — YYC3-Full-Screen-Design

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Full-Screen-Design/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Full-Screen-Design/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested%20with-Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-74%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

Dailytrack 学生学习任务追踪应用全屏高保真原型：从 splash / 登录注册到任务首页、添加任务、任务详情与个人主页的完整移动端旅程。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **8 个全屏页面**：splash → login / register → home → tasks → add → details → profile 完整旅程
- **学科任务管理**：Mathematics / Physics / Computer Science / English 四类学科，Low / Medium / High 三级优先级
- **任务 CRUD**：内置任务表单（标题、学科、描述、截止日期、优先级），含到期日本地化展示（en-GB 格式）
- **状态色彩系统**：优先级标签配色（High 红 / Medium 橙 / Low 绿）与品牌紫色（brand / lilac）设计令牌
- **零依赖自绘图标**：`paths` 常量表驱动的 20+ 枚 SVG path 图标，内置品牌标识与学习主题插画（StudyArt SVG）

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["main.tsx"] --> B["App.tsx<br/>Screen 状态机"]
    B --> C["Icon 组件<br/>SVG path 表"]
    B --> D["Task 数据模型<br/>学科 / 优先级 / 截止日"]
    B --> E["8 个全屏页面<br/>splash → profile"]
```

| 模块 | 职责 |
| --- | --- |
| `src/main.tsx` | React 应用入口，挂载至 `#root` |
| `src/App.tsx` | 单文件原型：Screen 状态机、Task 模型、Icon / Brand / StudyArt 组件、8 个全屏页面 |
| `src/index.css` | Tailwind CSS 4 全局样式与设计令牌 |
| `tests/smoke.test.ts` | 基线冒烟测试：入口挂载点与包名校验 |

## Security / Privacy

- 纯前端静态原型：无后端、无账号体系、无网络上传，任务数据仅存在于浏览器内存
- 不采集任何个人数据
- 见 [SECURITY.md](SECURITY.md) 了解安全政策

## Documentation

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-full-screen-design/README.md) · [架构说明](./docs/yyc3-full-screen-design/yyc3-full-screen-design-架构说明.md) · [快速开始与构建测试](./docs/yyc3-full-screen-design/yyc3-full-screen-design-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-full-screen-design/yyc3-full-screen-design-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| Document | Description |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

## 中文

# YYC3-Full-Screen-Design

Dailytrack 学生学习任务追踪应用全屏高保真原型（YYC³ Family 成员）：以 React 19 + Vite 8 + Tailwind CSS 4 构建的移动端全屏交互原型，紫色品牌视觉，覆盖任务管理的完整用户旅程。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **8 个全屏页面**：splash（启动页）→ login / register（登录注册）→ home（首页）→ tasks（任务列表）→ add（添加任务）→ details（任务详情）→ profile（个人主页）
- **学科任务模型**：Mathematics / Physics / Computer Science / English 四学科，Low / Medium / High 三级优先级，含标题、描述、截止日期与完成状态
- **任务增删改查**：表单校验、到期日展示（`readableDate`，en-GB 格式）、逾期任务（如 Revise English Grammar）呈现
- **设计系统**：brand / lilac 品牌色令牌、优先级彩色标签、统一圆角面板与按钮样式常量
- **自绘 SVG 资产**：path 表驱动的图标系统与内嵌学习主题插画，零外部图标依赖

## 快速开始

```bash
pnpm install        # 安装依赖
pnpm run dev        # 本地开发服务器
pnpm exec tsc --noEmit  # 类型检查
pnpm run test       # Vitest 冒烟测试
pnpm run build      # 生产构建
```

## 架构

| 模块 | 职责 |
| --- | --- |
| `src/main.tsx` | React 应用入口，挂载至 index.html 的 `#root` |
| `src/App.tsx` | 原型核心：Screen 状态机、Task 模型、Icon / Brand / StudyArt、8 个全屏页面 |
| `src/index.css` | Tailwind CSS 4 全局样式 |
| `tests/smoke.test.ts` | 基线冒烟测试 |

## 安全与隐私

- 纯前端静态原型，无后端服务与账号体系
- 所有任务数据仅存在于浏览器内存，不上传、不追踪
- 安全问题请遵循 [SECURITY.md](SECURITY.md) 私下报告，勿公开提 issue

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

<a id="english"></a>

## English

# YYC3-Full-Screen-Design

Dailytrack full-screen high-fidelity prototype of a student study-task tracker (YYC³ Family member): a mobile full-screen interactive prototype built with React 19 + Vite 8 + Tailwind CSS 4, covering the complete task-management journey.

## Features

- **8 full-screen pages**: splash → login / register → home → tasks → add → details → profile
- **Subject-based task model**: Mathematics / Physics / Computer Science / English subjects, Low / Medium / High priorities, with title, description, due date and completion state
- **Task CRUD**: form handling, human-readable due dates (`readableDate`, en-GB format), overdue task presentation
- **Design system**: brand / lilac color tokens, priority color tags, unified rounded panels and button style constants
- **Hand-drawn SVG assets**: path-table-driven icon system and embedded study-themed illustration, zero external icon dependencies

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

| Module | Responsibility |
| --- | --- |
| `src/main.tsx` | React entry, mounts to `#root` in index.html |
| `src/App.tsx` | Prototype core: Screen state machine, Task model, Icon / Brand / StudyArt, 8 full-screen pages |
| `src/index.css` | Tailwind CSS 4 global styles |
| `tests/smoke.test.ts` | Baseline smoke test |

## Security / Privacy

- Static front-end prototype: no backend, no accounts, no network uploads
- All task data lives in browser memory only
- Follow [SECURITY.md](SECURITY.md) to report issues privately

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
