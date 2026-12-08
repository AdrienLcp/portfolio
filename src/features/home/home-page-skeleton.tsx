import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './home-page-skeleton.sass'

/** A project's row: its name, two lines of tagline, the press to unfold it. */
const ProjectRowSkeleton: React.FC = () => (
  <li className='home-skeleton-row'>
    <div className='home-skeleton-toggle'>
      <span className='home-skeleton-text'>
        <span className='home-skeleton-name'>
          <span />
        </span>
        <span className='home-skeleton-tagline'>
          <span />
          <span />
        </span>
      </span>
      <span className='home-skeleton-plus' />
    </div>
  </li>
)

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
          <ProjectRowSkeleton />
          <ProjectRowSkeleton />
          <ProjectRowSkeleton />
        </ul>
      </div>
    </div>
  )
}
