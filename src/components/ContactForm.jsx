import { useState } from 'react'
import { contactFormEmail, profile } from '../data/site.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

const text = (data, field) => String(data.get(field) ?? '').trim()

// Resolves to true only if FormSubmit confirms that it accepted the message
async function sendMessage(data) {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${contactFormEmail}`, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })
    const json = await response.json()
    return response.ok && String(json.success) === 'true'
  } catch {
    return false
  }
}

// Link that opens the visitor's email app with their message already filled in
function mailtoLink({ name, email, subject, message }) {
  const body = `${message}\n\n${name}\n${email}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function ContactForm() {
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  // The browser checks the required fields before this runs
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = text(data, 'name')
    const subject = text(data, 'subject') || `New message from ${name}`

    data.set('_subject', subject)
    data.set('_template', 'table')
    setSending(true)
    setStatus({ text: 'Sending your message...' })
    const sent = await sendMessage(data)
    setSending(false)

    if (sent) {
      setStatus({ text: "Thank you! Your message has been sent. I'll get back to you soon." })
      form.reset()
    } else {
      setStatus({
        text: 'Sorry, your message could not be sent from here. ',
        mailto: mailtoLink({ name, subject, email: text(data, 'email'), message: text(data, 'message') }),
      })
    }
  }

  return (
    <Reveal as="form" className="contact-form" delay={0.15} onSubmit={handleSubmit}>
      {/* Spam trap: hidden from people, bots fill it in and FormSubmit ignores them */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="cf-gotcha">Leave this field empty</label>
        <input id="cf-gotcha" name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="cf-name">Your Name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="John Smith" required />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Your Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="john@example.com" required />
        </div>
        <div className="field field--full">
          <label htmlFor="cf-subject">Subject</label>
          <input id="cf-subject" name="subject" type="text" placeholder="Project inquiry" />
        </div>
        <div className="field field--full">
          <label htmlFor="cf-message">Message</label>
          <textarea id="cf-message" name="message" rows={6} placeholder="Tell me about your project..." required />
        </div>
      </div>

      <button type="submit" className="btn btn-solid" disabled={sending}>
        Send Message
        <Icon name="send" />
      </button>

      <p className={status?.mailto ? 'form-status is-error' : 'form-status'} role="status" aria-live="polite">
        {status?.text}
        {status?.mailto && <><a href={status.mailto}>Send it with your email app instead</a>.</>}
      </p>
    </Reveal>
  )
}
