import { THEME_PREFERENCES } from '@adrienlcp/theme-preference'
import { useThemePreference } from '@adrienlcp/theme-preference/react'
import type React from 'react'
import { flushSync } from 'react-dom'

import { blueprintMode } from '@/features/easter-eggs/blueprint-mode'
import { nowInMilliseconds } from '@/infrastructure/clock'
import type { IconName } from '@/presentation/components/icon'
import { ChoiceRail } from '@/presentation/components/ui/rail'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { themeStore } from './theme-store'

const THEME_ICONS = {
  dark: 'moon',
  light: 'sun',
  system: 'monitor'
} as const satisfies Record<(typeof THEME_PREFERENCES)[number], IconName>

/**
 * The new scheme opens as a circle from the slot pressed (`theme-turns` in
 * `_page-motion.sass`): react-aria focuses a button as the press starts, so
 * focus is on it, tapped or keyed, when the choice lands.
 */
const turnThemeFromPressedSlot = (turn: () => void): void => {
  const slot = document.activeElement?.closest('.theme-switch .rail-slot')
  if (
    slot === null ||
    slot === undefined ||
    !('startViewTransition' in document)
  ) {
    turn()
    return
  }

  const { height, left, top, width } = slot.getBoundingClientRect()
  const root = document.documentElement
  root.style.setProperty('--press-x', `${left + width / 2}px`)
  root.style.setProperty('--press-y', `${top + height / 2}px`)
  root.dataset.themeTurns = ''
  const transition = document.startViewTransition(() => flushSync(turn))
  void transition.finished.finally(() => {
    delete root.dataset.themeTurns
  })
}

export const ThemeSwitch: React.FC = () => {
  const translate = useTranslate()
  const { preference, setPreference } = useThemePreference(themeStore)

  return (
    <ChoiceRail
      aria-label={translate('theme.label')}
      className='theme-switch'
      items={THEME_PREFERENCES.map((themePreference) => ({
        icon: THEME_ICONS[themePreference],
        id: themePreference,
        label: translate(`theme.${themePreference}`)
      }))}
      onSelect={(themePreference) => {
        turnThemeFromPressedSlot(() => setPreference(themePreference))
        blueprintMode.recordThemeSwitch(nowInMilliseconds())
      }}
      selectedId={preference}
    />
  )
}
