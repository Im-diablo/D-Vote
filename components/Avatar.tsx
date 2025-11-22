import React from 'react'

interface AvatarProps {
  string: string
  size?: number
  className?: string
}

const Avatar: React.FC<AvatarProps> = ({ string, size = 30, className = '' }) => {
  // Generate a simple hash from the string
  const hash = string.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc)
  }, 0)

  // Generate colors based on hash
  const hue = Math.abs(hash) % 360
  const backgroundColor = `hsl(${hue}, 70%, 50%)`
  const textColor = '#ffffff'

  // Get initials from string
  const initials = string
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div
      className={`flex items-center justify-center rounded-full font-bold ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor,
        color: textColor,
        fontSize: size * 0.4
      }}
    >
      {initials || '?'}
    </div>
  )
}

export default Avatar