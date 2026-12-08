import type React from 'react'

import { useI18n } from '@/presentation/i18n/i18n-provider'

import './contact-page-skeleton.sass'

/**
 * The contact page on its way: its opening line, then the address, the
 * presses and the note's form as blocks.
 */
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
          <span className='contact-skeleton-open' />
          <p>
            <span />
            <span />
            <span />
            <span />
          </p>
        </div>
      </div>
      <div className='contact-skeleton-note'>
        <div>
          <span className='contact-skeleton-note-title' />
          <p className='contact-skeleton-note-intro'>
            <span />
            <span />
            <span />
          </p>
        </div>
        <div className='contact-skeleton-form'>
          <div className='contact-skeleton-pair'>
            <div className='contact-skeleton-field'>
              <span className='contact-skeleton-label' />
              <span className='contact-skeleton-box' />
            </div>
            <div className='contact-skeleton-field'>
              <span className='contact-skeleton-label' />
              <span className='contact-skeleton-box' />
              <span className='contact-skeleton-hint' />
            </div>
          </div>
          <div className='contact-skeleton-field'>
            <span className='contact-skeleton-label' />
            <span className='contact-skeleton-box contact-skeleton-area' />
          </div>
          <div className='contact-skeleton-send'>
            <span className='contact-skeleton-press' />
            <p className='contact-skeleton-relay'>
              <span />
              <span />
              <span />
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
