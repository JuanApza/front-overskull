import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: 'categorias',
    },
    {
      path: '/categorias',
      name: 'categorias',
      component: () => import('../views/Categorias.vue'),
    },
    {
      path: '/productos',
      name: 'productos',
      component: () => import('../views/Productos.vue'),
    },
    {
      path: '/Dashboard',
      name: 'Dashboard',
      component: () => import('../views/Dashboard.vue'),
    }
  ],
})

export default router
