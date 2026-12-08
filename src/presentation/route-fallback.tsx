import { WaitingStatus } from '@adrienlcp/react'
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
 * Every page is prerendered, so the empty shell is only ever served, with a
 * 404 status and this tag, on a path no page was built for: whatever path
 * pattern it matches, no page of that shape lands there.
 */
const isNoPageShell = (): boolean =>
  document.querySelector('meta[name="robots"][content="noindex"]') !== null

/** The wait for a screen whose shape is not known yet, said in words. */
const WaitInWords: React.FC = () => {
  const { translate } = useI18n()
  const label = translate('common.loading')

  return (
    <div className='route-fallback-words'>
      <p aria-hidden='true' className='route-fallback-words-label'>
        {label}
      </p>
      <WaitingStatus label={label} />
    </div>
  )
}

/**
 * What an empty document shows while its first page downloads: the frame the
 * page will sit in and, once the wait outlasts a beat, the page drawn as its
 * skeleton where the address names one, the wait in words otherwise. A
 * prerendered document keeps its own paint instead.
 */
export const RouteFallback: React.FC = () => {
  const { locale } = useI18n()
  const { pathname } = useLocation()
  const skeleton = isNoPageShell() ? null : skeletonAt(pathname)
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
        <ViewTransition default='none' exit='fade-leave'>
          {skeleton === null ? (
            <WaitInWords />
          ) : (
            <PageSkeleton skeleton={skeleton} />
          )}
        </ViewTransition>
      </div>
    </AppShell>
  )
}
