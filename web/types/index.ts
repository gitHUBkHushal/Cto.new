export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user'
  createdAt: Date
  updatedAt: Date
}

export interface Team {
  id: string
  name: string
  description?: string
  members: TeamMember[]
  createdAt: Date
  updatedAt: Date
}

export interface TeamMember {
  id: string
  userId: string
  teamId: string
  role: 'lead' | 'member'
  joinedAt: Date
}

export interface Project {
  id: string
  name: string
  description?: string
  status: 'planning' | 'active' | 'completed' | 'archived'
  priority: 'low' | 'medium' | 'high' | 'critical'
  teamId: string
  startDate?: Date
  endDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Metric {
  id: string
  name: string
  value: number
  unit: string
  category: 'performance' | 'quality' | 'productivity' | 'satisfaction'
  timestamp: Date
  projectId?: string
  teamId?: string
}

export interface NavigationItem {
  href: string
  label: string
  icon?: string
  children?: NavigationItem[]
}

export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
}

export interface FormData {
  [key: string]: string | number | boolean | undefined
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}