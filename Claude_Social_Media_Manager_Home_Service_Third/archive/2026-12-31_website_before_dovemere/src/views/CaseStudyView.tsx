import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Flask,
  MagnifyingGlassPlus,
  SealCheck,
  User,
  XCircle,
} from '@/components/slab'
import ClientVideos, { ClientVideoPlayer } from '@/components/ClientVideos'
import Lightbox from '@/components/Lightbox'
import SectionNav, { type SectionNavItem } from '@/components/SectionNav'
import { SAMPLES, clientStudies, partsOf, pathFor, sampleOf, samplePath } from '@/data/samples'
import { findCaseStudy, shotAspect, type CaseStudy } from '@/data/case-studies'

/**
 * One case study, written for the client reading it: their problem first,
 * then what was built, the proof, and what changes for them. Every case study
 * uses the same order so two of them can be compared side by side.
 */

function useMeta(c: CaseStudy | undefined) {
  useEffect(() => {
    if (!c) return
    const prevTitle = document.title
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const prevDesc = desc?.content
    document.title = `${sampleOf(c.slug)?.main === c.slug ? c.business : c.title} - Case Study | ${prevTitle}`
    if (desc) desc.content = c.outcome
    return () => {
      document.title = prevTitle
      if (desc && prevDesc !== undefined) desc.content = prevDesc
    }
  }, [c])
}

/* ---------- Sections ---------- */

/** The sections every case study has, in page order, for the sticky bar. */
const NAV_ITEMS: SectionNavItem[] = [
  { id: 'cs-problem', label: 'The problem' },
  { id: 'cs-solution', label: 'What I made' },
  { id: 'cs-before-after', label: 'Before & after' },
  { id: 'cs-proof', label: 'The work' },
  { id: 'cs-testing', label: 'Checks' },
  { id: 'cs-benefits', label: 'What you get' },
]

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="cs-section__head">
      <span className="cs-eyebrow">{eyebrow}</span>
      <h2 className="cs-h2">{title}</h2>
    </header>
  )
}

