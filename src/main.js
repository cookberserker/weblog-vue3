//import './assets/main.css'  //引入 main.css样式文件
import '@/assets/main.css'
import 'animate.css';
import 'nprogress/nprogress.css'


import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createApp } from 'vue'  //引入createApp方法
import App from '@/App.vue'  //引入App.vue组件







//导入路由
import router from '@/router'
import '@/permission'
const app=createApp(App)

app.use(router)
app.mount('#app')

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
