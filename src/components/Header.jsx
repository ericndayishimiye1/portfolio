import { useEffect, useRef, useState } from 'react'
import { navItems, profile } from '../data/site.js'
import useScrollState from '../hooks/useScrollState.js'

const isPageScrolled = () => window.scrollY > 30

// The current section is the last one whose top has passed 1/3 of the screen
function getActiveSection() {
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  if (atBottom) return navItems.at(-1).id

  const marker = window.innerHeight / 3
  const passed = navItems.filter(({ id }) => {
    const section = document.getElementById(id)
    return section && section.getBoundingClientRect().top <= marker
  })
  return (passed.at(-1) ?? navItems[0]).id
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrollState(isPageScrolled, false)
  const activeId = useScrollState(getActiveSection, navItems[0].id)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  // Close the open menu with Escape, a click outside, or when the screen gets wide
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current.focus()
    }
    const onClick = (e) => {
      if (!headerRef.current.contains(e.target)) setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 992) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onClick)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onClick)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const headerClass = ['site-header', scrolled && 'is-scrolled', menuOpen && 'menu-open']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass} ref={headerRef}>
      <div className="container header-inner">
        <a href="#home" className="logo">{profile.name}</a>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-controls="primaryNav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle-bar" aria-hidden="true" />
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="primaryNav" aria-label="Main">
          <ul>
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={id === activeId ? 'nav-link is-active' : 'nav-link'}
                  aria-current={id === activeId ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
