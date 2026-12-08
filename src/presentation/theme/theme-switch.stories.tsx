import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { ThemeSwitch } from './theme-switch'

const meta = {
  component: ThemeSwitch,
  title: 'Components/ThemeSwitch'
} satisfies Meta<typeof ThemeSwitch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/**
 * Night sets `data-theme`; Auto (system) removes it, handing the theme back to the
 * system instead of pinning Day.
 */
export const SetsTheChoice: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = document.documentElement

    await userEvent.click(canvas.getByRole('radio', { name: 'Dark' }))
    // The theme turns inside a view transition's update callback, a frame after the press.
    await waitFor(() => expect(root).toHaveAttribute('data-theme', 'dark'))
    await expect(canvas.getByRole('radio', { name: 'Dark' })).toBeChecked()

    await userEvent.click(canvas.getByRole('radio', { name: 'Auto' }))
    await waitFor(() => expect(root).not.toHaveAttribute('data-theme'))
  }
}
