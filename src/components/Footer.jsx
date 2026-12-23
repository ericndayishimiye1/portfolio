import { profile, socialLinks } from '../data/site.js'
import SocialLinks from './SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#home" className="logo logo--small">{profile.name}</a>
        <p className="copyright">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <SocialLinks links={socialLinks} small />
      </div>
    </footer>
  )
}
