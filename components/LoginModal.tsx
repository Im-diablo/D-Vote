import React, { useState } from 'react'
import { FaTimes, FaUser, FaEnvelope, FaLock, FaIdCard, FaKey } from 'react-icons/fa'
import { useRouter } from 'next/router'
import { createUser, getUserByEmail, checkDuplicateCredentials } from '@/services/database'
import { toast } from 'react-toastify'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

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

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [showOtpVerification, setShowOtpVerification] = useState(false)
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    password: '',
    voterId: '',
    phone: '',
    walletAddress: '',
    voterIdLocked: false,
    walletLocked: false
  })
  const router = useRouter()

  const sendOtp = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      })
      
      if (response.ok) {
        toast.success('OTP sent to your email')
        setShowOtpVerification(true)
      } else {
        toast.error('Failed to send OTP')
      }
    } catch (error) {
      toast.error('Failed to send OTP')
    }
    setIsLoading(false)
  }

  const verifyOtp = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otp })
      })
      
      if (response.ok) {
        toast.success('Email verified successfully')
        await completeSignup()
      } else {
        const data = await response.json()
        toast.error(data.message || 'Invalid OTP')
      }
    } catch (error) {
      toast.error('Failed to verify OTP')
    }
    setIsLoading(false)
  }

  const completeSignup = async () => {
    try {
      // Validate duplicate credentials
      const validation = await checkDuplicateCredentials(formData.voterId, '', '')
      if (!validation.isValid) {
        toast.error(validation.message)
        return
      }
      
      // Check if email already exists
      const existingUser = await getUserByEmail(formData.email)
      if (existingUser) {
        toast.error('Account with this email already exists')
        return
      }
      
      const newUser = await createUser({
        email: formData.email,
        name: formData.name,
        password: formData.password,
        voter_id: formData.voterId,
        phone: formData.phone,
        wallet_address: formData.walletAddress,
        voter_id_locked: formData.voterIdLocked,
        wallet_locked: formData.walletLocked
      })
      
      localStorage.setItem('userData', JSON.stringify(newUser))
      localStorage.setItem('userEmail', formData.email)
      localStorage.setItem('isLoggedIn', 'true')
      
      onClose()
      router.push('/')
    } catch (error) {
      console.error('Signup error:', error)
      toast.error('An error occurred. Please try again.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      if (isLogin) {
        const userData = await getUserByEmail(formData.email)
        
        if (!userData || userData.password !== formData.password) {
          toast.error('Invalid email or password')
          return
        }
        
        localStorage.setItem('userData', JSON.stringify(userData))
        localStorage.setItem('userEmail', formData.email)
        localStorage.setItem('isLoggedIn', 'true')
        
        onClose()
        router.push('/')
      } else {
        // For signup, send OTP first
        await sendOtp()
      }
    } catch (error) {
      console.error('Auth error:', error)
      toast.error('An error occurred. Please try again.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-xl p-8 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {isLogin ? 'Login' : 'Sign Up'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FaTimes size={20} />
          </button>
        </div>

        {showOtpVerification ? (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-gray-300 mb-4">
                We've sent a verification code to {formData.email}
              </p>
            </div>
            <div className="relative">
              <FaKey className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg tracking-widest"
                maxLength={6}
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={verifyOtp}
                disabled={isLoading || otp.length !== 6}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button
                onClick={sendOtp}
                disabled={isLoading}
                className="px-4 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-800 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Resend
              </button>
            </div>
            <button
              onClick={() => {
                setShowOtpVerification(false)
                setOtp('')
              }}
              className="w-full text-gray-400 hover:text-white py-2"
            >
              Back to Sign Up
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {!isLogin && (
              <>
                <div className="relative">
                  <FaIdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="voterId"
                    placeholder="Voter ID / Aadhaar Number"
                    value={formData.voterId}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required={!isLogin}
                  />
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required={!isLogin}
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              {isLoading ? 'Processing...' : (isLogin ? 'Login' : 'Send Verification Code')}
            </button>
          </form>
        )}

        {!showOtpVerification && (
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin)
                setShowOtpVerification(false)
                setOtp('')
              }}
              className="text-blue-400 hover:text-blue-300"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoginModal