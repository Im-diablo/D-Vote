import { supabase, UserProfile } from '@/lib/supabase'

export const createUser = async (userData: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .single()

    if (error) {
      console.error('Create user error:', error)
      throw new Error(`Failed to create user: ${error.message}`)
    }
    return data
  } catch (error) {
    console.error('Database connection error:', error)
    throw error
  }
}

export const getUserByEmail = async (email: string) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('Get user by email error:', error)
      return null
    }
    return data
  } catch (error) {
    console.error('Database connection error:', error)
    return null
  }
}

export const getUserByWallet = async (walletAddress: string) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('wallet_address', walletAddress)
      .single()

    if (error && error.code !== 'PGRST116') return null
    return data
  } catch (error) {
    console.error('Database connection error:', error)
    return null
  }
}

export const updateUser = async (email: string, updates: Partial<UserProfile>) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('email', email)
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Database update error:', error)
    throw error
  }
}

export const checkDuplicateCredentials = async (voterId: string, walletAddress: string, currentEmail: string) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('email, voter_id, wallet_address')
      .neq('email', currentEmail)

    if (error) return { isValid: true, message: '' }

    for (const user of data || []) {
      if (voterId && user.voter_id === voterId) {
        return { isValid: false, message: 'This Aadhaar/Voter ID is already linked to another account' }
      }
      if (walletAddress && user.wallet_address === walletAddress) {
        return { isValid: false, message: 'This wallet address is already linked to another account' }
      }
    }

    return { isValid: true, message: '' }
  } catch (error) {
    console.error('Database validation error:', error)
    return { isValid: true, message: '' }
  }
}