import { services } from '../data/site.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Services() {
  return (
    <section className="section" id="service">
      <div className="container">
        <SectionHead tag="Service" title="What I Do For You">
          From the first idea to the finished product, I offer everything you need to build a strong online presence.
        </SectionHead>

        <div className="services-grid">
          {services.map(({ title, icon, text }, index) => (
            <Reveal as="article" className="service-card" delay={(index % 3) * 0.1} key={title}>
              <div className="service-icon"><Icon name={icon} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
