import { Card, CardContent } from '@/components/ui/card'
import { OptimizedImage } from '@/components/ui/image'
import { Star, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
}

interface TestimonialsProps {
  testimonials: Testimonial[]
  className?: string
}

export function Testimonials({ testimonials, className }: TestimonialsProps) {
  return (
    <div className={cn(
      'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
      className
    )}>
      {testimonials.map((testimonial) => (
        <Card 
          key={testimonial.id}
          className="card-hover border-0 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <CardContent className="p-6">
            <div className="flex items-center mb-4">
              <Quote className="w-8 h-8 text-primary-200 mr-2" />
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-4 h-4',
                      i < testimonial.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    )}
                  />
                ))}
              </div>
            </div>
            
            <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
              &ldquo;{testimonial.content}&rdquo;
            </blockquote>
            
            <div className="flex items-center">
              <div className="relative w-12 h-12 mr-4">
                <OptimizedImage
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  fill
                  className="rounded-full object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-600">
                  {testimonial.role} at {testimonial.company}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}