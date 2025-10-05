import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import Layout_View from './components/Layout_View.vue';




const app = createApp(App)
const pinia = createPinia()

app.use(ElementPlus)
app.use(router)
app.component('Layou_View', Layout_View)

app.use(pinia)

app.mount('#app')

