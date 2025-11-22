import { useEffect, useState, useRef } from 'react'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { RootState } from '@/utils/types'
import { switchToWalletAccount } from '@/utils/walletAuth'
import { toast } from 'react-toastify'

export const useWalletSync = () => {
  const { wallet } = useSelector((states: RootState) => states.globalStates)
  const [currentUserWallet, setCurrentUserWallet] = useState('')
  const router = useRouter()
  const hasShownNotification = useRef(false)
  const lastProcessedWallet = useRef('')

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}')
    setCurrentUserWallet(userData.wallet_address || '')
  }, [])

  useEffect(() => {
    // Disable wallet sync on landing page
    if (router.pathname === '/landing') return
    
    if (!wallet || wallet === lastProcessedWallet.current) return
    
    const handleWalletChange = async () => {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}')
      
      if (currentUserWallet && wallet !== currentUserWallet) {
        lastProcessedWallet.current = wallet
        const switchResult = await switchToWalletAccount(wallet)

        if (switchResult.success) {
          setCurrentUserWallet(wallet)
          if (!hasShownNotification.current) {
            toast.success(`Switched to account: ${wallet.slice(0, 6)}...${wallet.slice(-4)}`)
            hasShownNotification.current = true
            setTimeout(() => { hasShownNotification.current = false }, 3000)
          }
          window.location.reload()
        }
      } else if (!currentUserWallet && wallet) {
        lastProcessedWallet.current = wallet
        setCurrentUserWallet(wallet)
      }
    }

    handleWalletChange()
  }, [wallet, currentUserWallet, router.pathname])

  return { currentUserWallet }
}