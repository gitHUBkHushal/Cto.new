import { Button } from '@/components/ui/button'
import { OptimizedImage } from '@/components/ui/image'
import { ArrowRight, Play, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HeroSectionProps {
  title: string
  subtitle: string
  description: string
  primaryCta: {
    text: string
    href: string
  }
  secondaryCta?: {
    text: string
    href: string
  }
  backgroundImage?: string
  videoSrc?: string
  showStats?: boolean
  className?: string
}

export function HeroSection({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  backgroundImage,
  videoSrc,
  showStats = true,
  className
}: HeroSectionProps) {
  return (
    <section className={cn(
      'relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-gray-50',
      className
    )}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
      
      {/* Background Image or Video */}
      {backgroundImage && (
        <div className="absolute inset-0">
          <OptimizedImage
            src={backgroundImage}
            alt=""
            fill
            className="object-cover opacity-10"
            priority
            sizes="100vw"
          />
        </div>
      )}
      
      <div className="relative container-narrow section-lg">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 rounded-full px-4 py-2 text-sm font-medium">
            <Star className="w-4 h-4 fill-current" />
            <span>{subtitle}</span>
          </div>
          
          {/* Title */}
          <h1 className="heading-1 text-balance">
            {title}
          </h1>
          
          {/* Description */}
          <p className="text-large text-gray-600 max-w-2xl mx-auto text-pretty">
            {description}
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="xl" className="group">
              <a href={primaryCta.href}>
                {primaryCta.text}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            
            {secondaryCta && (
              <Button asChild variant="outline" size="xl">
                <a href={secondaryCta.href}>
                  {videoSrc && <Play className="mr-2 w-4 h-4" />}
                  {secondaryCta.text}
                </a>
              </Button>
            )}
          </div>
          
          {/* Stats */}
          {showStats && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600 mt-1">Engineering Teams</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">99.9%</div>
                <div className="text-sm text-gray-600 mt-1">Uptime SLA</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">4.9★</div>
                <div className="text-sm text-gray-600 mt-1">Customer Rating</div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-300 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2" />
    </section>
  )
}