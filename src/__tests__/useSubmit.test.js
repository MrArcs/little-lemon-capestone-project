import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import useSubmit from '../hooks/useSubmit'

describe('useSubmit', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes with loading false and no response', () => {
    const { result } = renderHook(() => useSubmit())
    
    expect(result.current.isLoading).toBe(false)
    expect(result.current.response).toBe(null)
  })

  it('sets loading to true when submit is called', async () => {
    const { result } = renderHook(() => useSubmit())
    
    const submitPromise = result.current.submit('https://test.com', { firstName: 'John' })
    
    expect(result.current.isLoading).toBe(true)
    
    vi.advanceTimersByTime(2000)
    await submitPromise
    
    expect(result.current.isLoading).toBe(false)
  })

  it('returns a response after submission', async () => {
    const { result } = renderHook(() => useSubmit())
    
    const submitPromise = result.current.submit('https://test.com', { firstName: 'John' })
    vi.advanceTimersByTime(2000)
    await submitPromise
    
    await waitFor(() => {
      expect(result.current.response).not.toBe(null)
    })
    
    expect(result.current.response).toHaveProperty('type')
    expect(result.current.response).toHaveProperty('message')
  })
})

