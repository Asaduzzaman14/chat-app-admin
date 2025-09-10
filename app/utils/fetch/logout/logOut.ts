import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'

export const signOut = () => {
  const router = useRouter()
  const removeToken = Cookies.remove('Tizarax')
  router.push('/')
  return removeToken
}
