import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './legal-page-skeleton.sass'

/** The legal page on its way: its title, then its sections as blocks. */
export const LegalPageSkeleton: React.FC = () => {
  const { translate } = useI18n()

  return (
    <div className='legal-skeleton'>
      <div className='legal-skeleton-masthead'>
        <p className='legal-skeleton-title'>{translate('legal.title')}</p>
        <p className='legal-skeleton-intro'>
          <span />
          <span />
        </p>
      </div>
      <div className='legal-skeleton-section'>
        <span className='legal-skeleton-heading' />
        <p className='legal-skeleton-text'>
          <span />
          <span />
          <span />
        </p>
      </div>
      <div className='legal-skeleton-section'>
        <span className='legal-skeleton-heading' />
        <p className='legal-skeleton-text'>
          <span />
          <span />
        </p>
      </div>
    </div>
  )
}
