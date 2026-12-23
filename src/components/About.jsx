import { about, education, profile, stats } from '../data/site.js'
import { EmailLink, PhoneLink } from './ContactLinks.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

function EducationItem({ name, place, badge, icon, current }) {
  return (
    <li className="edu-item">
      <span className="edu-icon"><Icon name={icon} /></span>
      <div>
        <span className={current ? 'edu-badge edu-badge--now' : 'edu-badge'}>
          {current && <span className="status-dot" aria-hidden="true" />}
          {badge}
        </span>
        <h4 className="edu-name">{name}</h4>
        <span className="edu-place">{place}</span>
      </div>
    </li>
  )
}

function InfoItem({ icon, label, children }) {
  return (
    <li>
      <span className="info-icon"><Icon name={icon} /></span>
      <div>
        <span className="info-label">{label}</span>
        {children}
      </div>
    </li>
  )
}

function PersonalInfo() {
  return (
    <Reveal className="info-card" delay={0.15}>
      <h3 className="info-card-title">Personal Info</h3>
      <ul className="info-list">
        <InfoItem icon="user" label="Name"><span className="info-value">{profile.name}</span></InfoItem>
        <InfoItem icon="mail" label="Email"><EmailLink className="info-value" /></InfoItem>
        <InfoItem icon="phone" label="Phone"><PhoneLink className="info-value" /></InfoItem>
        <InfoItem icon="pin" label="Location"><span className="info-value">{profile.location}</span></InfoItem>
        <InfoItem icon="award" label="Experience"><span className="info-value">{profile.experience}</span></InfoItem>
        <InfoItem icon="check-circle" label="Freelance">
          <span className="info-value">
            <span className="status-dot" aria-hidden="true" />
            {profile.freelance}
          </span>
        </InfoItem>
      </ul>
    </Reveal>
  )
}

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <SectionHead tag="About Me" title={about.title} />

        <div className="about-grid">
          <Reveal className="about-text">
            <p className="about-lead">{about.lead}</p>
            <p>{about.text}</p>

            <h3 className="about-subtitle">Education</h3>
            <ul className="edu-list">
              {education.map((item) => <EducationItem key={item.name} {...item} />)}
            </ul>

            <div className="btn-row">
              <a href={profile.cv} className="btn btn-solid" download>
                <Icon name="download" />
                Download CV
              </a>
              <a href="#contact" className="btn btn-outline">Hire Me</a>
            </div>
          </Reveal>

          <PersonalInfo />
        </div>

        <ul className="stats">
          {stats.map(({ value, label, icon }, index) => (
            <Reveal as="li" className="stat-card" delay={index * 0.1} key={label}>
              <span className="stat-icon"><Icon name={icon} /></span>
              <div><strong>{value}</strong><span>{label}</span></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
