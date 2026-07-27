import { createPsimedApp } from './app'
import { makeRouter } from './router'
import './styles/main.css'

const router = makeRouter()
const app = createPsimedApp(router)

router.isReady().then(() => app.mount('#app'))
