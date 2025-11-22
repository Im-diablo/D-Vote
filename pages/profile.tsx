import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { FaUser, FaEnvelope, FaIdCard, FaPhone, FaEdit, FaSave, FaWallet, FaLock } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { RootState } from '@/utils/types'
import { checkDuplicateCredentials, updateUser, getUserByEmail } from '@/services/database'
import { toast } from 'react-toastify'
import { useWalletSync } from '@/hooks/useWalletSync'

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

export default function Profile() {
  const [userData, setUserData] = useState<UserData>({
    name: '',
    email: '',
    password: '',
    voterId: '',
    phone: '',
    walletAddress: '',
    voterIdLocked: false,
    walletLocked: false
  })
  const [isEditing, setIsEditing] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const { wallet } = useSelector((states: RootState) => states.globalStates)
  const router = useRouter()
  const { currentUserWallet } = useWalletSync()

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn')
    if (!loggedIn) {
      router.push('/landing')
      return
    }
    
    setIsLoggedIn(true)
    const storedData = localStorage.getItem('userData')
    if (storedData) {
      const parsed = JSON.parse(storedData)
      // Map database fields to component state
      setUserData({
        name: parsed.name || '',
        email: parsed.email || '',
        password: parsed.password || '',
        voterId: parsed.voter_id || '',
        phone: parsed.phone || '',
        walletAddress: parsed.wallet_address || '',
        voterIdLocked: parsed.voter_id_locked || false,
        walletLocked: parsed.wallet_locked || false
      })
    } else {
      const email = localStorage.getItem('userEmail')
      if (email) {
        setUserData(prev => ({ ...prev, email }))
      }
    }
  }, [router])

  useEffect(() => {
    if (wallet && !userData.walletAddress && userData.email) {
      const autoLinkWallet = async () => {
        try {
          const validation = await checkDuplicateCredentials('', wallet, userData.email)
          if (!validation.isValid) {
            toast.error(validation.message + '. Please use a different wallet.')
            return
          }
          
          const dbUpdatedUser = await updateUser(userData.email, {
            wallet_address: wallet,
            wallet_locked: true
          })
          
          if (dbUpdatedUser) {
            setUserData(prev => ({ 
              ...prev, 
              walletAddress: wallet,
              walletLocked: true
            }))
            localStorage.setItem('userData', JSON.stringify(dbUpdatedUser))
            toast.success('Wallet linked successfully!')
          } else {
            setUserData(prev => ({ ...prev, walletAddress: wallet }))
            toast.warning('Wallet connected but not saved to database. Please save manually.')
          }
        } catch (error) {
          console.error('Auto-save wallet error:', error)
          setUserData(prev => ({ ...prev, walletAddress: wallet }))
          toast.warning('Database connection issue. Wallet connected locally only.')
        }
      }
      
      autoLinkWallet()
    }
  }, [wallet, userData.email])

  useEffect(() => {
    if (currentUserWallet && currentUserWallet !== userData.walletAddress) {
      const storedData = localStorage.getItem('userData')
      if (storedData) {
        const parsed = JSON.parse(storedData)
        setUserData({
          name: parsed.name || '',
          email: parsed.email || '',
          password: parsed.password || '',
          voterId: parsed.voter_id || '',
          phone: parsed.phone || '',
          walletAddress: parsed.wallet_address || '',
          voterIdLocked: parsed.voter_id_locked || false,
          walletLocked: parsed.wallet_locked || false
        })
      }
    }
  }, [currentUserWallet])

  const handleSave = async () => {
    try {
      const currentData = JSON.parse(localStorage.getItem('userData') || '{}')
      const voterIdChanged = userData.voterId !== (currentData.voter_id || '')
      const walletChanged = userData.walletAddress !== (currentData.wallet_address || '')
      
      if (voterIdChanged || walletChanged) {
        const validation = await checkDuplicateCredentials(
          voterIdChanged ? userData.voterId : '', 
          walletChanged ? (userData.walletAddress || '') : '', 
          userData.email
        )
        
        if (!validation.isValid) {
          toast.error(validation.message)
          return
        }
      }
      
      const updatePayload = {
        name: userData.name,
        phone: userData.phone,
        voter_id: userData.voterId,
        wallet_address: userData.walletAddress,
        voter_id_locked: userData.voterId ? true : userData.voterIdLocked,
        wallet_locked: userData.walletAddress ? true : userData.walletLocked
      }
      
      const dbUpdatedUser = await updateUser(userData.email, updatePayload)
      
      if (dbUpdatedUser) {
        setUserData({
          name: dbUpdatedUser.name || '',
          email: dbUpdatedUser.email || '',
          password: userData.password,
          voterId: dbUpdatedUser.voter_id || '',
          phone: dbUpdatedUser.phone || '',
          walletAddress: dbUpdatedUser.wallet_address || '',
          voterIdLocked: dbUpdatedUser.voter_id_locked || false,
          walletLocked: dbUpdatedUser.wallet_locked || false
        })
        localStorage.setItem('userData', JSON.stringify(dbUpdatedUser))
        toast.success('Profile updated successfully')
      } else {
        toast.warning('Profile saved locally but database connection failed')
      }
      
      setIsEditing(false)
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Database connection failed. Changes saved locally only.')
      setIsEditing(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!isLoggedIn) {
    return <div>Loading...</div>
  }

  return (
    <>
      <Head>
        <title>Profile - DappVote</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen relative backdrop-blur">
        <div
          className="absolute inset-0 before:absolute before:inset-0
        before:w-full before:h-full before:bg-[url('/assets/images/bg.jpeg')]
        before:blur-sm before:z-[-1] before:bg-no-repeat before:bg-cover"
        />

        <section className="relative px-5 py-10 space-y-16 text-white sm:p-10">
          <Navbar />
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-[#0c0c10] bg-opacity-80 rounded-xl p-8">
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Profile</h1>
                <button
                  onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
                >
                  {isEditing ? <FaSave /> : <FaEdit />}
                  <span>{isEditing ? 'Save' : 'Edit'}</span>
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <FaUser className="text-blue-400 text-xl" />
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={userData.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <FaEnvelope className="text-blue-400 text-xl" />
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={userData.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <FaIdCard className="text-blue-400 text-xl" />
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-1">
                      Voter ID / Aadhaar {userData.voterIdLocked && <FaLock className="inline text-red-400 ml-1" />}
                    </label>
                    <input
                      type="text"
                      name="voterId"
                      value={userData.voterId}
                      onChange={handleChange}
                      disabled={!isEditing || userData.voterIdLocked}
                      className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                      placeholder="Enter your Voter ID or Aadhaar number"
                    />
                    {userData.voterIdLocked && (
                      <p className="text-xs text-red-400 mt-1">This field is locked to prevent vote rigging</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <FaWallet className="text-blue-400 text-xl" />
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-1">
                      Wallet Address {userData.walletLocked && <FaLock className="inline text-red-400 ml-1" />}
                    </label>
                    <input
                      type="text"
                      name="walletAddress"
                      value={userData.walletAddress || (wallet ? 'Linking...' : '')}
                      onChange={handleChange}
                      disabled={true}
                      className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                      placeholder={wallet ? "Wallet will be linked automatically" : "Connect wallet to link"}
                    />
                    {userData.walletLocked && (
                      <p className="text-xs text-green-400 mt-1">✓ Wallet address is securely linked and locked</p>
                    )}
                    {!wallet && (
                      <p className="text-xs text-yellow-400 mt-1">Connect your wallet to automatically link it to your profile</p>
                    )}
                    {wallet && !userData.walletAddress && (
                      <p className="text-xs text-blue-400 mt-1">Wallet detected! Linking automatically...</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <FaPhone className="text-blue-400 text-xl" />
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Footer />
        </section>
      </div>
    </>
  )
}