export const clearAllAccounts = () => {
  // Remove all user-related data
  localStorage.removeItem('registeredUsers')
  localStorage.removeItem('userData')
  localStorage.removeItem('userEmail')
  localStorage.removeItem('isLoggedIn')
  
  console.log('All accounts cleared from localStorage')
  
  // Reload page to reset state
  window.location.reload()
}

// For development/testing - adds a button to clear storage
export const addClearButton = () => {
  if (typeof window === 'undefined') return
  
  const button = document.createElement('button')
  button.innerHTML = 'Clear All Accounts'
  button.style.cssText = `
    position: fixed;
    top: 10px;
    right: 10px;
    z-index: 9999;
    background: red;
    color: white;
    padding: 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  `
  button.onclick = clearAllAccounts
  document.body.appendChild(button)
}