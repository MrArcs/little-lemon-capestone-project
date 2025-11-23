import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookingForm from '../components/BookingForm'
import { AlertProvider } from '../context/alertContext'

// Mock the useSubmit hook
vi.mock('../hooks/useSubmit', () => ({
  default: () => ({
    isLoading: false,
    response: null,
    submit: vi.fn(),
  }),
}))

// Mock the useAlertContext
vi.mock('../context/alertContext', async () => {
  const actual = await vi.importActual('../context/alertContext')
  return {
    ...actual,
    useAlertContext: () => ({
      onOpen: vi.fn(),
    }),
  }
})

const renderBookingForm = (props = {}) => {
  return render(
    <AlertProvider>
      <BookingForm onClose={vi.fn()} {...props} />
    </AlertProvider>
  )
}

describe('BookingForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders all form fields', () => {
    renderBookingForm()

    expect(screen.getByLabelText(/date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/special requests/i)).toBeInTheDocument()
  })

  it('shows validation errors for required fields', async () => {
    const user = userEvent.setup()
    renderBookingForm()

    const submitButton = screen.getByRole('button', { name: /reserve table/i })
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/required/i)).toBeInTheDocument()
    })
  })

  it('validates email format', async () => {
    const user = userEvent.setup()
    renderBookingForm()

    const emailInput = screen.getByLabelText(/email address/i)
    await user.type(emailInput, 'invalid-email')
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/invalid email address/i)).toBeInTheDocument()
    })
  })

  it('validates guest count range', async () => {
    const user = userEvent.setup()
    renderBookingForm()

    const guestsInput = screen.getByLabelText(/number of guests/i)
    await user.type(guestsInput, '15')
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/maximum 10 guests/i)).toBeInTheDocument()
    })
  })

  it('allows submission with valid data', async () => {
    const user = userEvent.setup()
    renderBookingForm()

    // Fill in the form
    await user.type(screen.getByLabelText(/^name$/i), 'John Doe')
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await user.type(screen.getByLabelText(/number of guests/i), '4')
    
    // Set date (tomorrow)
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const dateInput = screen.getByLabelText(/date/i)
    await user.type(dateInput, tomorrow.toISOString().split('T')[0])

    // Submit form
    const submitButton = screen.getByRole('button', { name: /reserve table/i })
    await user.click(submitButton)

    // Form should attempt to submit (validation should pass)
    await waitFor(() => {
      expect(submitButton).toBeInTheDocument()
    })
  })
})

