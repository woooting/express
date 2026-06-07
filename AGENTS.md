# 项目技术栈

## 运行时
- **Node.js** — 服务端运行环境

## 核心依赖
- **Express 5** — Web 服务框架
- **Socket.IO 4** — WebSocket 实时双向通信
- **Zod** — 请求参数校验，TypeScript 类型推导

## 开发工具
- **TypeScript 6** — 类型安全的 JavaScript 超集
- **ts-node** — 直接运行 TypeScript 文件，无需预编译

## 项目结构
```
src/
  index.ts    — 服务入口（Express + Socket.IO）
dist/         — 编译产物
```

## 可用命令
- `npm run dev` — 开发模式，ts-node 热启动
- `npm run build` — 编译 TypeScript
- `npm start` — 生产模式，运行编译产物

## 注意事项
- `@types/socket.io` 已废弃，Socket.IO 4 自带类型定义，无需额外安装类型包
- Express 5 与 4 的 API 有部分差异，查阅文档时注意版本
