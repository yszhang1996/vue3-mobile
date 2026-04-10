import Mock from 'mockjs'
import type { UserInfo, Article, BannerArticle, PrivacyPolicy } from '@/types'

const techKeywords = [
  'Vue3', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Webpack', 'Vite',
  'CSS3', 'HTML5', 'ES6', 'Promise', 'Async', '组件化', '响应式', '性能优化',
  '前端架构', '微前端', 'SSR', 'PWA', 'Canvas', 'SVG', 'WebGL', 'Three.js',
  '状态管理', 'Pinia', 'Redux', 'Vuex', '路由', 'HTTP', 'RESTful', 'GraphQL',
  '单元测试', 'E2E测试', 'CI/CD', 'Docker', 'Nginx', 'Git', '代码规范',
  '设计模式', '函数式编程', '响应式原理', '虚拟DOM', 'Diff算法', '懒加载',
  '防抖节流', '深拷贝', '闭包', '原型链', '事件循环', '垃圾回收',
  '跨域', 'WebSocket', 'Service Worker', 'IndexedDB', 'LocalStorage',
  'Flex布局', 'Grid布局', '动画', '过渡', '响应式设计', '移动端适配'
]

const articleTemplates = [
  '深入理解{keyword}的核心原理与实践',
  '{keyword}从入门到精通完全指南',
  '如何在实际项目中应用{keyword}',
  '{keyword}最佳实践与性能优化技巧',
  '详解{keyword}的底层实现机制',
  '{keyword}常见问题与解决方案汇总',
  '基于{keyword}构建高性能前端应用',
  '{keyword}在大型项目中的架构设计',
  '从零开始学习{keyword}完整教程',
  '{keyword}进阶技巧与实战案例分析',
  '掌握{keyword}的关键知识点总结',
  '{keyword}源码解析与原理剖析',
  '前端开发者必知的{keyword}知识',
  '{keyword}实战：从需求到实现',
  '如何优雅地使用{keyword}',
  '{keyword}踩坑记录与经验分享',
  '浅析{keyword}的设计思想',
  '{keyword}与现代前端开发',
  '一文读懂{keyword}的核心概念',
  '{keyword}性能调优实战指南'
]

const authors = [
  { name: '前端小王', id: 1 },
  { name: '技术达人', id: 2 },
  { name: '代码艺术家', id: 3 },
  { name: '全栈工程师', id: 4 },
  { name: 'Vue专家', id: 5 },
  { name: 'React爱好者', id: 6 },
  { name: 'Node大师', id: 7 },
  { name: 'CSS魔法师', id: 8 },
  { name: '性能优化师', id: 9 },
  { name: '架构师老李', id: 10 },
  { name: '前端小白', id: 11 },
  { name: '资深开发', id: 12 },
  { name: '技术布道者', id: 13 },
  { name: '开源贡献者', id: 14 },
  { name: '技术博主', id: 15 }
]

const signatures = [
  '代码改变世界，前端创造未来',
  '热爱技术，享受编程的乐趣',
  '用代码书写人生，用技术改变世界',
  '前端开发，让界面更美好',
  '追求极致的用户体验',
  '技术无止境，学习不停步',
  '专注前端，深耕技术',
  '用技术创造价值',
  '前端工程师，终身学习者',
  '代码即艺术，技术即创造'
]

const companies = [
  '阿里巴巴', '腾讯', '字节跳动', '百度', '美团',
  '京东', '小米', '华为', '网易', '快手',
  '滴滴', '拼多多', 'B站', '携程', '蚂蚁集团'
]

const positions = [
  '高级前端工程师', '前端技术专家', '资深前端开发',
  '前端架构师', '全栈开发工程师', '前端团队负责人'
]

const locations = [
  '北京', '上海', '广州', '深圳', '杭州',
  '成都', '武汉', '南京', '西安', '苏州'
]

function generateUserInfo(username?: string): UserInfo {
  const Random = Mock.Random
  return {
    id: Random.integer(1000, 9999),
    username: username || Random.cname(),
    avatar: Random.image('200x200', Random.color(), '#FFF', 'Avatar'),
    signature: Random.pick(signatures),
    email: Random.email(),
    phone: `1${Random.pick(['3', '5', '7', '8', '9'])}${Random.string('number', 9)}`,
    location: Random.pick(locations),
    company: Random.pick(companies),
    position: Random.pick(positions),
    github: `https://github.com/${Random.word(5, 10)}`,
    createTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
  }
}

function generateArticles(count: number = 100): Article[] {
  const Random = Mock.Random
  const articles: Article[] = []
  
  for (let i = 0; i < count; i++) {
    const keyword = Random.pick(techKeywords)
    const template = Random.pick(articleTemplates)
    const author = Random.pick(authors)
    
    articles.push({
      id: i + 1,
      title: template.replace('{keyword}', keyword),
      cover: Random.image('400x300', Random.color(), '#FFF', Random.csentence(2, 4)),
      author: author.name,
      authorId: author.id,
      likes: Random.integer(0, 9999),
      isLiked: false,
      createTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
    })
  }
  
  return articles
}

