import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { IMaskDirective } from 'vue-imask'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.directive('imask', IMaskDirective)
app.mount('#app')



