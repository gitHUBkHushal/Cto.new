'use client'

import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

interface OptimizedImageProps extends Omit<ImageProps, 'onError'> {
  fallback?: string
  wrapperClassName?: string
}

export function OptimizedImage({
  src,
  alt,
  fallback = '/images/placeholder.jpg',
  className,
  wrapperClassName,
  priority = false,
  fill = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  ...props
}: OptimizedImageProps) {
  if (fill) {
    return (
      <div className={cn('relative overflow-hidden', wrapperClassName)}>
        <Image
          {...props}
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn('object-cover', className)}
        />
      </div>
    )
  }

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      <Image
        {...props}
        src={src}
        alt={alt}
        priority={priority}
        sizes={sizes}
        className={className}
      />
    </div>
  )
}