export default function CaseStudyView() {
  const { slug } = useParams()
  const { pathname } = useLocation()
  // /projects/larkstead shows that sample's main case study.
  const named = SAMPLES.find((s) => s.key === slug)
  const c = findCaseStudy(named ? named.main : slug)
  useMeta(c)

  const [open, setOpen] = useState<number | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const photos = c?.photoPosts ?? []
  const videos = c?.videos ?? []
  // With a video at the top, the hero picture is not on the page, so the viewer skips it.
  const lead = c && !c.heroVideo ? [c.hero] : []
  const shots = c ? [...lead, ...photos, ...c.proof] : []
  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length])
  const show = (i: number, el: HTMLElement) => {
    triggerRef.current = el
    setOpen(i)
  }

  if (!c) return <Navigate to={pathname.startsWith('/clients') ? '/clients' : samplePath(SAMPLES[0])} replace />
  // Links shared before each project had its own page still work.
  if (pathname.replace(/\/$/, '') !== pathFor(c.slug)) return <Navigate to={pathFor(c.slug)} replace />

  const sample = sampleOf(c.slug)
  const isMain = sample?.main === c.slug
  const forWho = 'company'
  const nextOf = <T,>(list: T[], item: T) => list[(list.indexOf(item) + 1) % list.length]
  const nextSample = sample && SAMPLES.length > 1 ? nextOf(SAMPLES, sample) : undefined
  const nextClient = nextOf(clientStudies, c)
  const next = !sample
    ? { to: pathFor(nextClient.slug), label: `Next client: ${nextClient.business}` }
    : isMain && nextSample
      ? { to: samplePath(nextSample), label: `Next: ${nextSample.name}` }
      : isMain
        ? { to: '/clients', label: 'See past clients' }
        : { to: samplePath(sample), label: `Back to ${sample.name}` }

  return (
    <article className="cs" aria-labelledby="cs-title">
      {!isMain && (
        <Link to={sample ? samplePath(sample) : '/clients'} className="cs-back">
          <ArrowLeft size={14} weight="bold" aria-hidden="true" />
          {sample ? sample.name : 'Past clients'}
        </Link>
      )}

      {/* ---------- Hero ---------- */}
      <header className="cs-hero">
        <div className="cs-hero__text">
          <div className="cs-hero__tags">
            <span className="cs-eyebrow">{isMain ? c.title : c.problem}</span>
            {c.kind === 'client' ? (
              <span className="cs-kind cs-kind--client">
                <SealCheck size={13} weight="fill" aria-hidden="true" /> Client project
              </span>
            ) : (
              <span className="cs-kind">
                <Flask size={13} weight="duotone" aria-hidden="true" /> Sample project
              </span>
            )}
          </div>
          <h1 className="cs-title" id="cs-title">{isMain ? c.business : c.title}</h1>
          <p className="cs-lede">{c.summary}</p>
          <dl className="cs-meta">
            <div>
              <dt>{c.kind === 'client' ? 'Client' : 'Sample business'}</dt>
              <dd>{c.business}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{c.industry}</dd>
            </div>
            <div>
              <dt>Made with</dt>
              <dd className="cs-tools">
                {c.tools.map((t) => (
                  <span key={t.name} className="cs-tool">
                    {t.icon && <img src={t.icon} alt="" width={16} height={16} decoding="async" />}
                    {t.name}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        {c.heroVideo ? (
          <ClientVideoPlayer v={c.heroVideo} className={`cv-hero${c.heroVideo.h > c.heroVideo.w ? ' cv-hero--tall' : ''}`} />
        ) : (
          <button
            type="button"
            className="cs-shot cs-hero__shot"
            style={{ aspectRatio: shotAspect(c.hero, 0.75, 2.4) }}
            onClick={(e) => show(0, e.currentTarget)}
            aria-label={`Enlarge: ${c.hero.alt}`}
          >
            <img src={c.hero.src} alt={c.hero.alt} width={c.hero.w} height={c.hero.h} fetchPriority="high" decoding="async" />
            <span className="cs-shot__zoom" aria-hidden="true">
              <MagnifyingGlassPlus size={16} weight="bold" />
            </span>
          </button>
        )}
      </header>

      {c.kind === 'sample' && (
        <p className="cs-note">
          <Flask size={15} weight="duotone" aria-hidden="true" />
          <span>
            <strong>Sample project.</strong> {c.business} is a fictional company I created to show how I work. It has no real customers or results. Research, writing and design were done with AI assistance.
          </span>
        </p>
      )}

      {/* ---------- Stats ---------- */}
      <ul className="cs-stats" aria-label="Project at a glance">
        {c.stats.map((s) => (
          <li key={s.label} className="cs-stat">
            <span className="cs-stat__value">{s.value}</span>
            <span className="cs-stat__label">{s.label}</span>
          </li>
        ))}
      </ul>

      {/* ---------- Sticky section bar: highlights the section being read ---------- */}
      <SectionNav items={NAV_ITEMS} label="Sections of this case study" resetKey={c.slug} />

      {/* ---------- Problem ---------- */}
      <section id="cs-problem" className="cs-section snav-target">
        <SectionHead eyebrow="The problem" title="What needed to change" />
        <div className="cs-pains">
          {c.pains.map((p) => (
            <div key={p.title} className="cs-card">
              <XCircle size={18} weight="duotone" className="cs-card__icon cs-card__icon--bad" aria-hidden="true" />
              <h3 className="cs-h3">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="cs-fit">
          <span className="cs-fit__label">
            <User size={14} weight="bold" aria-hidden="true" /> Sounds familiar? This fits:
          </span>
          <ul>
            {c.fitFor.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Solution ---------- */}
      <section id="cs-solution" className="cs-section snav-target">
        <SectionHead eyebrow="The solution" title="What I made" />
        <div className="cs-split">
          <ul className="cs-built">
            {c.built.map((b) => (
              <li key={b}>
                <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <ol className="cs-steps" aria-label="How it works">
            {c.steps.map((s, i) => (
              <li key={s.title} className="cs-step">
                <span className="cs-step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="cs-step__body">
                  <span className="cs-step__title">{s.title}</span>
                  <span className="cs-step__text">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Before / after ---------- */}
      <section id="cs-before-after" className="cs-section snav-target">
        <SectionHead eyebrow="Before and after" title="What changes day to day" />
        <div className="cs-ba" role="table" aria-label="Before and after">
          <div className="cs-ba__row cs-ba__row--head" role="row">
            <span role="columnheader">Before</span>
            <span role="columnheader">After</span>
          </div>
          {c.beforeAfter.map((r) => (
            <div key={r.before} className="cs-ba__row" role="row">
              <span role="cell" className="cs-ba__before">
                <XCircle size={16} weight="duotone" aria-hidden="true" />
                {r.before}
              </span>
              <span role="cell" className="cs-ba__after">
                <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                {r.after}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Proof ---------- */}
      <section id="cs-proof" className="cs-section snav-target">
        <SectionHead eyebrow="The work" title="See the work" />
        {videos.length > 0 && (
          <>
            <h3 className="cs-h3">Videos ({videos.length})</h3>
            <ClientVideos videos={videos} />
            {c.proof.length > 0 && <h3 className="cs-h3 cs-h3--gap">{c.proofTitle} ({c.proof.length})</h3>}
          </>
        )}
        {photos.length > 0 && (
          <>
            <h3 className="cs-h3">Photo posts</h3>
            <div className="cs-gallery cs-gallery--rows">
              {photos.map((s, i) => (
                <figure key={s.src} className="cs-figure">
                  <button
                    type="button"
                    className="cs-shot"
                    style={{ aspectRatio: shotAspect(s) }}
                    onClick={(e) => show(i + lead.length, e.currentTarget)}
                    aria-label={`Enlarge: ${s.alt}`}
                  >
                    {/* Every screenshot shows whole, in a box of its own shape. */}
                    <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
                    <span className="cs-shot__zoom" aria-hidden="true">
                      <MagnifyingGlassPlus size={16} weight="bold" />
                    </span>
                  </button>
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
            <h3 className="cs-h3">{c.proofTitle}</h3>
          </>
        )}
        {c.proof.length > 0 && (
          <div className={`cs-gallery${c.proof.length === 4 ? ' cs-gallery--two' : ''}${videos.length > 0 ? ' cs-gallery--rows' : ''}`}>
            {c.proof.map((s, i) => (
              <figure key={s.src} className="cs-figure">
                <button
                  type="button"
                  className="cs-shot"
                  style={{ aspectRatio: shotAspect(s) }}
                  onClick={(e) => show(i + lead.length + photos.length, e.currentTarget)}
                  aria-label={`Enlarge: ${s.alt}`}
                >
                  {/* Every screenshot shows whole, in a box of its own shape. */}
                  <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
                  <span className="cs-shot__zoom" aria-hidden="true">
                    <MagnifyingGlassPlus size={16} weight="bold" />
                  </span>
                </button>
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* ---------- Testing ---------- */}
      <section id="cs-testing" className="cs-section snav-target">
        <SectionHead eyebrow="Checks" title="Checked before it is delivered" />
        <div className="cs-split">
          <p className="cs-testing">{c.testing.summary}</p>
          <ul className="cs-fixes">
            {c.testing.fixes.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Benefits ---------- */}
      <section id="cs-benefits" className="cs-section snav-target">
        <SectionHead eyebrow={`For your ${forWho}`} title="What you get" />
        <div className="cs-benefits">
          {c.benefits.map((b) => (
            <div key={b.title} className="cs-card cs-card--good">
              <CheckCircle size={18} weight="duotone" className="cs-card__icon" aria-hidden="true" />
              <h3 className="cs-h3">{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
        <p className="cs-human">
          <User size={16} weight="duotone" aria-hidden="true" />
          <span>
            <strong>What stays with the client:</strong> {c.human}
          </span>
        </p>
      </section>

      {/* ---------- The guide, report and video of the same sample ---------- */}
      {sample && isMain && (
        <section className="cs-section">
          <SectionHead eyebrow="Also in this project" title={`More work for ${sample.name}`} />
          <div className="cs-parts">
            {[
              ...partsOf(sample).map((p) => ({ to: pathFor(p.slug), img: p.card.src, title: p.title, text: p.outcome, link: 'Open it' })),
              { to: `/videos#${sample.video.id}`, img: sample.video.img, title: sample.video.title, text: 'A finished short video made for this sample.', link: 'Watch it' },
            ].map((p) => (
              <Link key={p.to} to={p.to} className="cl-client">
                <span className="cl-client__media"><img src={p.img} alt="" loading="lazy" decoding="async" /></span>
                <span className="cl-client__body">
                  <span className="cs-h3">{p.title}</span>
                  <span className="cl-client__text">{p.text}</span>
                  <span className="rs-project__link">
                    {p.link}
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ---------- CTA ---------- */}
      <aside className="cs-cta">
        <div>
          <h2 className="cs-cta__title">Want this for your {forWho}?</h2>
          <p>Book a free call. Tell me what you post today, and I will suggest a small project to start with.</p>
        </div>
        <div className="cs-cta__actions">
          <Link to="/contact" className="cs-btn cs-btn--primary">
            Book a free call
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </Link>
          <Link to={next.to} className="cs-btn">
            {next.label}
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      {open !== null && <Lightbox shots={shots} index={open} onClose={close} onStep={step} />}
    </article>
  )
}
