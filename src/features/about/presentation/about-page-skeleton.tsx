import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './about-page-skeleton.sass'

/** The about page on its way: the name, the portrait's frame, then the road as blocks. */
export const AboutPageSkeleton: React.FC = () => {
  const { translate } = useI18n()

  return (
    <div className='about-skeleton'>
      <div className='about-skeleton-hero'>
        <div>
          <p className='about-skeleton-name'>{translate('home.title')}</p>
          <span className='about-skeleton-role' />
          <p className='about-skeleton-lead'>
            <span />
            <span />
            <span />
            <span />
          </p>
          <p className='about-skeleton-status'>
            <span />
            <span />
          </p>
        </div>
        <span className='about-skeleton-photo' />
      </div>
      <div className='about-skeleton-section'>
        <span className='about-skeleton-section-title' />
        <span className='about-skeleton-step' />
        <span className='about-skeleton-step' />
      </div>
    </div>
  )
}
