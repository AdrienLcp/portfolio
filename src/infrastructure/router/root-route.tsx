import { AriaRouterProvider, NavigationStage } from '@adrienlcp/react-router'
import type React from 'react'
import { useEffect, useRef } from 'react'
import {
  type Location,
  Outlet,
  ScrollRestoration,
  useLocation,
  useMatches,
  useRouteLoaderData
} from 'react-router'

import { localizeProfile } from '@/features/profile/profile'
import { PROFILE } from '@/features/profile/profile-content'
import { currentYear } from '@/infrastructure/clock'
import { skeletonAt } from '@/infrastructure/router/page-skeletons'
import { AppShell } from '@/presentation/app-shell'
import { focusMain } from '@/presentation/components/main'
import { useHydrationMark } from '@/presentation/hydration-mark'
import { i18n } from '@/presentation/i18n/i18n'
import { useI18n } from '@/presentation/i18n/i18n-provider'
import type { Locale } from '@/presentation/i18n/locale'
import { PageSkeleton } from '@/presentation/page-skeleton'
import { RouteFallback } from '@/presentation/route-fallback'
import { SiteFooter } from '@/presentation/site-footer'
import { SiteHeader } from '@/presentation/site-header'

/**
 * What every page's frame shows, whichever page is inside it, once the
 * locale's dictionary is in hand.
 */
export const ROOT_ROUTE_ID = 'root'

export const rootLoader = async ({ locale }: { locale: Locale }) => {
  await i18n.load(locale)

  return { profile: localizeProfile(PROFILE, locale) }
}

const isBareHandle = (handle: unknown): boolean =>
  typeof handle === 'object' &&
  handle !== null &&
  'isBare' in handle &&
  handle.isBare === true

/**
 * A client-side navigation leaves focus on the link that started it, in a
 * header that did not change: the new page is announced by nothing, and the
 * next Tab walks the header again. Focus moves to the new page instead; the
 * first render is a full load, where it starts at the top on its own.
 */
const useFocusMainOnNavigation = (): void => {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return
    }

    previousPathname.current = pathname
    focusMain({ preventScroll: true })
  }, [pathname])
}

/** The skeleton of the page a slow navigation is downloading, if it has one. */
const skeletonOf = ({ pathname }: Location): React.ReactNode => {
  const skeleton = skeletonAt(pathname)

  return skeleton === null ? null : <PageSkeleton skeleton={skeleton} />
}

/**
 * Also the root's `HydrateFallback`, so the header and the footer an empty
 * document draws while its first page downloads are the ones the page lands
 * in: a fallback of its own would be another tree, mounted again as the page
 * lands, and a page's fade only runs inside a frame that stays.
 */
export const RootRoute: React.FC = () => {
  useHydrationMark()
  useFocusMainOnNavigation()
  const { locale } = useI18n()
  const isBare = useMatches().some((match) => isBareHandle(match.handle))
  const data = useRouteLoaderData<typeof rootLoader>(ROOT_ROUTE_ID)
  const profile = data?.profile ?? localizeProfile(PROFILE, locale)

  return (
    <AriaRouterProvider>
      <AppShell
        footer={
          isBare ? null : <SiteFooter profile={profile} year={currentYear()} />
        }
        header={isBare ? null : <SiteHeader />}
      >
        {data === undefined ? (
          <RouteFallback />
        ) : (
          <NavigationStage skeletonOf={skeletonOf}>
            <Outlet />
          </NavigationStage>
        )}
      </AppShell>
      <ScrollRestoration />
    </AriaRouterProvider>
  )
}
