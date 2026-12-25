import { useState } from 'react'
import { projectFilters, projects } from '../data/site.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

function ProjectCard({ project, delay, isLastOdd, show }) {
  const { title, categoryLabel, image, alt, imagePosition, link, newTab } = project
  const linkProps = newTab ? { href: link, target: '_blank', rel: 'noopener' } : { href: link }

  return (
    <Reveal as="article" className={isLastOdd ? 'work-card is-last-odd' : 'work-card'} delay={delay} show={show}>
      <a className="work-thumb" {...linkProps} aria-label={`View project: ${title}${newTab ? ' (opens in a new tab)' : ''}`}>
        <img src={image} alt={alt} loading="lazy" style={{ objectPosition: imagePosition }} />
      </a>
      <div className="work-body">
        <div>
          <span className="work-cat">{categoryLabel}</span>
          <h3 className="work-title">{title}</h3>
        </div>
        <a className="work-link" {...linkProps} aria-label={`Open ${title}${newTab ? ' (opens in a new tab)' : ''}`}>
          <Icon name="arrow-right" />
        </a>
      </div>
    </Reveal>
  )
}

export default function Portfolio() {
  // null until the visitor first picks a filter, '' after they close one
  const [filter, setFilter] = useState(null)
  // projects stay hidden until their button is chosen
  const visible = projects.filter((project) => project.category === filter)

  return (
    <section className="section section--alt" id="portfolio">
      <div className="container">
        <SectionHead tag="Portfolio" title="My Recent Work">
          A selection of projects I have designed and built for clients and for myself.
        </SectionHead>

        <Reveal className="filter-bar" role="group" aria-label="Filter projects" show={filter !== null}>
          {projectFilters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={id === filter ? 'filter-btn is-active' : 'filter-btn'}
              aria-pressed={id === filter}
              // choosing the active filter again hides its projects
              onClick={() => setFilter(id === filter ? '' : id)}
            >
              {label}
            </button>
          ))}
        </Reveal>

        <div className="work-grid">
          {visible.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={(index % 3) * 0.1}
              // CSS centres a lone last card on tablets (2-column grid)
              isLastOdd={visible.length % 2 === 1 && index === visible.length - 1}
              show // at once, instead of waiting for a scroll
            />
          ))}
        </div>
        {visible.length === 0 && (
          <p className="work-empty" role="status">
            {filter ? 'New work is coming soon.' : 'Choose a category above to see my work.'}
          </p>
        )}
      </div>
    </section>
  )
}
