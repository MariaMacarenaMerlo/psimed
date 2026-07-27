import { createSSRApp } from 'vue'
import App from './App.vue'
import reveal from './directives/reveal'

export const createPsimedApp = (router) => {
  const app = createSSRApp(App)

  app.use(router)
  app.directive('reveal', reveal)

  return app
}
