import { describe, expect, it } from 'vitest'
import { renderWithProviders, screen } from '../test/render'
import Logo from './Logo'

describe('Logo', () => {
  it('renders a textless image logo mark linking to the home page', () => {
    renderWithProviders(<Logo />)

    const link = screen.getByRole('link', { name: 'InterviewPilot AI' })
    expect(link).toHaveAttribute('href', '/')
    expect(link.textContent?.trim()).toBe('')

    const img = link.querySelector('img')
    expect(img).not.toBeNull()
    expect(img).toHaveAttribute('src')
  })
})
