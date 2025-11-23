import { useState } from "react"

/**
 * Utility function to simulate API delay
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} Promise that resolves after the delay
 */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Custom hook for form submission with simulated API call
 * 
 * This hook simulates an API call with a 2-second delay and randomly
 * returns success (50% chance) or error (50% chance) for demonstration purposes.
 * 
 * In a production environment, this would make an actual API call.
 * 
 * @returns {Object} Object containing:
 *   - isLoading: Boolean indicating if submission is in progress
 *   - response: Object with type ('success' | 'error') and message
 *   - submit: Function to submit form data
 * 
 * @example
 * const { isLoading, response, submit } = useSubmit()
 * await submit('https://api.example.com/bookings', formData)
 */
const useSubmit = () => {
  const [isLoading, setLoading] = useState(false)
  const [response, setResponse] = useState(null)

  /**
   * Submit form data to API endpoint
   * 
   * @param {string} url - API endpoint URL
   * @param {Object} data - Form data to submit
   * @returns {Promise<void>}
   */
  const submit = async (url, data) => {
    // Validate input data
    if (!data || typeof data !== 'object') {
      setResponse({
        type: 'error',
        message: 'Invalid form data. Please check your input and try again.',
      })
      return
    }

    // Validate required fields
    if (!data.firstName || !data.email || !data.date || !data.time || !data.guests) {
      setResponse({
        type: 'error',
        message: 'Please fill in all required fields.',
      })
      return
    }

    const random = Math.random()
    setLoading(true)
    
    // Clear previous response
    setResponse(null)
    
    try {
      // Simulate API call delay (2 seconds)
      await wait(2000)
      
      // Simulate random success/failure (50% chance each)
      if (random < 0.5) {
        throw new Error("Network error: Unable to process booking request")
      }
      
      // Success response with personalized message
      setResponse({
        type: 'success',
        message: `Thanks for your booking ${data.firstName}! Your table reservation for ${data.date} at ${data.time} for ${data.guests} ${data.guests === 1 ? 'guest' : 'guests'} has been confirmed. We'll send you a confirmation email shortly.`,
      })
    } catch (error) {
      // Error response with helpful message
      setResponse({
        type: 'error',
        message: error.message || 'Something went wrong while processing your booking. Please try again later or contact us directly.',
      })
    } finally {
      setLoading(false)
    }
  }

  return { isLoading, response, submit }
}

export default useSubmit

