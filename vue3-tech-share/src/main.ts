import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 引入Vant组件
import {
  Button,
  Cell,
  CellGroup,
  Field,
  Form,
  Icon,
  Image,
  Loading,
  NavBar,
  Swipe,
  SwipeItem,
  Tabbar,
  TabbarItem,
  Toast,
  Dialog,
} from 'vant'

// 引入Vant样式
import 'vant/lib/index.css'

// 引入Mock（开发环境）
import './mock'

const app = createApp(App)

// 注册Vant组件
app.use(Button)
app.use(Cell)
app.use(CellGroup)
app.use(Field)
app.use(Form)
app.use(Icon)
app.use(Image)
app.use(Loading)
app.use(NavBar)
app.use(Swipe)
app.use(SwipeItem)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Toast)
app.use(Dialog)

app.use(createPinia())
app.use(router)

app.mount('#app')
