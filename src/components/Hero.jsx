import { profile } from '../data/site.js'
import useTypewriter from '../hooks/useTypewriter.js'
import HeroClock from './HeroClock.jsx'

function TypedName() {
  const { text, isTyping } = useTypewriter(profile.typedWords)
  return (
    <span className="hero-iam" aria-hidden="true">
      I Am <span className="typed-text">{text}</span>
      <span className={isTyping ? 'typed-cursor is-typing' : 'typed-cursor'} />
    </span>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-content">
          <HeroClock />
          <h1 className="hero-heading">
            <span className="hero-hello">Hello!</span>
            <span className="visually-hidden">I Am {profile.name}, {profile.role}</span>
            <TypedName />
          </h1>
          <p className="hero-text">{profile.intro}</p>
          <a href="#portfolio" className="btn btn-outline">See Portfolio</a>
        </div>
      </div>

      <div className={profile.photoFramed ? 'hero-photo hero-photo--framed' : 'hero-photo'}>
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="880" height="1030" />
      </div>
    </section>
  )
}
