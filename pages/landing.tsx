import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { FaVoteYea, FaShieldAlt, FaUsers, FaRocket } from 'react-icons/fa'
import { useRouter } from 'next/router'
import { useSelector } from 'react-redux'
import { RootState } from '@/utils/types'
import LoginModal from '@/components/LoginModal'
import { clearAllAccounts } from '@/utils/clearStorage'
import { testSupabaseConnection } from '@/utils/testConnection'

export default function Landing() {
  const router = useRouter()
  const { wallet, currentUser } = useSelector((states: RootState) => states.globalStates)
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    // Check if user is logged in via localStorage instead of wallet state
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn === 'true') {
      router.push('/')
    }
  }, [router])

  useEffect(() => {
    // Test Supabase connection
    testSupabaseConnection().then(result => {
      if (!result.success) {
        console.error('Supabase connection failed:', result.error)
      }
    })

    // Add clear button for development
    const button = document.createElement('button')
    button.innerHTML = '🗑️ Clear All Accounts'
    button.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      background: #dc2626;
      color: white;
      padding: 12px 16px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: bold;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `
    button.onclick = clearAllAccounts
    document.body.appendChild(button)

    return () => {
      if (document.body.contains(button)) {
        document.body.removeChild(button)
      }
    }
  }, [])

  const features = [
    {
      icon: <FaVoteYea className="w-8 h-8 text-blue-500" />,
      title: "Decentralized Voting",
      description: "Vote securely on the blockchain with complete transparency and immutability."
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 text-green-500" />,
      title: "Secure & Private",
      description: "Your votes are encrypted and protected by smart contracts on the blockchain."
    },
    {
      icon: <FaUsers className="w-8 h-8 text-purple-500" />,
      title: "Community Driven",
      description: "Create polls, participate in discussions, and engage with your community."
    },
    {
      icon: <FaRocket className="w-8 h-8 text-orange-500" />,
      title: "Real-time Results",
      description: "Get instant results and live updates as votes are cast in real-time."
    }
  ]

  return (
    <>
      <Head>
        <title>D-Vote - Decentralized Voting Platform</title>
        <meta name="description" content="Secure, transparent, and decentralized voting on the blockchain" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('/assets/images/bg.jpeg')] bg-cover bg-center opacity-20"></div>
        
        {/* Navigation */}
        <nav className="relative z-10 px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <FaVoteYea className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">D-Vote</span>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 text-white border border-white rounded-lg hover:bg-white hover:text-blue-900 transition duration-300"
              >
                Login
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 bg-white text-blue-900 rounded-lg hover:bg-gray-100 transition duration-300"
              >
                Sign Up
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="relative z-10 px-6 py-20">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Decentralized
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Voting Platform
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Experience the future of voting with blockchain technology. 
              Create polls, cast votes, and get real-time results in a secure, 
              transparent, and decentralized environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowLogin(true)}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-lg font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition duration-300 shadow-lg"
              >
                Get Started
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white hover:text-blue-900 transition duration-300"
              >
                Login
              </button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="relative z-10 px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-white text-center mb-16">
              Why Choose D-Vote?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition duration-300">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative z-10 px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Voting?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of users who trust D-Vote for their voting needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowLogin(true)}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white text-lg font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition duration-300 shadow-lg"
              >
                Create Account
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white hover:text-blue-900 transition duration-300"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 px-6 py-8 border-t border-white/20">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-400">
              © 2024 D-Vote. Built with Next.js and blockchain technology.
            </p>
          </div>
        </footer>

        <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      </div>
    </>
  )
}