# 前端技术分享平台

一个基于 Vue 3.5 + Vite 8 + Vant 4 + Pinia + TypeScript 开发的移动端前端技术分享应用。

## 技术栈

- **Vue 3.5** - 渐进式 JavaScript 框架
- **Vite 6** - 下一代前端构建工具
- **Vant 4** - 轻量、可靠的移动端 Vue 组件库
- **Pinia** - Vue 官方推荐的状态管理库
- **TypeScript** - JavaScript 的超集，添加了类型系统
- **Vue Router 4** - Vue.js 官方路由管理器
- **MockJS** - 模拟数据生成器
- **Axios** - 基于 Promise 的 HTTP 客户端

## 功能特性

- 用户登录（任意账号密码均可登录）
- 首页展示：主题切换、热门文章轮播、技术分类、最新动态、推荐作者、精选专栏
- 推荐页面：瀑布流展示 120+ 条技术文章，支持点赞交互
- 个人中心：头像展示、用户信息、隐私政策、退出登录
- 深色/浅色主题切换
- 完整的 Mock 数据支持，无需后端即可运行

## 项目结构

```
vue3-tech-share/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口
│   ├── components/        # 公共组件
│   ├── mock/              # Mock 数据
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   ├── views/             # 页面视图
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── Dockerfile             # Docker 配置文件
├── index.html             # HTML 模板
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript 配置
└── vite.config.ts         # Vite 配置
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 方式一：使用 npm 运行

#### 1. 安装依赖

```bash
npm install
```

#### 2. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

#### 3. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录

#### 4. 预览生产构建

```bash
npm run preview
```

### 方式二：使用 Docker 运行

#### 1. 构建 Docker 镜像

```bash
docker build -t vue3-tech-share .
```

#### 2. 运行 Docker 容器

```bash
docker run -d -p 8080:80 --name vue3-tech-share vue3-tech-share
```

应用将在 http://localhost:8080 启动

#### 3. 停止容器

```bash
docker stop vue3-tech-share
```

#### 4. 删除容器

```bash
docker rm vue3-tech-share
```

## 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# TypeScript 类型检查
npm run typecheck
```

## 页面说明

### 登录页 (/login)
- 输入任意账号密码即可登录成功
- 登录后会跳转到首页

### 首页 (/home)
- 顶部主题切换按钮（深色/浅色模式）
- 热门文章轮播图（5篇文章）
- 技术分类快捷入口
- 最新动态列表
- 推荐作者
- 精选专栏

### 推荐页 (/recommend)
- 瀑布流布局展示技术文章
- 120+ 条 Mock 数据
- 文章包含：封面图、标题、作者、点赞数
- 点赞交互（点击变实心红色）
- 滚动加载更多

### 个人中心 (/profile)
- 用户头像、昵称、个性签名
- 功能菜单：个人信息、隐私政策、退出登录
- 退出登录二次确认

### 个人信息页 (/user-info)
- 展示用户详细信息
- 仅查看，暂不支持修改

### 隐私政策页 (/privacy)
- 展示隐私政策内容
- Markdown 格式渲染

## 数据模拟

项目使用 MockJS 模拟所有接口数据，包括：

- 登录接口
- 热门文章列表（5条）
- 推荐文章列表（120+条）
- 用户信息
- 隐私政策内容

所有数据均为随机生成，每次刷新可能不同。

## 浏览器支持

- Chrome >= 90
- Firefox >= 88
- Safari >= 14
- Edge >= 90

## 许可证

MIT License
