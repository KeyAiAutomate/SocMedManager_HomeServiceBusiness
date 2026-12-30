import { ChatsCircle, SealCheck, User } from '@/components/slab'

/** Home's first band: who I am, what I do and who I help, in one look. */
const FACTS = [
  { Icon: User, label: 'Who I am', title: 'A Home Service Social Media Manager', note: 'Virtual assistant, US hours' },
  { Icon: ChatsCircle, label: 'What I do', title: 'Plan, write, design and report', note: 'Facebook, Instagram, TikTok and more' },
  { Icon: SealCheck, label: 'Who I help', title: 'Home service businesses', note: 'HVAC, plumbing and cleaning first' },
] as const

export default function WhoStrip() {
  return (
    <div className="home__glass home__glass--tools">
      <ul className="who" role="list" aria-label="About me in short">
        {FACTS.map(({ Icon, label, title, note }) => (
          <li key={label} className="who__item">
            <span className="who__icon" aria-hidden="true"><Icon size={20} weight="fill" /></span>
            <span className="who__text">
              <span className="who__label">{label}</span>
              <span className="who__title">{title}</span>
              <span className="who__note">{note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
