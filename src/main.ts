import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import {
  Button,
  Field,
  Form,
  Tabbar,
  TabbarItem,
  Swipe,
  SwipeItem,
  Switch,
  CellGroup,
  Cell,
  NavBar,
  PullRefresh,
  List,
  Icon,
  Image as VanImage,
  Dialog,
  showToast,
  showConfirmDialog
} from 'vant'
import 'vant/lib/index.css'
import './styles/index.less'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(Button)
app.use(Field)
app.use(Form)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Swipe)
app.use(SwipeItem)
app.use(Switch)
app.use(CellGroup)
app.use(Cell)
app.use(NavBar)
app.use(PullRefresh)
app.use(List)
app.use(Icon)
app.use(VanImage)
app.use(Dialog)

app.mount('#app')

export { showToast, showConfirmDialog }
