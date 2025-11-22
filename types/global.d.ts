declare global {
  var otpStore: {
    [email: string]: {
      otp: string
      expires: number
    }
  }
}

export {}