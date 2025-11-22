import Image from 'next/image'
import React, { useState } from 'react'
import { FaImage } from 'react-icons/fa'

interface SafeImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  fallbackText?: string
}

const SafeImage: React.FC<SafeImageProps> = ({ 
  src, 
  alt, 
  width, 
  height, 
  className = '', 
  fallbackText = 'Image not available' 
}) => {
  const [imageError, setImageError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  if (imageError) {
    return (
      <div className={`${className} bg-gray-800 flex flex-col items-center justify-center text-gray-400`}>
        <FaImage size={32} className="mb-2" />
        <span className="text-xs text-center px-2">{fallbackText}</span>
      </div>
    )
  }

  return (
    <div className="relative">
      {isLoading && (
        <div className={`${className} bg-gray-800 flex items-center justify-center text-gray-400 absolute inset-0`}>
          <div className="animate-pulse">Loading...</div>
        </div>
      )}
      <Image
        className={className}
        width={width}
        height={height}
        src={src}
        alt={alt}
        onError={() => {
          setImageError(true)
          setIsLoading(false)
        }}
        onLoadingComplete={() => setIsLoading(false)}
      />
    </div>
  )
}

export default SafeImage