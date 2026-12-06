import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './cv-page-skeleton.sass'

/** The CV page on its way: its title and the downloads, then the sheet as blocks. */
export const CvPageSkeleton: React.FC = () => {
  const { translate } = useI18n()

  return (
    <div className='cv-skeleton'>
      <div className='cv-skeleton-head'>
        <p className='cv-skeleton-title'>{translate('header.cv')}</p>
        <div className='cv-skeleton-tools'>
          <div className='cv-skeleton-downloads'>
            <span />
            <span />
          </div>
          <p className='cv-skeleton-note'>
            <span />
            <span />
          </p>
        </div>
      </div>
      <div className='cv-skeleton-desk'>
        <div className='cv-skeleton-sheet'>
          <span className='cv-skeleton-name' />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
