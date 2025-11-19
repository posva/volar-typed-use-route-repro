import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { RouterLink, RouterView } from 'vue-router'

const app = createApp(App)

app.component('RouterView', RouterView)
app.component('RouterLink', RouterLink)
app.use(router)

app.mount('#app')
