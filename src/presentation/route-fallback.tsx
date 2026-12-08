import { WaitingStatus } from '@adrienlcp/react'
import type React from 'react'
import { ViewTransition } from 'react'
import { useLocation } from 'react-router'

import { skeletonAt } from '@/infrastructure/router/page-skeletons'
import { useI18n } from '@/presentation/i18n/i18n-provider'
import { PageSkeleton } from '@/presentation/page-skeleton'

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
 * What stands in the page's place while an empty document downloads its first
 * page: once the wait outlasts a beat, the page drawn as its skeleton where the
 * address names one, the wait in words otherwise. It fades out as the page
 * fades in; the header and the footer around it stay. A prerendered document
 * keeps its own paint instead.
 */
export const RouteFallback: React.FC = () => {
  const { pathname } = useLocation()
  const skeleton = isNoPageShell() ? null : skeletonAt(pathname)

  return (
    <ViewTransition default='none' exit='fade-leave'>
      <div aria-busy='true' className='route-fallback'>
        {skeleton === null ? (
          <WaitInWords />
        ) : (
          <PageSkeleton skeleton={skeleton} />
        )}
      </div>
    </ViewTransition>
  )
}
