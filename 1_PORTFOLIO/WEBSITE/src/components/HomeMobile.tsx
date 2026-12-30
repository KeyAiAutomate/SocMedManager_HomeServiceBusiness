import { Link } from 'react-router-dom'
import { SealCheck, CaretRight, Stack, ChartLineUp } from '@/components/slab'
import { profile } from '@/data/profile'
import { HEADLINE_RESULTS } from '@/data/results'
import { SAMPLES, samplePath } from '@/data/samples'
import ProfileName from './ProfileName'
import QuickMenu from './QuickMenu'

/**
 * Home on a phone, the parts the rail and the bento used to carry:
 *
 *   HomeProfile  avatar, name, verified mark, handle and the QuickMenu
 *                (theme + accessibility) - the rail's identity block, laid flat
 *   HomeStats    three proof facts (profile.stats), each named by a glyph so
 *                it reads at a glance
 *   HomeExplore  one shelf card per rail view in a snap row, then the first
 *                testimonial as a video stage
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          <ProfileName />
          <SealCheck size={16} weight="fill" className="hprofile__verified" aria-label={profile.verifiedLabel} />
        </span>
        <span className="hprofile__handle">
          <span>{profile.handle}</span>
          <span>{profile.role}</span>
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

/** The rail's social row: the rail is hidden on phones and tablets. */
export function HomeSocials() {
  return (
    <ul className="hsocials" role="list" aria-label="Social profiles">
      {profile.socials.map(({ label, href, iconPath }) => (
        <li key={label}>
          <a className="hsocials__link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <span
              className="hsocials__icon"
              style={{ ['--icon-url' as string]: `url('${iconPath}')` }}
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const TILE_LIST = [
  { label: 'Sample project', to: samplePath(SAMPLES[0]), title: SAMPLES[0].name, desc: 'A month of posts for an HVAC company.', img: '/images/work/lark-pair-1.jpg' },
  { label: 'Sample project', to: samplePath(SAMPLES[1]), title: SAMPLES[1].name, desc: 'Posts for new homeowners.', img: '/images/work/tann-pair-1.jpg' },
  { label: 'Sample project', to: samplePath(SAMPLES[2]), title: SAMPLES[2].name, desc: 'A launch for a new cleaning company.', img: '/images/work/dove-pair-1.jpg' },
  { label: 'Past clients', to: '/clients', title: 'Work for real clients', desc: 'Videos and graphics for two businesses.', img: '/images/work/gmg-poll.jpg' },
  { label: 'Services', to: '/services', title: 'What I can do for your company', desc: 'Five services, each with an example you can open.', Icon: Stack },
  { label: 'Videos', to: '/videos', title: 'Watch three home service samples', desc: 'Plus three videos made for clients.', img: '/images/work/lark-video.jpg' },
  { label: 'Results', to: '/results', title: 'Completed work', desc: 'Planned posts, graphics and client videos.', Icon: ChartLineUp, accent: true },
  { label: 'About', to: '/about', title: `Hi, I'm ${profile.firstName}.`, desc: 'Who I am and how I work with you.', img: profile.about.fanSrcs[0] },
]

const TILES = TILE_LIST.map((t, i) => ({ ...t, n: String(i + 1).padStart(2, '0') }))

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.to}>
            <Link to={t.to} className={`htile${'accent' in t && t.accent ? ' htile--accent' : ''}`}>
              {'img' in t ? (
                <span className="htile__media"><img className="htile__img" src={t.img} alt="" loading="lazy" /></span>
              ) : (
                <span className="htile__media htile__glyph"><t.Icon size={52} weight="duotone" aria-hidden="true" /></span>
              )}
              <span className="htile__body">
                <span className="htile__n">{t.n} {t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

        <>
          <div className="hsec">
            <h2 className="hsec__title">
              <Link to="/results" className="hsec__link">
                Completed work
                <CaretRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </h2>
          </div>
          <ul className="hresults" role="list">
            {HEADLINE_RESULTS.map((r) => (
              <li key={r.label} className="hresults__item">
                <span className="hresults__value">{r.value}</span>
                <span className="hresults__label">{r.label}</span>
              </li>
            ))}
          </ul>
        </>
    </>
  )
}
