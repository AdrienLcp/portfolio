import type { StorybookConfig } from '@storybook/react-vite'
import type { InlineConfig } from 'vite'

const withoutFlakyLazyCssChunks = (viteConfig: InlineConfig): InlineConfig => ({
  ...viteConfig,
  build: { ...viteConfig.build, cssCodeSplit: false }
})

const config: StorybookConfig = {
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-vitest'
  ],
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  storySorts: [{ order: ['Foundations', 'Components'] }],
  viteFinal: withoutFlakyLazyCssChunks
}

export default config
