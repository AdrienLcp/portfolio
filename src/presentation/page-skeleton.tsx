import { WaitingStatus } from '@adrienlcp/react'
import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './page-skeleton.sass'

type PageSkeletonProps = {
  /** The skeleton of the page on its way. */
  skeleton: React.FC
}

/**
 * The page on its way, drawn as blocks while it downloads: the picture for
 * the eye, and the words, once the wait outlasts a beat, for a screen reader.
 */
export const PageSkeleton: React.FC<PageSkeletonProps> = ({
  skeleton: Skeleton
}) => {
  const { translate } = useI18n()

  return (
    <div className='page-skeleton'>
      <div aria-hidden='true' className='page-skeleton-screen'>
        <Skeleton />
      </div>
      <WaitingStatus label={translate('common.loading')} />
    </div>
  )
}
