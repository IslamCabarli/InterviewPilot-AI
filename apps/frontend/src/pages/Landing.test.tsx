import { describe, it, expect } from 'vitest'
import { renderWithProviders, screen } from '../test/render'
import Landing from './Landing'

describe('Landing', () => {
  it('presents the product with a single main heading', () => {
    renderWithProviders(<Landing />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/müsahibəçi ilə hazırlaş/i)
  })

  it('links the primary call to action to registration', () => {
    renderWithProviders(<Landing />)

    expect(screen.getByRole('link', { name: 'Pulsuz başla' })).toHaveAttribute('href', '/register')
  })

  it('links to login from the header', () => {
    renderWithProviders(<Landing />)

    expect(screen.getAllByRole('link', { name: 'Daxil ol' })[0]).toHaveAttribute('href', '/login')
  })

  it('lists the updated core SaaS features including Live Coding and multilingual voice', () => {
    renderWithProviders(<Landing />)

    expect(screen.getByRole('heading', { name: 'Çoxdilli səsli müsahibə' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Live Coding tapşırıqları' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Ətraflı hesabat' })).toBeInTheDocument()
  })

  it('links to all 6 role-specific interview SEO tracks', () => {
    renderWithProviders(<Landing />)

    expect(
      screen.getByRole('link', { name: 'Backend Developer Müsahibəsi' }),
    ).toHaveAttribute('href', '/interviews/backend')
    expect(
      screen.getByRole('link', { name: 'Frontend & React Müsahibəsi' }),
    ).toHaveAttribute('href', '/interviews/frontend')
  })

  it('renders English and Russian localized variants including HeroPreview', () => {
    const { unmount } = renderWithProviders(<Landing locale="en" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/real-time AI interviewer/i)
    expect(screen.getByText('Backend interview')).toBeInTheDocument()
    expect(screen.getByText('Technical depth')).toBeInTheDocument()
    unmount()

    renderWithProviders(<Landing locale="ru" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/ИИ-интервьюером/i)
    expect(screen.getByText('Backend-собеседование')).toBeInTheDocument()
    expect(screen.getByText('Технические знания')).toBeInTheDocument()
  })

  it('renders the FAQ section for search and user guidance', () => {
    renderWithProviders(<Landing />)

    expect(
      screen.getByRole('heading', { name: 'Müsahibə hazırlığı haqqında suallar' }),
    ).toBeInTheDocument()
    expect(screen.getByText('InterviewPilot AI nədir və necə işləyir?')).toBeInTheDocument()
  })
})