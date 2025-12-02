export default defineNuxtRouteMiddleware((to) => {
  const user = useState('user').value

  if (to.path === '/login') return

  if (!user) return navigateTo('/login')
})
