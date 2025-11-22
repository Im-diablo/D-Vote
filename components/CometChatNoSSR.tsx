import { initCometChat, checkAuthState } from '@/services/chat'
import { useEffect } from 'react'
import { globalActions } from '@/store/globalSlices'
import { useDispatch } from 'react-redux'

const CometChatNoSSR = () => {
  const { setCurrentUser } = globalActions
  const dispatch = useDispatch()

  useEffect(() => {
    setTimeout(async () => {
      if (typeof window !== 'undefined') {
        try {
          await initCometChat()
          const user = await checkAuthState()
          if (user) {
            dispatch(setCurrentUser(JSON.parse(JSON.stringify(user))))
          }
        } catch (error) {
          console.warn('CometChat initialization failed:', error)
        }
      }
    }, 500)
  }, [dispatch, setCurrentUser])

  return null
}

export default CometChatNoSSR
