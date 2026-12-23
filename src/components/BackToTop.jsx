import useScrollState from '../hooks/useScrollState.js'
import Icon from './Icon.jsx'

const isFarDown = () => window.scrollY > 600

export default function BackToTop() {
  const visible = useScrollState(isFarDown, false)
  return (
    <a href="#home" className={visible ? 'back-to-top is-visible' : 'back-to-top'} aria-label="Back to top">
      <Icon name="arrow-up" />
    </a>
  )
}
