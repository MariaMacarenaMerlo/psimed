import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import reveal from './directives/reveal'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
