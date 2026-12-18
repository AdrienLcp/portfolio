import type { LocalizedText } from '@/features/content/localized-text'
import type { Locale } from '@/presentation/i18n/locale'

/**
 * Adrien cut out on transparency, so each place sets its own background: a
 * square crop for round avatars and the CV, a 4:5 one for the portrait. Every
 * width exists as AVIF and WebP.
 */
export const PROFILE_CROPS = {
  portrait: { heightPerWidth: 5 / 4, widths: [352, 704, 840] },
  square: { heightPerWidth: 1, widths: [112, 168, 480] }
} as const

export type ProfileCrop = keyof typeof PROFILE_CROPS

export const profilePhotoPath = (
  crop: ProfileCrop,
  width: number,
  format: 'avif' | 'webp'
): string => `/images/adrien-lacourpaille-${crop}-${width}.${format}`

export type ProfileContent = {
  links: { github: string; linkedin: string }
  name: string
  role: LocalizedText
}

export type Profile = Omit<ProfileContent, 'role'> & { role: string }

export const localizeProfile = (
  profile: ProfileContent,
  locale: Locale
): Profile => ({ ...profile, role: profile.role[locale] })
