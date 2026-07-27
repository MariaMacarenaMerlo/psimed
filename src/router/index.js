import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'

export const makeRouter = (history = createWebHistory(import.meta.env.BASE_URL)) =>
  createRouter({
    history,
    routes: [
      {
        path: '/',
        component: () => import('../layouts/PublicLayout.vue'),
        children: [{ path: '', name: 'home', component: () => import('../views/HomeView.vue') }],
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../views/NotFoundView.vue'),
      },
    ],
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, behavior: 'smooth', top: 96 }
      return { top: 0 }
    },
  })

export const makeServerRouter = () => makeRouter(createMemoryHistory(import.meta.env.BASE_URL))
