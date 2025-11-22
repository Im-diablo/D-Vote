interface UserData {
  name: string
  email: string
  password: string
  voterId: string
  phone: string
  walletAddress?: string
  voterIdLocked?: boolean
  walletLocked?: boolean
}

export const checkDuplicateCredentials = (newVoterId: string, newWalletAddress: string, currentEmail: string) => {
  const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}')
  
  for (const email in registeredUsers) {
    if (email === currentEmail) continue // Skip current user
    
    const userData = registeredUsers[email]
    
    if (newVoterId && userData.voterId && userData.voterId === newVoterId) {
      return { isValid: false, message: 'This Aadhaar/Voter ID is already linked to another account' }
    }
    
    if (newWalletAddress && userData.walletAddress && userData.walletAddress === newWalletAddress) {
      return { isValid: false, message: 'This wallet address is already linked to another account' }
    }
  }
  
  return { isValid: true, message: '' }
}

export const registerUser = (userData: UserData) => {
  const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}')
  registeredUsers[userData.email] = userData
  localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers))
}

export const updateUser = (email: string, userData: UserData) => {
  const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}')
  registeredUsers[email] = userData
  localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers))
}