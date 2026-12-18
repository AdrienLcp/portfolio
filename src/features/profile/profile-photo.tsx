import type React from 'react'

import {
  PROFILE_CROPS,
  type ProfileCrop,
  profilePhotoPath
} from '@/features/profile/profile'

import './profile-photo.sass'

type ProfilePhotoProps = {
  alt: string
  className: string
  crop: ProfileCrop
  /** The `sizes` attribute: the width the photo is drawn at. */
  sizes: string
}

/** Adrien's photo in AVIF, falling back to WebP, at the width the page needs. */
export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  alt,
  className,
  crop,
  sizes
}) => {
  const { heightPerWidth, widths } = PROFILE_CROPS[crop]
  const largest = Math.max(...widths)
  const srcSet = (format: 'avif' | 'webp'): string =>
    widths
      .map((width) => `${profilePhotoPath(crop, width, format)} ${width}w`)
      .join(', ')

  return (
    <picture className='profile-photo'>
      <source sizes={sizes} srcSet={srcSet('avif')} type='image/avif' />
      <img
        alt={alt}
        className={className}
        height={Math.round(largest * heightPerWidth)}
        sizes={sizes}
        src={profilePhotoPath(crop, largest, 'webp')}
        srcSet={srcSet('webp')}
        width={largest}
      />
    </picture>
  )
}
