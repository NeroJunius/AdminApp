import type { User } from '~/types/auth'

export const useAuth = () => {
  const user = useState<User | null>('user', () => null)

  const login = async (email: string, pass: string) => {

    const dummyUser: User = {
      email: email,
      name: 'John Doe',
      role: 'admin'
    }

    user.value = dummyUser
    return true
  }

  const logout = () => {
    user.value = null
  }

  return { user, login, logout }
}
