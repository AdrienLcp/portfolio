import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './home-page-skeleton.sass'

/** The home page on its way: the name, then blocks where the rest will be. */
export const HomePageSkeleton: React.FC = () => {
  const { translate } = useI18n()

  return (
    <div className='home-skeleton'>
      <div className='home-skeleton-hero'>
        <p className='home-skeleton-title'>
          {translate('home.title')}
          <span className='home-skeleton-role' />
        </p>
        <p className='home-skeleton-lead'>
          <span />
          <span />
          <span />
        </p>
        <div className='home-skeleton-status'>
          <span className='home-skeleton-photo' />
          <p>
            <span />
            <span />
          </p>
        </div>
      </div>
      <div className='home-skeleton-section'>
        <span className='home-skeleton-section-title' />
        <p className='home-skeleton-intro'>
          <span />
          <span />
        </p>
        <ul className='home-skeleton-names'>
          <li />
          <li />
          <li />
        </ul>
      </div>
    </div>
  )
}
