import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck, CheckCircle, Play, SealCheck } from '@/components/slab'
import { clientPoster } from '@/data/client-work'
import { clientStudies, pathFor } from '@/data/samples'

/**
 * Past Clients - /clients. Real client work only, and what
 * that experience brings to a home service business.
 */
const ADAPT = [
  { title: 'I learn your business', text: 'We start with your services, your service area and what customers ask you most.' },
  { title: 'I follow your brand', text: 'Your colors, fonts, logo and way of speaking stay the same in every post.' },
  { title: 'I choose a format that fits', text: 'A checklist for a season, a carousel for a repair, a short video for a common worry.' },
  { title: 'You approve it', text: 'Your technician checks every technical statement, and nothing is posted without your yes.' },
]

const FITS = [
  { skill: 'Plain explanations', kind: 'From bookkeeping', did: 'I explained money topics without jargon.', fit: 'For you: repairs explained in everyday words' },
  { skill: 'Finished on schedule', kind: 'From marketing', did: 'I turned a content calendar into finished posts.', fit: 'For you: a month of posts ready to approve' },
  { skill: 'No one on camera', kind: 'From both clients', did: 'I made 30 videos without filming anyone.', fit: 'For you: videos that don’t slow down your crew' },
  { skill: 'Home service practice', kind: 'Sample projects', did: 'I planned a month of posts for a fictional HVAC company and another for a fictional plumbing company.', fit: 'For you: a clear idea of how I would work' },
]

export default function ClientsView() {
  useEffect(() => {
    const prev = document.title
    document.title = `Past Clients - ${prev}`
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <article className="cs cl" aria-labelledby="clients-title">
      <header className="rs-head">
        <span className="cs-eyebrow">Past clients</span>
        <h1 className="cs-title" id="clients-title">Client experience I bring to home service businesses.</h1>
        <p className="cs-lede">
          Home service businesses are my niche now. Before that, I made 30 videos and 18 graphics for a bookkeeping company and a marketing group. This is that work, and how it helps your company.
        </p>
      </header>

      <section className="cs-section" aria-labelledby="clients-work">
        <h2 className="cs-h2" id="clients-work">Work I made for clients</h2>
        <div className="cl-clients">
          {clientStudies.map((c) => (
            <Link key={c.slug} to={pathFor(c.slug)} className="cl-client">
              <span className="cl-client__media">
                <span className="cl-client__reel">
                  {(c.videos ?? []).slice(0, c.slug === 'gmg-videos' ? 1 : 3).map((v) => (
                    <img key={v.id} src={clientPoster(v)} alt="" width={v.w} height={v.h} decoding="async" />
                  ))}
                </span>
                <span className="cl-client__play">
                  <Play size={12} weight="fill" aria-hidden="true" />
                  {c.videos?.length} videos{c.proof.length > 0 && `, ${c.proof.length} graphics`}
                </span>
              </span>
              <span className="cl-client__body">
                <span className="cs-kind cs-kind--client">
                  <SealCheck size={13} weight="fill" aria-hidden="true" /> Client project
                </span>
                <span className="cs-h2">{c.business}</span>
                <span className="cl-client__industry">{c.industry}</span>
                <span className="cl-client__text">{c.outcome}</span>
                <span className="rs-project__link">
                  See the work
                  <ArrowRight size={13} weight="bold" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="cs-section" aria-labelledby="clients-fit">
        <header className="cs-section__head">
          <span className="cs-eyebrow">What carries over</span>
          <h2 className="cs-h2" id="clients-fit">How this work helps a home service business</h2>
        </header>
        <ul className="cl-fits" role="list">
          {FITS.map((f) => (
            <li key={f.skill} className="cs-card">
              <span className="cl-fit__kind">{f.kind}</span>
              <h3 className="cs-h3">{f.skill}</h3>
              <p>{f.did}</p>
              <p className="cl-fit__made">{f.fit}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cs-section" aria-labelledby="clients-how">
        <header className="cs-section__head">
          <span className="cs-eyebrow">How I start</span>
          <h2 className="cs-h2" id="clients-how">My first steps with your company</h2>
        </header>
        <div className="cs-benefits">
          {ADAPT.map((a) => (
            <div key={a.title} className="cs-card cs-card--good">
              <CheckCircle size={18} weight="duotone" className="cs-card__icon" aria-hidden="true" />
              <h3 className="cs-h3">{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="cs-cta">
        <div>
          <h2 className="cs-cta__title">Not sure if I’m right for your company? Ask me.</h2>
          <p>Book a free call and tell me what your company needs. If I’m not the right person for it, I’ll say so.</p>
        </div>
        <div className="cs-cta__actions">
          <Link to="/contact" className="cs-btn cs-btn--primary">
            <CalendarCheck size={15} weight="duotone" aria-hidden="true" />
            Book a free call
          </Link>
          <Link to="/services" className="cs-btn">
            See the services
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </article>
  )
}
