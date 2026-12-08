import { describe, expect, it } from 'vitest'

import { AboutPageSkeleton } from '@/features/about/presentation/about-page-skeleton'
import { HomePageSkeleton } from '@/features/home/home-page-skeleton'

import { skeletonAt } from './page-skeletons'

describe('skeletonAt', () => {
  it('[skeleton] draws the page a localized path names', () => {
    expect(skeletonAt('/en')).toBe(HomePageSkeleton)
    expect(skeletonAt('/fr/about')).toBe(AboutPageSkeleton)
  })

  it('[skeleton] draws nothing where no page waits to load', () => {
    expect(skeletonAt('/about')).toBeNull()
    expect(skeletonAt('/en/no-such-piece')).toBeNull()
  })
})
