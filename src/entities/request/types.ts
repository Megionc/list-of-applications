export type RequestCategory = 'bug' | 'feature' | 'support'

export interface RequestEntity {
  id: string
  title: string
  description: string
  category: RequestCategory
  createdAt: string
}

export const CATEGORIES: RequestCategory[] = ['bug', 'feature', 'support']
