import type React from 'react'

import './project-page-skeleton.sass'

/** A project page on its way: the way back, the icon and the name, then the rest of the head as blocks. */
export const ProjectPageSkeleton: React.FC = () => (
  <div className='project-skeleton'>
    <div className='project-skeleton-head'>
      <span className='project-skeleton-crumb' />
      <div className='project-skeleton-name'>
        <span className='project-skeleton-icon' />
        <span className='project-skeleton-title' />
      </div>
      <span className='project-skeleton-kind' />
      <p className='project-skeleton-tagline'>
        <span />
        <span />
      </p>
      <p className='project-skeleton-summary'>
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </p>
      <p className='project-skeleton-stack'>
        <span />
        <span />
      </p>
      <div className='project-skeleton-actions'>
        <span />
        <span />
      </div>
    </div>
  </div>
)
