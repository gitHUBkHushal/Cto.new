import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
}

interface FeatureGridProps {
  features: Feature[]
  columns?: 1 | 2 | 3 | 4
  className?: string
}

export function FeatureGrid({ 
  features, 
  columns = 3, 
  className 
}: FeatureGridProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <div className={cn(
      'grid gap-8',
      gridCols[columns],
      className
    )}>
      {features.map((feature, index) => (
        <Card 
          key={index} 
          className={cn(
            'card-hover border-0 shadow-lg hover:shadow-xl transition-all duration-300',
            feature.className
          )}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-600">
              {feature.icon}
            </div>
            <CardTitle className="text-xl">{feature.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base text-center leading-relaxed">
              {feature.description}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}