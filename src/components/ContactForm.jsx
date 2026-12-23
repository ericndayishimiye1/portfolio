import { useState } from 'react'
import { formspreeId, profile } from '../data/site.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

const text = (data, field) => String(data.get(field) ?? '').trim()

function openEmailApp({ name, email, subject, message }) {
  const body = `${message}\n\n${name}\n${email}`
  window.location.href =
    `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// Returns { ok, reason }; reason is Formspree's own explanation, if it gave one
async function sendToFormspree(data) {
  try {
    const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })
    if (response.ok) return { ok: true }
    const json = await response.json()
    return { ok: false, reason: json.errors?.map((error) => error.message).join(', ') }
  } catch {
    return { ok: false }
  }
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

    if (!formspreeId) {
      openEmailApp({ name, subject, email: text(data, 'email'), message: text(data, 'message') })
      setStatus({ text: 'Thank you! Your email app is opening with your message ready to send.' })
      form.reset()
      return
    }

    data.set('_subject', subject)
    setSending(true)
    setStatus({ text: 'Sending your message...' })
    const { ok, reason } = await sendToFormspree(data)
    setSending(false)

    if (ok) {
      setStatus({ text: "Thank you! Your message has been sent. I'll get back to you soon." })
      form.reset()
    } else {
      setStatus({
        isError: true,
        text: `Sorry, your message could not be sent${reason ? ` (${reason})` : ''}. Please email me directly at `,
      })
    }
  }

  return (
    <Reveal as="form" className="contact-form" delay={0.15} onSubmit={handleSubmit}>
      {/* Spam trap: hidden from people, bots fill it in and Formspree ignores them */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="cf-gotcha">Leave this field empty</label>
        <input id="cf-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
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

      <p className={status?.isError ? 'form-status is-error' : 'form-status'} role="status" aria-live="polite">
        {status?.text}
        {status?.isError && <><a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
      </p>
    </Reveal>
  )
}
