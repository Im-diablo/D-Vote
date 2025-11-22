import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, otp } = req.body

  if (!email || !otp) {
    return res.status(400).json({ message: 'Email and OTP are required' })
  }

  try {
    const otpStore = global.otpStore || {}
    const storedOtp = otpStore[email]

    if (!storedOtp) {
      return res.status(400).json({ message: 'OTP not found or expired' })
    }

    if (Date.now() > storedOtp.expires) {
      delete otpStore[email]
      return res.status(400).json({ message: 'OTP expired' })
    }

    if (storedOtp.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' })
    }

    // OTP verified successfully
    delete otpStore[email]
    res.status(200).json({ message: 'OTP verified successfully' })
  } catch (error) {
    console.error('OTP verification error:', error)
    res.status(500).json({ message: 'Failed to verify OTP' })
  }
}