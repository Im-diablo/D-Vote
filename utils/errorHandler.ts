import { toast } from 'react-toastify'

// URL validation function
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Image URL validation function
export const isValidImageUrl = (url: string): boolean => {
  if (!isValidUrl(url)) return false
  
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp']
  const lowerUrl = url.toLowerCase()
  
  return imageExtensions.some(ext => lowerUrl.includes(ext)) || 
         lowerUrl.includes('imgur.com') || 
         lowerUrl.includes('cloudinary.com') ||
         lowerUrl.includes('unsplash.com') ||
         lowerUrl.includes('pexels.com')
}

// Global error handler for blockchain operations
export const handleBlockchainError = (error: any): string => {
  console.error('Blockchain Error:', error)
  
  // User rejected transaction
  if (error.code === 4001 || error.message?.includes('user rejected')) {
    return 'Transaction was cancelled by user'
  }
  
  // Already contested
  if (error.reason?.includes('Already contested') || error.message?.includes('Already contested')) {
    return 'You have already registered as a contestant in this poll'
  }
  
  // Already voted
  if (error.reason?.includes('Already voted') || error.message?.includes('Already voted')) {
    return 'You have already voted in this poll'
  }
  
  // Poll has votes
  if (error.reason?.includes('Poll has votes already')) {
    return 'Cannot add contestants after voting has started'
  }
  
  // Not enough contestants
  if (error.reason?.includes('Not enough contestants')) {
    return 'This poll needs at least 2 contestants before voting can begin'
  }
  
  // Voting not in session
  if (error.reason?.includes('Voting must be in session')) {
    return 'Voting is not currently active for this poll'
  }
  
  // Network errors
  if (error.code === -32603 || error.message?.includes('RPC')) {
    return 'Network connection error. Please check your connection and try again'
  }
  
  // Insufficient funds
  if (error.reason?.includes('insufficient funds') || error.message?.includes('insufficient funds')) {
    return 'Insufficient funds to complete this transaction'
  }
  
  // Contract not deployed
  if (error.message?.includes('Contract not deployed')) {
    return 'Smart contract is not available. Please contact support'
  }
  
  // MetaMask not installed
  if (error.message?.includes('Please install Metamask')) {
    return 'MetaMask wallet is required. Please install MetaMask extension'
  }
  
  // Generic fallback
  return 'An unexpected error occurred. Please try again'
}

// Show user-friendly error toast
export const showErrorToast = (error: any) => {
  const message = handleBlockchainError(error)
  toast.error(message)
}

// Validation for form inputs
export const validateContestantForm = (name: string, image: string): { isValid: boolean; message: string } => {
  if (!name.trim()) {
    return { isValid: false, message: 'Contestant name is required' }
  }
  
  if (name.trim().length < 2) {
    return { isValid: false, message: 'Contestant name must be at least 2 characters long' }
  }
  
  if (name.trim().length > 50) {
    return { isValid: false, message: 'Contestant name must be less than 50 characters' }
  }
  
  if (!image.trim()) {
    return { isValid: false, message: 'Image URL is required' }
  }
  
  if (!isValidUrl(image)) {
    return { isValid: false, message: 'Please enter a valid URL (e.g., https://example.com/image.jpg)' }
  }
  
  if (!isValidImageUrl(image)) {
    return { isValid: false, message: 'Please enter a valid image URL (jpg, png, gif, etc.)' }
  }
  
  return { isValid: true, message: '' }
}

// Validation for poll creation
export const validatePollForm = (title: string, description: string, image: string, startsAt: string, endsAt: string): { isValid: boolean; message: string } => {
  if (!title.trim()) {
    return { isValid: false, message: 'Poll title is required' }
  }
  
  if (!description.trim()) {
    return { isValid: false, message: 'Poll description is required' }
  }
  
  if (!image.trim()) {
    return { isValid: false, message: 'Poll image URL is required' }
  }
  
  if (!isValidUrl(image)) {
    return { isValid: false, message: 'Please enter a valid image URL' }
  }
  
  if (!isValidImageUrl(image)) {
    return { isValid: false, message: 'Please enter a valid image URL (jpg, png, gif, etc.)' }
  }
  
  if (!startsAt || !endsAt) {
    return { isValid: false, message: 'Start and end dates are required' }
  }
  
  const startDate = new Date(startsAt)
  const endDate = new Date(endsAt)
  const now = new Date()
  
  if (startDate <= now) {
    return { isValid: false, message: 'Start date must be in the future' }
  }
  
  if (endDate <= startDate) {
    return { isValid: false, message: 'End date must be after start date' }
  }
  
  return { isValid: true, message: '' }
}