function generateBannerArticles(count: number = 5): BannerArticle[] {
  const Random = Mock.Random
  const articles: BannerArticle[] = []
  
  for (let i = 0; i < count; i++) {
    const keyword = Random.pick(techKeywords)
    const template = Random.pick(articleTemplates)
    
    articles.push({
      id: i + 1,
      title: template.replace('{keyword}', keyword),
      cover: Random.image('750x400', Random.color(), '#FFF', 'Banner'),
      author: Random.pick(authors).name
    })
  }
  
  return articles
}

function generatePrivacyPolicy(): PrivacyPolicy {
  const Random = Mock.Random
  return {
    title: '隐私政策',
    content: `
      <h3>引言</h3>
      <p>欢迎您使用我们的前端技术分享平台。我们深知个人信息对您的重要性，并会尽全力保护您的个人信息安全可靠。我们致力于维持您对我们的信任，恪守以下原则，保护您的个人信息：权责一致原则、目的明确原则、选择同意原则、最少够用原则、确保安全原则、主体参与原则、公开透明原则等。同时，我们承诺采取相应的安全保护措施来保护您的个人信息。</p>
      
      <h3>我们如何收集和使用您的个人信息</h3>
      <p>在您使用我们的服务时，我们可能会收集和使用您的以下个人信息：</p>
      <ul>
        <li>账户信息：当您注册账户时，我们会收集您的用户名、密码等信息。</li>
        <li>设备信息：我们会收集您的设备型号、操作系统版本、唯一设备标识符等信息。</li>
        <li>日志信息：当您使用我们的服务时，我们会自动收集您的浏览记录、搜索记录等信息。</li>
      </ul>
      
      <h3>我们如何使用Cookie和同类技术</h3>
      <p>为确保网站正常运转、为您获得更轻松的访问体验、向您推荐您可能感兴趣的内容，我们会在您的计算机或移动设备上存储Cookie、Flash Cookie或浏览器提供的其他本地存储。</p>
      
      <h3>我们如何共享、转让、公开披露您的个人信息</h3>
      <p>我们不会与任何公司、组织和个人分享您的个人信息，但以下情况除外：</p>
      <ul>
        <li>在获取明确同意的情况下共享：获得您的明确同意后，我们会与其他方共享您的个人信息。</li>
        <li>在法定情形下的共享：我们可能会根据法律法规规定、诉讼争议解决需要，或按行政、司法机关依法提出的要求，对外共享您的个人信息。</li>
      </ul>
      
      <h3>您的权利</h3>
      <p>在您使用我们的服务期间，为了您可以更加便捷地访问、更正、删除您的个人信息，我们在产品设计中为您提供了相应的操作设置，您可以参考相应的指引进行操作。</p>
      
      <h3>联系我们</h3>
      <p>如果您对本隐私政策有任何疑问、意见或建议，可通过以下方式与我们联系：</p>
      <p>电子邮件：privacy@example.com</p>
      <p>我们将在15个工作日内回复您的请求。</p>
    `,
    updateTime: Random.datetime('yyyy-MM-dd HH:mm:ss')
  }
}

const articles = generateArticles(100)

export const mockService = {
  login(username: string, password: string) {
    if (username && password) {
      return {
        code: 200,
        message: '登录成功',
        data: {
          token: 'mock-token-' + Date.now(),
          userInfo: generateUserInfo(username)
        }
      }
    }
    return {
      code: 400,
      message: '用户名或密码不能为空',
      data: null
    }
  },

  getUserInfo() {
    return {
      code: 200,
      message: '获取成功',
      data: generateUserInfo()
    }
  },

  getArticles(page: number, pageSize: number) {
    const start = (page - 1) * pageSize
    const end = start + pageSize
    return {
      code: 200,
      message: '获取成功',
      data: {
        list: articles.slice(start, end),
        total: articles.length,
        page,
        pageSize
      }
    }
  },

  getBannerArticles() {
    return {
      code: 200,
      message: '获取成功',
      data: generateBannerArticles()
    }
  },

  likeArticle(id: number) {
    const article = articles.find(a => a.id === id)
    if (article) {
      if (!article.isLiked) {
        article.isLiked = true
        article.likes++
      } else {
        article.isLiked = false
        article.likes--
      }
      return {
        code: 200,
        message: '操作成功',
        data: {
          id: article.id,
          likes: article.likes,
          isLiked: article.isLiked
        }
      }
    }
    return {
      code: 404,
      message: '文章不存在',
      data: null
    }
  },

  getPrivacyPolicy() {
    return {
      code: 200,
      message: '获取成功',
      data: generatePrivacyPolicy()
    }
  }
}
