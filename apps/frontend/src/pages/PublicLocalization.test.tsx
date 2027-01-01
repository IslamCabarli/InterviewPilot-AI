import { afterEach, describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { useLocaleStore } from '../i18n/localeStore'
import { renderWithProviders, screen } from '../test/render'
import Login from './Login'
import NotFound from './NotFound'
import Pricing from './Pricing'
import Privacy from './Privacy'
import QuestionGuidePage from './QuestionGuidePage'
import QuestionsHub from './QuestionsHub'
import Terms from './Terms'
import TrackLanding from './TrackLanding'

describe('Public & Auth pages localization (AZ / EN / RU)', () => {
  afterEach(() => {
    useLocaleStore.getState().setLocale('az')
  })

  it('switches Pricing page in-place between AZ, EN, and RU via header switcher', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Pricing />, { route: '/pricing' })

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Şəffaf qiymətlər/i)

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Transparent pricing/i)
    expect(screen.getByText('20 full AI interview sessions per month')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'RU' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Прозрачные цены/i)
    expect(screen.getByText('20 полных ИИ-сессий собеседований в месяц')).toBeInTheDocument()
  })

  it('translates Terms (with Refund Policy & Contact) and Privacy (with Gemini API) into EN and RU', () => {
    useLocaleStore.getState().setLocale('en')
    const { unmount } = renderWithProviders(<Terms />, { route: '/terms' })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Terms of Service')
    expect(screen.getByText('5. Refund Policy')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'aipilotinterview@gmail.com' })).toBeInTheDocument()
    unmount()

    useLocaleStore.getState().setLocale('ru')
    const { unmount: unmountRu } = renderWithProviders(<Privacy />, { route: '/privacy' })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Политика конфиденциальности/i)
    expect(screen.getByText('6. Сторонние сервисы')).toBeInTheDocument()
    expect(screen.getByText('Google Gemini API')).toBeInTheDocument()
    unmountRu()
  })

  it('translates TrackLanding, QuestionsHub, and QuestionGuidePage into EN and RU', () => {
    useLocaleStore.getState().setLocale('en')
    const { unmount: u1 } = renderWithProviders(
      <Routes>
        <Route path="/interviews/:slug" element={<TrackLanding />} />
      </Routes>,
      { route: '/interviews/backend' },
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Backend Developer Technical Interview Simulator & Questions',
    )
    u1()

    useLocaleStore.getState().setLocale('ru')
    const { unmount: u2 } = renderWithProviders(<QuestionsHub />, { route: '/questions' })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Вопросы на технических и HR-интервью/i,
    )
    u2()

    const { unmount: u3 } = renderWithProviders(
      <Routes>
        <Route path="/questions/:slug" element={<QuestionGuidePage />} />
      </Routes>,
      { route: '/questions/backend-laravel-sql-musahibe-suallari' },
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Вопросы на собеседование по Backend, Laravel и SQL/i,
    )
    expect(screen.getByText('Весь банк вопросов')).toBeInTheDocument()
    u3()
  })

  it('translates Login (including validation) and NotFound into EN and RU', async () => {
    const user = userEvent.setup()
    useLocaleStore.getState().setLocale('en')
    const { unmount } = renderWithProviders(<Login />, { route: '/login' })

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome back')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
    unmount()

    useLocaleStore.getState().setLocale('ru')
    renderWithProviders(<NotFound />, { route: '/missing' })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Страница не найдена')
  })
})
