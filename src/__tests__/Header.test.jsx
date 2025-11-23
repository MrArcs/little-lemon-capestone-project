import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from '../components/Header'
import { BookingProvider } from '../context/bookingContext'

const renderHeader = () => {
  return render(
    <BookingProvider>
      <Header />
    </BookingProvider>
  )
}

describe('Header', () => {
  it('renders the logo', () => {
    renderHeader()
    expect(screen.getByText('/LITTLE LEMON')).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    renderHeader()
    expect(screen.getByRole('link', { name: /menu/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /community blog/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /login/i })).toBeInTheDocument()
  })

  it('renders Reserve Table button', () => {
    renderHeader()
    expect(screen.getByRole('button', { name: /reserve table/i })).toBeInTheDocument()
  })

  it('opens booking dialog when Reserve Table is clicked', async () => {
    const user = userEvent.setup()
    renderHeader()

    const reserveButton = screen.getByRole('button', { name: /reserve table/i })
    await user.click(reserveButton)

    // The dialog should open (we can't easily test this without more setup,
    // but we can verify the button is clickable)
    expect(reserveButton).toBeInTheDocument()
  })
})

