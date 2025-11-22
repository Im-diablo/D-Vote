// Utility to sanitize log inputs to prevent log injection
export const sanitizeForLog = (input: any): string => {
  if (typeof input !== 'string') {
    input = String(input)
  }
  
  // Remove or escape newlines and carriage returns to prevent log injection
  return input
    .replace(/\r\n/g, '\\r\\n')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t')
    .slice(0, 1000) // Limit length to prevent log flooding
}

// Safe console.log wrapper
export const safeLog = (message: string, ...args: any[]) => {
  const sanitizedMessage = sanitizeForLog(message)
  const sanitizedArgs = args.map(arg => sanitizeForLog(arg))
  console.log(sanitizedMessage, ...sanitizedArgs)
}

// Safe console.error wrapper
export const safeError = (message: string, ...args: any[]) => {
  const sanitizedMessage = sanitizeForLog(message)
  const sanitizedArgs = args.map(arg => sanitizeForLog(arg))
  console.error(sanitizedMessage, ...sanitizedArgs)
}

// Safe console.warn wrapper
export const safeWarn = (message: string, ...args: any[]) => {
  const sanitizedMessage = sanitizeForLog(message)
  const sanitizedArgs = args.map(arg => sanitizeForLog(arg))
  console.warn(sanitizedMessage, ...sanitizedArgs)
}