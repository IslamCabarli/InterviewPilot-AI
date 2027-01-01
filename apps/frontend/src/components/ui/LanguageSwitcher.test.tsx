import { beforeEach, describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import { useLocaleStore } from '../../i18n/localeStore'
import { renderWithProviders, screen } from '../../test/render'
import Sidebar from '../shell/Sidebar'
import Topbar from '../shell/Topbar'
import LanguageSwitcher from './LanguageSwitcher'

describe('LanguageSwitcher in authenticated shell', () => {
  beforeEach(() => {
    localStorage.clear()
    useLocaleStore.getState().setLocale('az')
  })

  it('does not render language switcher in the authenticated Topbar', () => {
    renderWithProviders(<Topbar />, { route: '/dashboard' })

    expect(screen.queryByRole('button', { name: 'AZ' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'EN' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'RU' })).not.toBeInTheDocument()
  })

  it('switches the signed-in UI between AZ, EN, and RU and persists to localStorage', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <div>
        <LanguageSwitcher />
        <Sidebar />
      </div>,
      { route: '/settings' },
    )

    expect(screen.getByRole('link', { name: 'Yeni müsahibə' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('link', { name: 'New interview' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Settings' })).toBeInTheDocument()
    expect(localStorage.getItem('app_locale')).toBe('en')

    await user.click(screen.getByRole('button', { name: 'RU' }))
    expect(screen.getByRole('link', { name: 'Новое интервью' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Настройки' })).toBeInTheDocument()
    expect(localStorage.getItem('app_locale')).toBe('ru')

    await user.click(screen.getByRole('button', { name: 'AZ' }))
    expect(screen.getByRole('link', { name: 'Yeni müsahibə' })).toBeInTheDocument()
    expect(localStorage.getItem('app_locale')).toBe('az')
  })
})
