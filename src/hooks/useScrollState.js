import { useEffect, useState } from 'react'

// Runs `getValue` on scroll and resize (at most once per frame) and returns the result.
// `getValue` must be defined outside the component and return a string, number or boolean.
export default function useScrollState(getValue, initialValue) {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setValue(getValue())
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [getValue])

  return value
}
