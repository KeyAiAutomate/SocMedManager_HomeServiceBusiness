import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle,
  FileText,
  MapTrifold,
  RocketLaunch,
  ShieldCheck,
  PencilLine,
  ChartBar,
} from '@/components/slab'
import type { Icon } from '@/components/slab'
import Autopilot, { TOOLS } from '@/components/Autopilot'
import { pathFor } from '@/data/samples'

/** Services: five offers, each linked to an example, then the method and workflow. */

/* ---------- The services ---------- */

const CANVA = '/icons/tools/canva.svg'
const CLAUDE = '/icons/ai/claude-color.svg'
const SHEETS = '/icons/tools/google-sheets.svg'
const GCAL = '/icons/tools/google-calendar.svg'
const META = '/icons/tools/meta.svg'

type Service = {
  index: string
  title: string
  description: string
  /** The outcome, in two or three words. */
  chip: string
  logos: string[]
  bullets: string[]
  bestFor: string
  /** The case study that proves it. */
  proof: { slug?: string; to?: string; label: string }
}

const SERVICES: Service[] = [
  { index: '01', title: 'Monthly Content Plan', description: 'A month of topics built around your services, the season and your customers’ questions.', chip: 'No empty weeks', logos: [SHEETS, GCAL],
    bullets: ['Content pillars and a monthly calendar', 'Topics matched to the services you want to book', 'Deadlines that leave time for approval'],
    bestFor: 'Companies that post only when the schedule is quiet', proof: { slug: 'hvac-content-month', label: 'See the content month' } },
  { index: '02', title: 'Captions & Graphics', description: 'Plain, friendly posts that explain one idea at a time.', chip: 'Easy to understand', logos: [CANVA, CLAUDE],
    bullets: ['Captions for Facebook, Instagram, TikTok, YouTube and LinkedIn', 'Photo posts, carousels and checklists', 'Alt text for people who use screen readers'],
    bestFor: 'Teams with good job photos but no time to write', proof: { slug: 'plumbing-content-month', label: 'See the graphics' } },
  { index: '03', title: 'Short Videos', description: 'Videos that answer one homeowner question, with no filming needed.', chip: 'No camera needed', logos: [CLAUDE, META],
    bullets: ['Script and storyboard for your review', 'Voiceover, music and brand colors', 'Vertical or wide formats'],
    bestFor: 'Companies where nobody wants to be on camera', proof: { to: '/videos', label: 'Watch the samples' } },
  { index: '04', title: 'Comments & Messages', description: 'Friendly replies that pass bookings, prices and safety messages to your team.', chip: 'Faster replies', logos: [META, SHEETS],
    bullets: ['Replies from a guide you approve', 'Safety messages and repair questions sent to your team', 'Clear steps for complaints and mistakes'],
    bestFor: 'Offices where several people answer messages', proof: { slug: 'reply-and-approval-guide', label: 'See the reply guide' } },
  { index: '05', title: 'Monthly Reports', description: 'A short report that shows what worked, what didn’t and what to do next.', chip: 'Clear next steps', logos: [SHEETS],
    bullets: ['The main point at the top', 'Inquiries tracked, not only likes', 'Decisions for the next month'],
    bestFor: 'Owners and office managers who want the short version', proof: { slug: 'monthly-report', label: 'See the sample report' } },
]

/* ---------- Every build includes ---------- */

const INCLUDES: { title: string; body: string; Icon: Icon }[] = [
  { title: 'You approve everything', body: 'Nothing goes live without a clear yes from your team.', Icon: CheckCircle },
  { title: 'Homeowner privacy', body: 'I keep addresses and customer details out of public posts.', Icon: ShieldCheck },
  { title: 'Sources for facts', body: 'You can see where each technical fact comes from.', Icon: FileText },
  { title: 'Honest reporting', body: 'You see what missed the goal as well as what worked.', Icon: ChartBar },
]

/* ---------- The method ---------- */

type Stage = {
  index: string
  label: string
  body: string
  Icon: Icon
  chips: string[]
}

const STAGES: Stage[] = [
  { index: '01', label: 'Plan', body: 'On a free call we agree on your goal, your services and who approves the posts.', Icon: MapTrifold, chips: ['Free call', 'Clear goal', 'Monthly calendar'] },
  { index: '02', label: 'Create & approve', body: 'I send the captions, graphics and videos. You ask for changes and approve the final version.', Icon: PencilLine, chips: ['Drafts', 'Feedback', 'Written approval'] },
  { index: '03', label: 'Post & improve', body: 'I schedule the approved posts, check them once they are live and report what we learned.', Icon: RocketLaunch, chips: ['Scheduling', 'Replies', 'Monthly report'] },
]

/** The tool marks, stacked horizontally on white tiles (same as Projects). */
function Marks({ logos }: { logos: string[] }) {
  return (
    <span className="bento__logos" aria-hidden="true">
      {logos.map((src) => (
        <span key={src} className="bento__logo">
          <img src={src} alt="" width={22} height={22} decoding="async" />
        </span>
      ))}
    </span>
  )
}

/* ---------- The page ---------- */

