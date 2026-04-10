# 前端技术分享移动端项目

这是一个基于 Vue3.5 + Vite6 + Vant4 + Pinia + TypeScript + UnoCSS + Mock 构建的前端技术分享移动端 H5 项目。

## 技术栈

- **Vue 3.5** - 渐进式 JavaScript 框架
- **Vite 6** - 下一代前端构建工具
- **Vant 4** - 移动端 Vue 组件库
- **Pinia** - Vue 状态管理库
- **TypeScript** - JavaScript 的超集，提供类型支持
- **UnoCSS** - 即时原子化 CSS 引擎
- **Mock.js + vite-plugin-mock** - 模拟数据生成与拦截

## 项目功能

### 登录页面
- 完整的登录表单
- 任意账号密码均可登录成功
- 登录状态持久化

### 首页
- 主题切换按钮（深色/浅色模式）
- 轮播图展示热门文章
- 热门文章列表展示
- 技术标签展示

### 推荐页面
- 瀑布流布局展示技术文章
- 100+ 条 Mock 数据
- 点赞交互功能
- 无限滚动加载

### 个人中心
- 用户头像、用户名、个性签名展示
- 个人信息详情页
- 隐私政策页面
- 退出登录（二次确认）

## 项目结构

```
vue3-mobile/
├── mock/                  # Mock 数据配置
│   ├── data.ts           # 数据生成函数
│   └── index.ts          # Mock 接口配置
├── src/
│   ├── api/              # API 接口封装
│   ├── layouts/          # 布局组件
│   ├── router/           # 路由配置
│   ├── stores/           # Pinia 状态管理
│   ├── types/            # TypeScript 类型定义
│   └── views/            # 页面组件
│       ├── home/         # 首页
│       ├── login/        # 登录页
│       ├── profile/      # 个人中心
│       └── recommend/    # 推荐页
├── Dockerfile            # Docker 构建文件
├── nginx.conf            # Nginx 配置
├── package.json          # 项目依赖
├── tsconfig.json         # TypeScript 配置
├── uno.config.ts         # UnoCSS 配置
└── vite.config.ts        # Vite 配置
```

## 使用 NPM 运行项目

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

项目将在 http://localhost:3000 启动

### 类型检查

```bash
npm run typecheck
```

### 生产构建

```bash
npm run build
```

构建产物将生成在 `dist` 目录

### 预览生产构建

```bash
npm run preview
```

## 使用 Docker 运行项目

### 构建 Docker 镜像

```bash
docker build -t vue3-mobile .
```

### 运行 Docker 容器

```bash
docker run -d -p 80:80 --name vue3-mobile-app vue3-mobile
```

项目将在 http://localhost 启动

### 停止并删除容器

```bash
docker stop vue3-mobile-app
docker rm vue3-mobile-app
```

## 注意事项

1. 本项目所有数据均为 Mock 生成，无需后端服务
2. 登录功能支持任意账号密码
3. Mock 数据包含 100+ 条技术文章
4. 支持深色/浅色主题切换
5. 响应式设计，适配移动端设备

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88
