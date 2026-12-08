import type React from 'react'

import './cv-plain-page-skeleton.sass'

/** Enough lines to fill a tall window: the CV runs past it. */
const LINES = Array.from({ length: 40 }, (_, line) => line)

/** The plain CV on its way: its single column, as lines. */
export const CvPlainPageSkeleton: React.FC = () => (
  <div className='cv-plain-skeleton'>
    <div className='cv-plain-skeleton-sheet'>
      {LINES.map((line) => (
        <span key={line} />
      ))}
    </div>
  </div>
)
