import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect
} from '@tanstack/react-router'
import OutcomesPage from './pages/OutcomesPage'
import LoginPage from './pages/LoginPage'

const TOKEN_KEY = 'wh_token'

const rootRoute = createRootRoute()

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: OutcomesPage
  // beforeLoad: () => {
  //   const token = localStorage.getItem(TOKEN_KEY);
  //   if (!token) throw redirect({ to: '/login', replace: true });
  // },
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'login',
  component: LoginPage
})

const routeTree = rootRoute.addChildren([indexRoute, loginRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