export default function ServicesGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="services-title">
      <header className="pgrid__head sgrid__head">
        <span className="pgrid__eyebrow">Services</span>
        <h1 className="pgrid__title" id="services-title">
          Keep your company’s social media active without adding to your day.
        </h1>
        <p className="pgrid__lede">
          I plan, write and design your posts, then keep replies and reports organized. Every service is made for home service businesses, and each one links to an example you can open.
        </p>
        <div className="sgrid__head-actions">
          <Link to="/contact" className="sgrid__btn sgrid__btn--primary">
            <CalendarCheck size={16} weight="duotone" aria-hidden="true" />
            Book a free call
          </Link>
          <Link to="/clients" className="sgrid__btn">
            See past clients
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div className="home__glass sgrid__glass">
        {/* The five services, each tied to the build that proves it. */}
        <div className="sgrid__offers">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title">What I can do for your company</h2>
            <p className="sgrid__offers-sub">Start with one. Each service links to an example.</p>
          </div>
          <ul className="bento sgrid__services" role="list">
            {SERVICES.map((s) => (
              <li key={s.title} className="bento__card sgrid__service">
                <span className="bento__head">
                  <span className="sgrid__service-top">
                    <Marks logos={s.logos} />
                    <span className="sgrid__service-index" aria-hidden="true">{s.index} / 05</span>
                  </span>
                  <h3 className="bento__title sgrid__service-title">{s.title}</h3>
                  <span className="bento__desc">{s.description}</span>
                </span>
                <span className="sgrid__chip">{s.chip}</span>
                <ul className="sgrid__bullets" role="list">
                  {s.bullets.map((b) => (
                    <li key={b} className="sgrid__bullet">
                      <CheckCircle size={15} weight="duotone" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <span className="sgrid__service-foot">
                  <span className="sgrid__best">
                    <span className="sgrid__best-label">Best for</span>
                    {s.bestFor}
                  </span>
                  <Link to={s.proof.to ?? pathFor(s.proof.slug ?? '')} className="sgrid__proof">
                    {s.proof.label}
                    <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* What comes with every build: the reasons to trust the work. */}
        <ul className="sgrid__includes" role="list" aria-label="Included in every project">
          {INCLUDES.map(({ title, body, Icon: IncIcon }) => (
            <li key={title} className="sgrid__include">
              <span className="sgrid__include-icon" aria-hidden="true">
                <IncIcon size={18} weight="duotone" />
              </span>
              <span className="sgrid__include-text">
                <span className="sgrid__include-title">{title}</span>
                <span className="sgrid__include-body">{body}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* One dark plate: how a project runs, in three steps. */}
        <div className="sgrid__method" aria-labelledby="method-title">
          <div className="sgrid__method-copy">
            <span className="sgrid__method-eyebrow">How we work</span>
            <h2 className="sgrid__method-title" id="method-title">
              Plan. Create. Improve.
              <br />
              <span>Three steps, no guesswork.</span>
            </h2>
            <p className="sgrid__method-sub">
              You always know what is being posted, when and who approved it.
            </p>
          </div>

          <ol className="sgrid__stages" role="list">
            {STAGES.map((s, i) => {
              const StageIcon = s.Icon
              return (
                <li key={s.index} className="sgrid__stage" style={{ '--i': i } as CSSProperties}>
                  <span className="sgrid__stage-ghost" aria-hidden="true">{s.index}</span>
                  <span className="sgrid__stage-icon" aria-hidden="true">
                    <StageIcon size={22} weight="duotone" />
                  </span>
                  <h3 className="sgrid__stage-label">{s.label}.</h3>
                  <p className="sgrid__stage-body">{s.body}</p>
                  <ul className="sgrid__stage-chips" role="list" aria-label={`${s.label} includes`}>
                    {s.chips.map((c) => (
                      <li key={c} className="sgrid__stage-chip">{c}</li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>

        {/* The live workflow: the lead-to-booking build, animated. */}
        <div className="sgrid__flow">
          <header className="sgrid__flow-head">
            <div className="sgrid__flow-copy">
              <span className="sgrid__flow-eyebrow">Content workflow</span>
              <h2 className="sgrid__flow-title">From a homeowner’s question to an approved post.</h2>
              <p className="sgrid__flow-sub">
                Every post is drafted, checked and reviewed before it is scheduled. If approval comes late, we use an approved backup or leave the day empty.
              </p>
            </div>
            <ul className="sgrid__flow-tools" role="list" aria-label="Tools that power this flow">
              {TOOLS.map(({ Icon: ToolIcon, label }) => (
                <li key={label} className="sgrid__flow-tool">
                  <ToolIcon size={14} weight="duotone" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </header>
          <div className="sgrid__flow-main">
            <Autopilot compact maxScale={1.08} />
          </div>
        </div>

        {/* Close: one clear next step. */}
        <aside className="sgrid__cta">
          <div className="sgrid__cta-copy">
            <h2 className="sgrid__cta-title">Not sure where to start?</h2>
            <p>
              Book a free call. Tell me what your company posts today and what takes up your time, and I will suggest a first step.
            </p>
          </div>
          <div className="sgrid__cta-actions">
            <Link to="/contact" className="sgrid__btn sgrid__btn--primary">
              <CalendarCheck size={16} weight="duotone" aria-hidden="true" />
              Book a free call
            </Link>
            <Link to="/clients" className="sgrid__btn sgrid__btn--ghost">
              See past clients
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
