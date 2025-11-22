import { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'

// Alternative email configuration using Ethereal (for testing)
const createTestTransporter = async () => {
  const testAccount = await nodemailer.createTestAccount()
  
  return nodemailer.createTransporter({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  })
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email } = req.body

  if (!email) {
    return res.status(400).json({ message: 'Email is required' })
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString()

  try {
    const transporter = await createTestTransporter()
    
    const info = await transporter.sendMail({
      from: '"D-Vote Admin" <admin@dvote.com>',
      to: email,
      subject: '🗳️ D-Vote - Your Verification Code',
      text: `Your OTP is: ${otp}`,
      html: `<h2>Your OTP is: <strong>${otp}</strong></h2>`
    })

    console.log('Test email sent:', nodemailer.getTestMessageUrl(info))
    
    // Store OTP
    const g: any = global
    g.otpStore = g.otpStore || {}
    g.otpStore[email] = {
      otp,
      expires: Date.now() + 10 * 60 * 1000,
    }

    res.status(200).json({ 
      message: 'OTP sent successfully (test mode)',
      testUrl: nodemailer.getTestMessageUrl(info)
    })
  } catch (error) {
    console.error('Email error:', error)
    res.status(500).json({ message: 'Failed to send OTP' })
  }
}