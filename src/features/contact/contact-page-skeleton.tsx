import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './contact-page-skeleton.sass'

/** The contact page on its way: its opening line, then the address and the presses as blocks. */
export const ContactPageSkeleton: React.FC = () => {
  const { translate } = useI18n()

  return (
    <div className='contact-skeleton'>
      <div className='contact-skeleton-hero'>
        <p className='contact-skeleton-lead'>{translate('contact.lead')}</p>
        <span className='contact-skeleton-address' />
        <div className='contact-skeleton-actions'>
          <span />
          <span />
        </div>
        <div className='contact-skeleton-standing'>
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
