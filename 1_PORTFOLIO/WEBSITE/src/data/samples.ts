import { caseStudies, findCaseStudy, type CaseStudy } from './case-studies'

/**
 * The sample projects. Each one has its own page and its own button in the
 * menu, named after the (fictional) company. `main` is the case study shown on
 * that page; `parts` are its guide and report, one level below it. Add the next
 * sample project here.
 */
export type Sample = { key: string; name: string; place: string; main: string; parts: string[]; video: { id: string; title: string; img: string } }

export const SAMPLES: Sample[] = [
  { key: 'larkstead', name: 'Larkstead Heating & Air', place: 'HVAC company', main: 'hvac-content-month', parts: ['reply-and-approval-guide', 'monthly-report'],
    video: { id: 'your-ac-is-talking', title: 'Your AC Is Talking', img: '/images/work/lark-video.jpg' } },
  { key: 'tannerbrook', name: 'Tannerbrook Plumbing', place: 'Plumbing company', main: 'plumbing-content-month', parts: ['freeze-emergency-guide', 'red-tag-report'],
    video: { id: 'wheres-your-shutoff', title: 'Where’s Your Shutoff?', img: '/images/work/tann-video.jpg' } },
  { key: 'dovemere', name: 'Dovemere Home Cleaning', place: 'New cleaning company', main: 'cleaning-company-launch', parts: ['opening-week-plan', 'first-40-homes-report'],
    video: { id: 'card-on-your-counter', title: 'The Card on Your Counter', img: '/images/work/dove-video.jpg' } },
]

export const samplePath = (s: Sample) => `/projects/${s.key}`
export const clientStudies = caseStudies.filter((c) => c.kind === 'client')

/** The sample a case study belongs to; undefined for client work. */
export const sampleOf = (slug: string) => SAMPLES.find((s) => s.main === slug || s.parts.includes(slug))

/** Where a case study lives: its sample's page, below it, or under Past Clients. */
export function pathFor(slug: string) {
  const s = sampleOf(slug)
  if (!s) return `/clients/${slug}`
  return s.main === slug ? samplePath(s) : `${samplePath(s)}/${slug}`
}

export const partsOf = (s: Sample) => s.parts.map(findCaseStudy).filter((c): c is CaseStudy => !!c)
