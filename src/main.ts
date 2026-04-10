import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import 'virtual:uno.css'
import '@unocss/reset/tailwind.css'
import 'vant/lib/index.css'

import {
  Button,
  Field,
  CellGroup,
  Cell,
  Tabbar,
  TabbarItem,
  Icon,
  Swipe,
  SwipeItem,
  Tag,
  Loading,
  List,
  Image as VanImage,
  NavBar,
  Dialog,
  Toast,
} from 'vant'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(Button)
app.use(Field)
app.use(CellGroup)
app.use(Cell)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Icon)
app.use(Swipe)
app.use(SwipeItem)
app.use(Tag)
app.use(Loading)
app.use(List)
app.use(VanImage)
app.use(NavBar)
app.use(Dialog)
app.use(Toast)

app.mount('#app')
