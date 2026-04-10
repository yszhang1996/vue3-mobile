# Vue3 移动端技术分享平台

## 技术栈

- **Vue 3.5** - 渐进式JavaScript框架
- **Vite 5** - 下一代前端构建工具
- **Vant 4** - 移动端UI组件库
- **Pinia** - Vue官方状态管理
- **TypeScript** - JavaScript类型超集
- **MockJS** - 数据模拟工具

## 功能特性

- ✅ 完整登录页面（任意账号密码均可登录）
- ✅ 底部导航栏（首页、推荐、个人中心）
- ✅ 首页主题切换（Dark/Light）
- ✅ 首页轮播图展示热门文章
- ✅ 推荐页瀑布流布局（120条技术文章数据）
- ✅ 文章点赞交互功能
- ✅ 个人中心页面（用户信息展示）
- ✅ 隐私政策页面
- ✅ 退出登录二次确认

## NPM 方式运行

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

项目将在 http://localhost:3000 启动

### 生产环境构建

```bash
npm run build
```

构建产物将输出到 `dist` 目录

### 预览构建产物

```bash
npm run preview
```

## Docker 方式运行

### 构建镜像

```bash
docker build -t vue3-mobile-tech-share .
```

### 运行容器

```bash
docker run -d -p 8080:80 --name tech-share vue3-mobile-tech-share
```

项目将在 http://localhost:8080 访问

### 停止并删除容器

```bash
docker stop tech-share && docker rm tech-share
```

## 项目结构

```
vue3-mobile/
├── mock/                  # Mock数据
│   └── index.ts
├── src/
│   ├── layouts/           # 布局组件
│   │   └── MainLayout.vue
│   ├── router/            # 路由配置
│   │   └── index.ts
│   ├── stores/            # Pinia状态管理
│   │   ├── user.ts
│   │   └── theme.ts
│   ├── styles/            # 全局样式
│   │   └── index.less
│   ├── types/             # TypeScript类型定义
│   │   └── index.ts
│   ├── views/             # 页面组件
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Profile/
│   │   └── Recommend/
│   ├── App.vue
│   └── main.ts
├── Dockerfile
├── nginx.conf
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
