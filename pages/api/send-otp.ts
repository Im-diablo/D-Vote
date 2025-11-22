import { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'

// Ensure required env vars are present
const EMAIL_USER = process.env.EMAIL_USER
const EMAIL_PASS = process.env.EMAIL_PASS

if (!EMAIL_USER || !EMAIL_PASS) {
  console.warn('EMAIL_USER or EMAIL_PASS not set. send-otp API will fail until configured.')
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
})

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email } = req.body

  if (!email) {
    return res.status(400).json({ message: 'Email is required' })
  }

  console.log('Attempting to send OTP to:', email)
  console.log('Email config:', {
    EMAIL_USER: EMAIL_USER ? 'Set' : 'Missing',
    EMAIL_PASS: EMAIL_PASS ? 'Set' : 'Missing'
  })

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  console.log('Generated OTP:', otp)

  try {
    console.log('Sending email...')
    await transporter.sendMail({
      from: {
        name: 'D-Vote Admin',
        address: process.env.EMAIL_FROM || 'admin@dvote.com',
      },
      replyTo: EMAIL_USER,
      to: email,
      subject: '🗳️ D-Vote - Your Verification Code',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>D-Vote Verification</title>
        </head>
        <body style="margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <div style="min-height: 100vh; padding: 40px 20px; display: flex; align-items: center; justify-content: center;">
            <div style="background: white; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); max-width: 500px; width: 100%; overflow: hidden;">
              
              <!-- Header -->
              <div style="background: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%); padding: 40px 30px; text-align: center;">
                <div style="background: white; width: 80px; height: 80px; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                  <span style="font-size: 36px; color: #3B82F6;">🗳️</span>
                </div>
                <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">D-Vote</h1>
                <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 16px;">Decentralized Voting Platform</p>
              </div>
              
              <!-- Content -->
              <div style="padding: 40px 30px;">
                <div style="text-align: center; margin-bottom: 30px;">
                  <h2 style="color: #1F2937; margin: 0 0 10px; font-size: 24px; font-weight: 600;">Email Verification</h2>
                  <p style="color: #6B7280; margin: 0; font-size: 16px; line-height: 1.5;">Please use the verification code below to complete your registration</p>
                </div>
                
                <!-- OTP Box -->
                <div style="background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%); border: 2px dashed #E2E8F0; border-radius: 16px; padding: 30px; text-align: center; margin: 30px 0;">
                  <p style="color: #64748B; margin: 0 0 15px; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 1px;">Your Verification Code</p>
                  <div style="background: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%); color: white; font-size: 36px; font-weight: 700; padding: 20px; border-radius: 12px; letter-spacing: 8px; font-family: 'Courier New', monospace; box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);">
                    ${otp}
                  </div>
                </div>
                
                <!-- Info -->
                <div style="background: #FEF3C7; border-left: 4px solid #F59E0B; padding: 16px 20px; border-radius: 8px; margin: 25px 0;">
                  <div style="display: flex; align-items: center;">
                    <span style="font-size: 20px; margin-right: 10px;">⏰</span>
                    <div>
                      <p style="color: #92400E; margin: 0; font-size: 14px; font-weight: 600;">Code expires in 10 minutes</p>
                      <p style="color: #B45309; margin: 5px 0 0; font-size: 13px;">Please complete verification before expiry</p>
                    </div>
                  </div>
                </div>
                
                <!-- Security Notice -->
                <div style="background: #F0F9FF; border: 1px solid #E0F2FE; border-radius: 12px; padding: 20px; margin: 25px 0;">
                  <div style="display: flex; align-items: flex-start;">
                    <span style="font-size: 20px; margin-right: 12px; margin-top: 2px;">🔒</span>
                    <div>
                      <h4 style="color: #0C4A6E; margin: 0 0 8px; font-size: 16px; font-weight: 600;">Security Notice</h4>
                      <p style="color: #075985; margin: 0; font-size: 14px; line-height: 1.4;">If you didn't request this verification code, please ignore this email. Never share this code with anyone.</p>
                    </div>
                  </div>
                </div>
                
                <!-- CTA -->
                <div style="text-align: center; margin: 30px 0;">
                  <p style="color: #6B7280; margin: 0; font-size: 14px;">Having trouble? Contact our support team</p>
                </div>
              </div>
              
              <!-- Footer -->
              <div style="background: #F8FAFC; padding: 25px 30px; text-align: center; border-top: 1px solid #E2E8F0;">
                <p style="color: #64748B; margin: 0 0 10px; font-size: 13px;">© 2024 D-Vote - Decentralized Voting Platform</p>
                <p style="color: #94A3B8; margin: 0; font-size: 12px;">Built with Next.js and blockchain technology</p>
              </div>
              
            </div>
          </div>
        </body>
        </html>
      `
    })

    // Store OTP temporarily (in production, use Redis or database)
    const g: any = global
    g.otpStore = g.otpStore || {}
    g.otpStore[email] = {
      otp,
      expires: Date.now() + 10 * 60 * 1000, // 10 minutes
    }

    console.log('Email sent successfully')
    res.status(200).json({ message: 'OTP sent successfully' })
  } catch (error) {
    console.error('Email error details:', {
      message: error.message,
      code: error.code,
      command: error.command,
      response: error.response
    })
    res.status(500).json({ 
      message: 'Failed to send OTP',
      error: error.message
    })
  }
}