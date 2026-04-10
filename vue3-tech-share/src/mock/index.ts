import Mock from 'mockjs'
import type { Article, HotArticle, User } from '@/types'

// 文章标题模板
const titleTemplates = [
  '深入理解{tech}原理与实践',
  '{tech}性能优化技巧总结',
  '从零开始学习{tech}',
  '{tech}最佳实践指南',
  '前端{tech}开发实战',
  '{tech}源码解析系列',
  '如何使用{tech}构建大型应用',
  '{tech}新特性详解',
  '{tech}常见问题解决方案',
  '前端工程师必知的{tech}知识',
  '{tech}与{tech2}对比分析',
  '基于{tech}的项目架构设计',
  '{tech}调试技巧分享',
  '移动端{tech}适配方案',
  '{tech}单元测试实践',
  '前端{tech}安全指南',
  '{tech}组件库封装思路',
  '使用{tech}实现{feature}',
  '{tech}状态管理方案',
  '前端{tech}工程化实践',
]

const techs = [
  'Vue3', 'React', 'TypeScript', 'Vite', 'Webpack', 'Node.js',
  'Pinia', 'Vuex', 'React Hooks', 'Next.js', 'Nuxt.js', 'TailwindCSS',
  'Element Plus', 'Ant Design', 'ECharts', 'Axios', 'ES6+',
  'JavaScript', 'CSS3', 'HTML5', 'WebSocket', 'GraphQL',
  'Docker', 'Git', 'Jest', 'Cypress', 'VitePress',
]

const features = [
  '权限管理', '数据可视化', '表单验证', '文件上传', '实时通讯',
  '懒加载', '虚拟列表', '拖拽排序', '富文本编辑', '二维码生成',
]

const authors = [
  '张三', '李四', '王五', '赵六', '前端小王子', '代码工匠',
  '全栈工程师', 'Vue爱好者', 'React达人', 'TypeScript布道者',
  '前端架构师', '开源贡献者', '技术博主', '编程新手', '资深开发者',
  '前端一姐', '代码诗人', 'Bug猎人', '性能优化专家', 'UI工程师',
]

// 生成文章标题
function generateTitle(): string {
  const template = titleTemplates[Math.floor(Math.random() * titleTemplates.length)]
  const tech = techs[Math.floor(Math.random() * techs.length)]
  const tech2 = techs[Math.floor(Math.random() * techs.length)]
  const feature = features[Math.floor(Math.random() * features.length)]
  
  return template
    .replace('{tech}', tech)
    .replace('{tech2}', tech2)
    .replace('{feature}', feature)
}

// 生成Mock数据
export const mockData = {
  // 生成热门文章（轮播图用）
  hotArticles: Array.from({ length: 5 }, (_, i): HotArticle => ({
    id: Mock.Random.guid(),
    title: generateTitle(),
    cover: `https://picsum.photos/400/200?random=${i}`,
    summary: Mock.Random.cparagraph(2, 4),
  })),

  // 生成推荐文章（瀑布流用，100+条）
  articles: Array.from({ length: 120 }, (_, i): Article => {
    const width = 300
    const height = 200 + Math.floor(Math.random() * 200)
    return {
      id: Mock.Random.guid(),
      title: generateTitle(),
      cover: `https://picsum.photos/${width}/${height}?random=${i}`,
      author: authors[Math.floor(Math.random() * authors.length)],
      authorAvatar: `https://picsum.photos/50/50?random=author${i}`,
      likes: Mock.Random.integer(10, 9999),
      isLiked: false,
      createTime: Mock.Random.datetime('yyyy-MM-dd'),
    }
  }),

  // 当前用户信息
  currentUser: {
    id: Mock.Random.guid(),
    username: 'frontend_master',
    nickname: '前端技术达人',
    avatar: 'https://picsum.photos/100/100?random=avatar',
    bio: '热爱前端开发，专注于Vue/React生态，喜欢分享技术心得',
    email: 'frontend@example.com',
    phone: '138****8888',
    createTime: '2024-01-15',
  } as User,

  // 隐私政策
  privacyPolicy: `
# 隐私政策

## 1. 信息收集

我们可能会收集以下信息：
- 账户信息（用户名、邮箱等）
- 设备信息（设备型号、操作系统版本）
- 使用数据（浏览记录、点赞记录）

## 2. 信息使用

我们使用收集的信息用于：
- 提供和维护服务
- 改进用户体验
- 发送通知和更新

## 3. 信息保护

我们采取多种安全措施保护您的个人信息，包括数据加密、访问控制等。

## 4. Cookie使用

我们使用Cookie来改善用户体验，您可以选择禁用Cookie。

## 5. 第三方服务

我们可能使用第三方服务（如统计分析工具），这些服务可能收集部分信息。

## 6. 政策更新

我们可能会不时更新本隐私政策，更新后会通过应用内通知您。

## 7. 联系我们

如有任何问题，请联系：support@techshare.com
  `,
}

// 设置Mock拦截
Mock.setup({
  timeout: '300-600',
})

// 登录接口
Mock.mock('/api/login', 'post', () => {
  return {
    code: 200,
    message: '登录成功',
    data: {
      token: Mock.Random.string('lower', 32),
      user: mockData.currentUser,
    },
  }
})

// 获取热门文章
Mock.mock('/api/articles/hot', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: mockData.hotArticles,
  }
})

// 获取推荐文章列表
Mock.mock(/\/api\/articles\?page=\d+&size=\d+/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const size = parseInt(url.searchParams.get('size') || '10')
  
  const start = (page - 1) * size
  const end = start + size
  const list = mockData.articles.slice(start, end)
  
  return {
    code: 200,
    message: 'success',
    data: {
      list,
      total: mockData.articles.length,
      page,
      size,
    },
  }
})

// 点赞文章
Mock.mock('/api/articles/like', 'post', (options) => {
  const body = JSON.parse(options.body)
  const { id, isLiked } = body
  
  const article = mockData.articles.find(a => a.id === id)
  if (article) {
    article.isLiked = isLiked
    article.likes += isLiked ? 1 : -1
  }
  
  return {
    code: 200,
    message: 'success',
    data: { isLiked, likes: article?.likes || 0 },
  }
})

// 获取用户信息
Mock.mock('/api/user/info', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: mockData.currentUser,
  }
})

// 获取隐私政策
Mock.mock('/api/privacy', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: mockData.privacyPolicy,
  }
})

export default Mock
