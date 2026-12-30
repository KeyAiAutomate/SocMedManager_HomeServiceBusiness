import type React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight, FolderOpen, User, VideoCamera, Briefcase, Stack, ChatsCircle, SealCheck, ChartLineUp, CalendarDots, PencilLine, FilmSlate, ChartBar,
} from '@/components/slab'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { profile } from '@/data/profile'
import { HEADLINE_RESULTS, PROJECT_RESULTS } from '@/data/results'
import { SAMPLES, samplePath } from '@/data/samples'

/**
 * Home's showcase: one card per rail view, each an index of what that view
 * holds, each built from content the portfolio already ships. Every card is
 * a link. Nothing here invents a fact - the funnels, the tools, the clients
 * and the credentials are the same records the views render in full.
 *
 * Motion is transform-only on a clipped inner track, so a card never adds
 * height and Home stays a single viewport.
 */

/** Screenshots from the sample projects, each with a short tag. */
const PROJECT_SHOTS = [
  { src: '/images/work/lark-pair-1.jpg', tag: 'Photo posts' },
  { src: '/images/work/tann-pair-1.jpg', tag: 'Plumbing posts' },
  { src: '/images/work/dove-pair-1.jpg', tag: 'Cleaning posts' },
  { src: '/images/work/lark-pair-2.jpg', tag: 'Posts that build trust' },
  { src: '/images/work/lark-carousel-1.jpg', tag: 'Carousels' },
  { src: '/images/work/lark-pair-3.jpg', tag: 'Posts people save' },
  { src: '/images/work/tann-pair-2.jpg', tag: 'Cold weather posts' },
  { src: '/images/work/dove-pair-2.jpg', tag: 'Launch posts' },
  { src: '/images/work/lark-replies.jpg', tag: 'Reply guide' },
]

/** The five services on /services, in the same order. Each note is the
 *  outcome, so the card reads as results rather than a menu. */
const OFFERS = [
  { Icon: CalendarDots, title: 'Monthly Content Plan', note: 'A month ready to review' },
  { Icon: PencilLine, title: 'Captions & Graphics', note: 'Clear, friendly and on brand' },
  { Icon: FilmSlate, title: 'Short Videos', note: 'One idea at a time' },
  { Icon: ChatsCircle, title: 'Comments & Messages', note: 'Replies you have approved' },
  { Icon: ChartBar, title: 'Monthly Reports', note: 'What to do next' },
] as const


// Three photos of you, fanned (profile.about.fanSrcs). Small copies are fine - the fan shows them under 100px.
const PHOTOS = profile.about.fanSrcs

function CardHead({
  Icon,
  title,
  desc,
  children,
  arrow = true,
}: {
  Icon: typeof FolderOpen
  title: string
  desc: string
  /** Optional extra line under the description, e.g. proof chips. */
  children?: React.ReactNode
  arrow?: boolean
}) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      {children}
      {arrow && <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />}
    </header>
  )
}

/** Results card: verified numbers drifting up a clipped column, in the
 *  Testimonials card's frame (bento__card--quotes / bento__reviews). */
const RESULT_ROWS = [
  ...HEADLINE_RESULTS.map((r) => ({ value: r.value, label: r.label, project: r.project })),
  ...PROJECT_RESULTS.flatMap((p) => p.results.slice(0, 1).map((r) => ({ ...r, project: p.project }))),
]

function ResultsCard() {
  return (
    <Link to="/results" className="bento__card bento__card--quotes">
      <CardHead Icon={ChartLineUp} title="Results" desc="Finished work you can open and check." />
      <div className="bento__media bento__reviews" aria-hidden="true">
        <div className="bento__reviews-track">
          {[...RESULT_ROWS, ...RESULT_ROWS].map((r, i) => (
            <span key={i} className="bento__review">
              <span className="bento__result-value">{r.value}</span>
              <span className="bento__result-label">{r.label}</span>
              <span className="bento__review-work">{r.project}</span>
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default function HomeBento() {
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  return (
    <nav className="bento" aria-label="Explore the portfolio">
      {/* Projects: a screenshot from each case study drifts upward on a looped track. */}
      <div className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Sample Projects" desc="Three home service companies. Choose one." arrow={false}>
          <ul className="bento__names" role="list">
            {SAMPLES.map((s) => (
              <li key={s.key}>
                <Link to={samplePath(s)}>
                  {s.name}
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </CardHead>
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...PROJECT_SHOTS, ...PROJECT_SHOTS].map((shot, i) => (
              <span key={i} className="bento__shot">
                <img src={shot.src} alt="" loading="lazy" decoding="async" />
                <span className="bento__shot-tag">{shot.tag}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* About: a fanned stack of photos. */}
      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="Meet the person behind the posts, and how I work with you." />
        <div className="bento__media bento__fan" aria-hidden="true">
          {PHOTOS.map((src, i) => (
            <span key={src} className="bento__photo" style={{ ['--i' as string]: i }}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </Link>

      <Link to="/videos" className="bento__card bento__card--ai">
        <CardHead Icon={VideoCamera} title="Videos" desc="Home service samples and client videos. No one on camera." />
        <div className="bento__media bento__phones" aria-hidden="true">
          <img src="/images/work/cf-receipts.jpg" alt="" loading="lazy" decoding="async" />
          <img src="/images/work/cf-cash.jpg" alt="" loading="lazy" decoding="async" />
          <video src="/video/lark-ac-talking-loop.mp4" poster="/images/work/lark-video.jpg" muted loop playsInline autoPlay={!still} preload="metadata" />
        </div>
      </Link>

      {/* Past clients: real client work from before the home service niche. */}
      <Link to="/clients" className="bento__card bento__card--creds">
        <CardHead Icon={Briefcase} title="Past Clients" desc="Real videos and graphics for two businesses." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <Briefcase className="bento__badge-seal" size={72} weight="duotone" />
          </span>
          <span className="bento__badge-tag">
            <SealCheck size={14} weight="fill" />
            2 clients, 30 videos
          </span>
        </div>
      </Link>

      {/* Services: the five offers as a compact index. */}
      <Link to="/services" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="Services" desc="Everything your company’s social media needs, from the plan to the report." />
        <ul className="bento__media bento__offers" role="list">
          {OFFERS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </Link>

      <ResultsCard />
    </nav>
  )
}
