import type React from 'react'
import { ViewTransition } from 'react'
import { useLocation } from 'react-router'

import { localizeProfile } from '@/features/profile/profile'
import { PROFILE } from '@/features/profile/profile-content'
import { currentYear } from '@/infrastructure/clock'
import { isBarePathname } from '@/infrastructure/router/navigation'
import { skeletonAt } from '@/infrastructure/router/page-skeletons'
import { AppShell } from '@/presentation/app-shell'
import { useI18n } from '@/presentation/i18n/i18n-provider'
import { PageSkeleton } from '@/presentation/page-skeleton'
import { SiteFooter } from '@/presentation/site-footer'
import { SiteHeader } from '@/presentation/site-header'

import './route-fallback.sass'

/**
 * What an empty document shows while its first page downloads: the frame the
 * page will sit in, and the page drawn as its skeleton once the wait outlasts
 * a beat. A prerendered document keeps its own paint instead.
 */
export const RouteFallback: React.FC = () => {
  const { locale } = useI18n()
  const { pathname } = useLocation()
  const skeleton = skeletonAt(pathname)
  const isBare = isBarePathname(pathname)

  return (
    <AppShell
      footer={
        isBare ? null : (
          <SiteFooter
            profile={localizeProfile(PROFILE, locale)}
            year={currentYear()}
          />
        )
      }
      header={isBare ? null : <SiteHeader />}
    >
      <div aria-busy='true' className='route-fallback'>
        {skeleton !== null && (
          <ViewTransition default='none' exit='skeleton-out'>
            <PageSkeleton skeleton={skeleton} />
          </ViewTransition>
        )}
      </div>
    </AppShell>
  )
}
