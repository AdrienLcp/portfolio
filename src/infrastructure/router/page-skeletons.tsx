import type React from 'react'
import { matchPath } from 'react-router'

import { AboutPageSkeleton } from '@/features/about/presentation/about-page-skeleton'
import { ContactPageSkeleton } from '@/features/contact/contact-page-skeleton'
import { CvPageSkeleton } from '@/features/cv-pages/cv-page-skeleton'
import { CvPlainPageSkeleton } from '@/features/cv-pages/cv-plain-page-skeleton'
import { HomePageSkeleton } from '@/features/home/home-page-skeleton'
import { LegalPageSkeleton } from '@/features/legal/legal-page-skeleton'
import { ProjectPageSkeleton } from '@/features/project-pages/project-page-skeleton'
import {
  localeInPath,
  localizedPaths
} from '@/infrastructure/router/navigation'

type LocalizedPath = (typeof localizedPaths)[keyof typeof localizedPaths]

/**
 * Keyed by path, so a page with no skeleton fails to compile. In the shell
 * rather than the pages' chunks: a skeleton is what shows while those download.
 */
const skeletonFor = {
  [localizedPaths.about]: AboutPageSkeleton,
  [localizedPaths.contact]: ContactPageSkeleton,
  [localizedPaths.cv]: CvPageSkeleton,
  [localizedPaths.cvPlain]: CvPlainPageSkeleton,
  [localizedPaths.home]: HomePageSkeleton,
  [localizedPaths.legal]: LegalPageSkeleton,
  [localizedPaths.project]: ProjectPageSkeleton
} satisfies Record<LocalizedPath, React.FC>

/**
 * The skeleton of the page at `pathname`, or `null` where no page waits to
 * load. A path whose first segment is no locale matches `/:locale` all the
 * same, and is redirected to another page.
 */
export const skeletonAt = (pathname: string): React.FC | null => {
  if (localeInPath(pathname) === null) {
    return null
  }

  const path = Object.values(localizedPaths).find(
    (candidate) => matchPath(candidate, pathname) !== null
  )

  return path === undefined ? null : skeletonFor[path]
}
