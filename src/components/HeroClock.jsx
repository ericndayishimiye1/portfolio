import { useEffect, useState } from 'react'
import { profile } from '../data/site.js'
import Icon from './Icon.jsx'

const timeOptions = { hour: 'numeric', minute: '2-digit', second: '2-digit' }

// Shows the visitor's own time if the time zone is missing or misspelled
function createClock({ timeZone, location }) {
  if (timeZone) {
    try {
      return { format: new Intl.DateTimeFormat('en-US', { ...timeOptions, timeZone }), label: location }
    } catch {
      // unknown time zone name: use the fallback below
    }
  }
  return { format: new Intl.DateTimeFormat('en-US', timeOptions), label: 'Local time' }
}

const clock = createClock(profile)

export default function HeroClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer
    // tick exactly on every full second
    const schedule = () => {
      timer = setTimeout(() => {
        setNow(new Date())
        schedule()
      }, 1000 - (Date.now() % 1000))
    }
    schedule()
    return () => clearTimeout(timer)
  }, [])

  return (
    <p className="hero-clock">
      <Icon name="clock" />
      <span className="hero-clock-time">{clock.format.format(now)}</span>
      <span className="hero-clock-meta">{clock.label}</span>
    </p>
  )
}
