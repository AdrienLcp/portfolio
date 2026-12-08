import type React from 'react'
import { ViewTransition } from 'react'

/** The words of a project that one page shows and the next shows again. */
export type TravellingPart = 'name' | 'tagline'

type TravellingProps = {
  children: React.ReactNode
  part: TravellingPart
  slug: string
}

/**
 * Names its child for a change of page alone: when the page left held the same
 * part of the same project — its row in the index, its page's head, its place
 * among another project's neighbours — the browser carries the one into the
 * other (`travelling` in `globals.sass`) while the rest of the page changes
 * around it. Nothing else that happens to it moves through here
 * (`default='none'`), and React names only the pairs a change of page holds.
 */
export const Travelling: React.FC<TravellingProps> = ({
  children,
  part,
  slug
}) => (
  <ViewTransition
    default='none'
    name={`project-${part}-${slug}`}
    share='travelling'
  >
    {children}
  </ViewTransition>
)
