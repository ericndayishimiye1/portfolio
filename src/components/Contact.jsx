import { profile, socialLinks } from '../data/site.js'
import ContactForm from './ContactForm.jsx'
import { EmailLink, PhoneLink } from './ContactLinks.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SocialLinks from './SocialLinks.jsx'

function ContactItem({ icon, label, children }) {
  return (
    <li>
      <span className="contact-icon"><Icon name={icon} /></span>
      <div><span className="contact-label">{label}</span>{children}</div>
    </li>
  )
}

export default function Contact() {
  return (
    <section className="section section--alt" id="contact">
      <div className="container contact-grid">
        <Reveal className="contact-info">
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p>Have a project in mind or just want to say hello? Send me a message and I will get back to you as soon as possible.</p>

          <ul className="contact-list">
            <ContactItem icon="mail" label="Email"><EmailLink /></ContactItem>
            <ContactItem icon="phone" label="Phone"><PhoneLink /></ContactItem>
            <ContactItem icon="pin" label="Location"><span>{profile.location}</span></ContactItem>
          </ul>

          <SocialLinks links={socialLinks} />
        </Reveal>

        <ContactForm />
      </div>
    </section>
  )
}
