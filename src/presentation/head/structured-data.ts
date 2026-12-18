import { type Profile, profilePhotoPath } from '@/features/profile/profile'
import { homePathFor } from '@/infrastructure/router/navigation'
import type { Locale } from '@/presentation/i18n/locale'

export const personIdFor = (origin: string): string => `${origin}/#person`

export const websiteIdFor = (origin: string): string => `${origin}/#website`

/**
 * Who the site is about, in the language of the document: a search engine
 * reads it to tie the pages, the photo and the profiles to one person. A
 * project document adds what the project is.
 */
export const structuredDataDocumentFor = ({
  locale,
  origin,
  pageNodes,
  profile: { links, name, role }
}: {
  locale: Locale
  origin: string
  pageNodes: object[]
  profile: Profile
}): object => {
  const home = `${origin}${homePathFor(locale)}`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': personIdFor(origin),
        '@type': 'Person',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'FR',
          addressLocality: 'Nantes'
        },
        image: `${origin}${profilePhotoPath('square', 480, 'webp')}`,
        jobTitle: role,
        name,
        sameAs: [links.github, links.linkedin],
        url: home
      },
      {
        '@id': websiteIdFor(origin),
        '@type': 'WebSite',
        author: { '@id': personIdFor(origin) },
        inLanguage: locale,
        name,
        url: home
      },
      ...pageNodes
    ]
  }
}
