import { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const EMAIL_USER = process.env.EMAIL_USER
  const EMAIL_PASS = process.env.EMAIL_PASS

  console.log('Email config check:')
  console.log('EMAIL_USER:', EMAIL_USER ? 'Set' : 'Not set')
  console.log('EMAIL_PASS:', EMAIL_PASS ? 'Set' : 'Not set')

  if (!EMAIL_USER || !EMAIL_PASS) {
    return res.status(500).json({ 
      message: 'Email configuration missing',
      details: {
        EMAIL_USER: EMAIL_USER ? 'Set' : 'Missing',
        EMAIL_PASS: EMAIL_PASS ? 'Set' : 'Missing'
      }
    })
  }

  try {
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })

    // Test connection
    await transporter.verify()
    
    res.status(200).json({ 
      message: 'Email configuration is working',
      config: {
        EMAIL_USER: EMAIL_USER,
        service: 'gmail'
      }
    })
  } catch (error) {
    console.error('Email test error:', error)
    res.status(500).json({ 
      message: 'Email configuration failed',
      error: error.message
    })
  }
}