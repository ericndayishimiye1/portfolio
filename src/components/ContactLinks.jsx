import { profile } from '../data/site.js'

export function EmailLink({ className }) {
  const [user, domain] = profile.email.split('@')
  return (
    <a className={className} href={`mailto:${profile.email}`}>
      {user}<wbr />@{domain}
    </a>
  )
}

export function PhoneLink({ className }) {
  return (
    <a className={className} href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
      {profile.phone}
    </a>
  )
}
