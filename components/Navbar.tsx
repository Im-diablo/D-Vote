import { connectWallet, truncate } from '@/services/blockchain'
import { RootState } from '@/utils/types'
import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { FaUser, FaSignOutAlt } from 'react-icons/fa'
import { toast } from 'react-toastify'

const Navbar = () => {
  const { wallet } = useSelector((states: RootState) => states.globalStates)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const [currentUserWallet, setCurrentUserWallet] = useState('')
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn')
    const email = localStorage.getItem('userEmail')
    const userData = JSON.parse(localStorage.getItem('userData') || '{}')
    setIsLoggedIn(!!loggedIn)
    setUserEmail(email || '')
    setCurrentUserWallet(userData.walletAddress || '')
  }, [])

  // Remove duplicate wallet monitoring - handled by useWalletSync hook

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userData')
    setIsLoggedIn(false)
    router.push('/landing')
  }

  return (
    <nav
      className="h-[80px] flex justify-between items-center border border-gray-400 
      px-5 rounded-full"
    >
      <Link href="/" className="text-[20px] text-blue-800 sm:text-[24px]">
        Dapp<span className="text-white font-bold">Votes</span>
      </Link>
      
      <div className="flex items-center space-x-3">
        {isLoggedIn && (
          <>
            <Link href="/profile">
              <button className="h-[48px] px-4 rounded-full text-sm font-bold transition-all duration-300 bg-gray-700 hover:bg-gray-600 flex items-center space-x-2">
                <FaUser />
                <span className="hidden sm:inline">Profile</span>
              </button>
            </Link>
            <button
              onClick={handleLogout}
              className="h-[48px] px-4 rounded-full text-sm font-bold transition-all duration-300 bg-red-600 hover:bg-red-700 flex items-center space-x-2"
            >
              <FaSignOutAlt />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </>
        )}
        
        {wallet ? (
          <button
            className="h-[48px] w-[130px] 
            sm:w-[148px] px-3 rounded-full text-sm font-bold
            transition-all duration-300 bg-[#1B5CFE] hover:bg-blue-500"
          >
            {truncate({ text: wallet, startChars: 4, endChars: 4, maxLength: 11 })}
          </button>
        ) : (
          <button
            className="h-[48px] w-[130px] 
            sm:w-[148px] px-3 rounded-full text-sm font-bold
            transition-all duration-300 bg-[#1B5CFE] hover:bg-blue-500"
            onClick={connectWallet}
          >
            Connect wallet
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar
