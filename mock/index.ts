import Mock from 'mockjs'

const Random = Mock.Random

const techTitles = [
  'Vue3.5新特性深度解析', 'TypeScript高级类型体操实战', 'Vite8性能优化指南',
  '前端工程化最佳实践', '响应式原理源码剖析', '组件库设计思路',
  '微前端架构落地', 'WebAssembly入门到精通', 'GraphQL前端实践',
  'SSR服务端渲染', 'CSR vs SSR对比', '前端安全攻防',
  'PWA应用开发', 'WebGL可视化', '前端性能监控',
  'Git工作流规范', 'ESLint规则定制', 'Prettier格式化配置',
  'Husky代码校验', 'CI/CD自动化部署', 'Docker容器化部署',
  'K8s前端应用', 'Nginx配置优化', 'CDN加速策略',
  'HTTP缓存机制', 'TCP/IP协议详解', 'WebSocket实时通信',
  'SSE服务端推送', 'WebRTC音视频', 'FileReader文件处理',
  'Canvas画布渲染', 'SVG矢量图形', 'CSS变量妙用',
  'Tailwind CSS实践', 'UnoCSS原子化', 'PostCSS插件开发',
  'Babel编译原理', 'AST抽象语法树', 'Rollup打包优化',
  'Webpack5模块联邦', 'ESM模块系统', 'CommonJS规范',
  'React Hooks深入', 'Svelte框架初探', 'SolidJS性能王者',
  'Qwik可恢复架构', 'Next.js全栈开发', 'Nuxt3服务端',
  'Remix路由设计', 'Astro静态站点', 'Eleventy生成器',
  'Node.js集群', 'Deno运行时', 'Bun新势力',
  'NestJS企业级', 'Express中间件', 'Koa洋葱模型',
  'Fastify高性能', 'Prisma数据库', 'TypeORM映射',
  'MongoDB聚合', 'Redis缓存', 'MySQL索引优化',
  'PostgreSQL特性', 'GraphQL服务端', 'tRPC端到端',
  'Socket.IO集群', 'RabbitMQ消息', 'Kafka流处理',
  'Elasticsearch搜索', 'Serverless函数', '边缘计算',
  'Web3区块链', 'Ethers.js交互', 'IPFS分布式存储',
  'AI大模型前端集成', 'Copilot插件开发', '低代码平台',
  'Protobuf序列化', 'gRPC通信', 'OpenAPI规范',
  'JWT认证机制', 'OAuth2.0授权', 'SSO单点登录',
  'RBAC权限设计', '前端国际化', '无障碍访问',
  '单元测试Jest', 'E2E测试Playwright', '组件测试Cypress',
  'Storybook文档', 'Changeset版本管理', 'Monorepo架构',
  'Turborepo加速', 'Nx工作空间', 'Rust前端工具',
  'WASM图像处理', 'ServiceWorker离线', 'Workbox策略',
  'SharedWorker共享', 'BroadcastChannel通信', 'IndexedDB存储'
]

const authors = [
  '张三', '李四', '王五', '赵六', '陈七', '周八', '吴九', '郑十',
  '前端小王', '代码大神', '技术总监', '架构师', '全栈开发',
  'TS爱好者', 'Vue贡献者', 'React粉丝', '性能优化专家',
  '工程化达人', '开源爱好者', '技术博主', '校招面试官',
  '字节跳动', '阿里P7', '腾讯T3', '美团技术', '滴滴工程师'
]

export default [
  {
    url: '/api/login',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '登录成功',
        data: {
          token: Random.string(32),
          user: {
            id: Random.id(),
            username: '前端爱好者',
            avatar: Random.image('200x200', '#4FC08D', '#fff', 'Vue'),
            signature: '热爱前端，分享技术'
          }
        }
      }
    }
  },
  {
    url: '/api/banners',
    method: 'get',
    response: () => {
      const banners = []
      for (let i = 0; i < 5; i++) {
        banners.push({
          id: i + 1,
          title: techTitles[i],
          image: Random.image('750x400', Random.color(), '#fff', techTitles[i].substring(0, 8))
        })
      }
      return {
        code: 200,
        data: banners
      }
    }
  },
  {
    url: '/api/articles',
    method: 'get',
    response: ({ query }) => {
      const { page = 1, pageSize = 20 } = query
      const articles = []
      const total = 120
      
      for (let i = 0; i < pageSize; i++) {
        const idx = (page - 1) * pageSize + i
        if (idx >= total) break
        articles.push({
          id: idx + 1,
          title: techTitles[idx % techTitles.length] + (idx > techTitles.length ? ` - 第${Math.ceil(idx / techTitles.length)}篇` : ''),
          image: Random.image(`300x${180 + Random.integer(0, 12) * 10}`, Random.color(), '#fff', Random.cword(4, 6)),
          author: authors[Random.integer(0, authors.length - 1)],
          likes: Random.integer(10, 9999),
          isLiked: false
        })
      }
      
      return {
        code: 200,
        data: {
          list: articles,
          total,
          page: Number(page),
          pageSize: Number(pageSize)
        }
      }
    }
  },
  {
    url: '/api/user/info',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          id: Random.id(),
          username: '前端爱好者',
          avatar: Random.image('200x200', '#4FC08D', '#fff', 'Vue'),
          signature: '热爱前端，分享技术，每天进步一点点',
          email: 'frontend@example.com',
          phone: '138****8888',
          joinDate: '2024-01-15',
          articles: 28,
          followers: 1256,
          following: 89
        }
      }
    }
  },
  {
    url: '/api/privacy',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          title: '隐私政策',
          content: `
## 隐私政策
更新日期：2025年1月1日

### 1. 信息收集
我们收集您在使用本服务时主动提供的信息，包括但不限于用户名、头像、个人签名等。

### 2. 信息使用
收集的信息用于：
- 提供和改进我们的服务
- 用户身份验证
- 个性化内容推荐

### 3. 信息共享
我们不会出售您的个人信息。仅在以下情况下共享：
- 获得您的明确同意
- 法律法规要求
- 保护我们的合法权益

### 4. 信息安全
我们采用行业标准的安全措施保护您的信息，包括加密存储、访问控制等。

### 5. 您的权利
您有权：
- 访问和查看您的个人信息
- 请求更正不准确的信息
- 请求删除您的账户信息

### 6. 联系我们
如有隐私相关问题，请通过以下方式联系：
邮箱：privacy@techshare.com
电话：400-888-8888

### 7. 更新说明
我们可能会不时更新本隐私政策。重大变更时，我们会通过应用内通知方式告知您。
          `
        }
      }
    }
  }
]
