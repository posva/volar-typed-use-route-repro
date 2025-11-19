import { createWebHistory } from 'vue-router'
// import { createRouter } from 'vue-router'
// import { routes, handleHotUpdate } from 'vue-router/auto-routes'
import { experimental_createRouter as createRouter } from 'vue-router/experimental'
import { resolver, handleHotUpdate } from 'vue-router/auto-resolver'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // routes,
  resolver,
})

export default router

if (import.meta.hot) {
  handleHotUpdate(router)
}
