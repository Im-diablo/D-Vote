import { supabase } from '@/lib/supabase'

export const testSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('count', { count: 'exact', head: true })

    if (error) {
      console.error('Supabase connection error:', error)
      return { success: false, error: error.message }
    }

    console.log('Supabase connected successfully')
    return { success: true, data }
  } catch (error) {
    console.error('Supabase test failed:', error)
    return { success: false, error: 'Connection failed' }
  }
}