import type React from 'react'

import './cv-plain-page-skeleton.sass'

/** The plain CV on its way: its single column, as lines. */
export const CvPlainPageSkeleton: React.FC = () => (
  <div className='cv-plain-skeleton'>
    <div className='cv-plain-skeleton-sheet'>
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  </div>
)
