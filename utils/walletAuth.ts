import { getUserByWallet } from '@/services/database'

export const findUserByWallet = async (walletAddress: string) => {
  try {
    const userData = await getUserByWallet(walletAddress)
    return userData ? { email: userData.email, userData } : null
  } catch (error) {
    console.error('Error finding user by wallet:', error)
    return null
  }
}

export const switchToWalletAccount = async (walletAddress: string) => {
  try {
    const userAccount = await findUserByWallet(walletAddress)
    
    if (userAccount) {
      // Switch to the account linked to this wallet
      localStorage.setItem('userData', JSON.stringify(userAccount.userData))
      localStorage.setItem('userEmail', userAccount.email)
      localStorage.setItem('isLoggedIn', 'true')
      return { success: true, userData: userAccount.userData }
    } else {
      // No account linked to this wallet - logout
      localStorage.removeItem('userData')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('isLoggedIn')
      return { success: false, message: 'No account linked to this wallet' }
    }
  } catch (error) {
    console.error('Error switching wallet account:', error)
    return { success: false, message: 'Error switching accounts' }
  }
}