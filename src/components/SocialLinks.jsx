import Icon from './Icon.jsx'

export default function SocialLinks({ links, small = false }) {
  return (
    <ul className={small ? 'social social--small' : 'social'}>
      {links.map(({ name, icon, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener" aria-label={`${name} (opens in a new tab)`}>
            <Icon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
