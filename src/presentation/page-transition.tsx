import { WAITING_STATUS_DELAY_MS } from '@adrienlcp/react'
import type React from 'react'
import { startTransition, useEffect, useState, ViewTransition } from 'react'
import { useLocation, useNavigation } from 'react-router'

import { skeletonAt } from '@/infrastructure/router/page-skeletons'
import { PageSkeleton } from '@/presentation/page-skeleton'

import './page-transition.sass'

/** The page a navigation is downloading, while it does. */
const useAwaitedPathname = (): string | null => {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const target =
    navigation.state === 'loading' ? navigation.location.pathname : null

  return target === pathname ? null : target
}

/**
 * Every link to the page on its way shows the press went through, for the
 * beat before its skeleton takes over. Set on the DOM rather than through
 * each link: header, rows and buttons are drawn by different components.
 */
const useMarkLinksPending = (awaited: string | null): void => {
  useEffect(() => {
    if (awaited === null) {
      return
    }

    const links = [
      ...document.querySelectorAll<HTMLAnchorElement>('a[href]')
    ].filter(
      (link) =>
        link.origin === window.location.origin && link.pathname === awaited
    )

    for (const link of links) {
      link.dataset.pending = ''
    }

    return () => {
      for (const link of links) {
        delete link.dataset.pending
      }
    }
  }, [awaited])
}

/**
 * One view transition per page change: keyed by path, the page leaving and the
 * page arriving are two subtrees, and nothing else animates, neither the first
 * load nor an update inside a page such as a hash link.
 *
 * A page that takes longer than a beat to download is drawn as its skeleton
 * meanwhile, and the page cross-fades into the skeleton's boxes once it lands.
 * Under a beat the page being left stays up.
 */
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const { pathname } = useLocation()
  const awaited = useAwaitedPathname()
  /**
   * The first page counts as shown after a skeleton: the route fallback is the
   * only thing that ever comes before it.
   */
  const [skeletonShownFor, setSkeletonShownFor] = useState<string | null>(
    pathname
  )

  useMarkLinksPending(awaited)

  useEffect(() => {
    if (awaited === null) {
      return
    }

    setSkeletonShownFor(null)
    const timer = window.setTimeout(() => {
      startTransition(() => setSkeletonShownFor(awaited))
    }, WAITING_STATUS_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [awaited])

  const skeleton =
    awaited !== null && skeletonShownFor === awaited
      ? skeletonAt(awaited)
      : null

  if (skeleton !== null) {
    return (
      <ViewTransition
        default='none'
        enter='page-in'
        exit='skeleton-out'
        key={`skeleton ${awaited}`}
      >
        <PageSkeleton skeleton={skeleton} />
      </ViewTransition>
    )
  }

  return (
    <ViewTransition
      default='none'
      enter={skeletonShownFor === pathname ? 'page-reveal' : 'page-in'}
      exit='page-out'
      key={pathname}
    >
      {children}
    </ViewTransition>
  )
}
