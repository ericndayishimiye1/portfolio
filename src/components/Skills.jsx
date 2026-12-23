import { skills } from '../data/site.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead tag="Skills" title="My Skills">
          The tools and technologies I use every day to design and build websites.
        </SectionHead>

        <Reveal className="skills">
          <div className="skills-grid">
            {skills.map(({ name, level }) => (
              <div className="skill" key={name}>
                <div className="skill-head"><span>{name}</span><span>{level}%</span></div>
                <div className="skill-bar">
                  <span className="skill-fill" style={{ '--level': `${level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
