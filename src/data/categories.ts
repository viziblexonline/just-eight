import type { Category } from '../types'
import { driveCategoryImages } from './driveProducts'

export const categories: Category[] = [
  {
    id: 'shirts',
    name: 'Shirts',
    description: 'Everyday shirts for men and kids.',
    image:
      driveCategoryImages.shirts ??
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 't-shirts',
    name: 'T-Shirts',
    description: 'Essential tees cut for everyday clarity.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'hoodies',
    name: 'Hoodies & Sweatshirts',
    description: 'Layered comfort with a refined silhouette.',
    image:
      driveCategoryImages.hoodies ??
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'jackets',
    name: 'Jackets & Outerwear',
    description: 'Structured outer layers for cooler days.',
    image:
      driveCategoryImages.jackets ??
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'jeans',
    name: 'Jeans',
    description: 'Denim cuts for everyday wear.',
    image:
      driveCategoryImages.jeans ??
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'trousers',
    name: 'Trousers',
    description: 'Clean trousers for work and weekend.',
    image:
      driveCategoryImages.trousers ??
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'leggings',
    name: 'Leggings',
    description: 'Soft inner leggings with an easy stretch.',
    image:
      driveCategoryImages.leggings ??
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'night-suits',
    name: 'Night Suits',
    description: 'Easy night suits for evenings at home.',
    image:
      driveCategoryImages['night-suits'] ??
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gloves',
    name: 'Gloves',
    description: 'Finishing details for cooler climates.',
    image:
      driveCategoryImages.gloves ??
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'caps',
    name: 'Caps',
    description: 'Caps for men and kids.',
    image:
      driveCategoryImages.caps ??
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'belts',
    name: 'Belts',
    description: 'Belts that finish the look.',
    image:
      driveCategoryImages.belts ??
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'socks',
    name: 'Socks',
    description: 'Everyday socks.',
    image:
      driveCategoryImages.socks ??
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tracksuits',
    name: 'Tracksuits',
    description: 'Coordinated sets built for movement.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sportswear',
    name: 'Sportswear',
    description: 'Performance pieces with a clean aesthetic.',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Small pieces that complete the look.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80',
  },
]

export function getCategoryName(id: string): string {
  return categories.find((c) => c.id === id)?.name ?? id
}
