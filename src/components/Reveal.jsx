import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../utils/motion.js'

// Fades its content in the first time it scrolls into view, or right away with `show`.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, show = false, children, ...props }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(prefersReducedMotion)
  const visible = seen || show

  useEffect(() => {
    if (visible) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setSeen(true)
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <Tag
      ref={ref}
      className={`${className} reveal${visible ? ' is-visible' : ''}`.trim()}
      style={delay ? { '--delay': `${delay}s` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  )
}
