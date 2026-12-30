import { ArrowLeft } from '@/components/slab'
import { useNavigate } from 'react-router-dom'
import { profile } from '@/data/profile'

const UPDATED = 'December 31, 2026'

export default function Privacy() {
  const navigate = useNavigate()

  return (
    <main className="legal-page" aria-label="Privacy Policy">
      <div className="legal-page__card">
        <button
          className="legal-page__back"
          onClick={() => navigate('/')}
          aria-label="Back to home"
        >
          <ArrowLeft weight="bold" size={15} aria-hidden="true" />
          Back to home
        </button>

        <h1 className="legal-page__title">Privacy Policy</h1>
        <p className="legal-page__updated">Last updated: {UPDATED}</p>

        <div className="legal-page__body">
          <h2>Who this covers</h2>
          <p>
            This portfolio is run by {profile.name}, a Home Service Social Media Manager based in the Philippines. In this
            policy, “I” and “me” mean {profile.firstName}.
          </p>

          <h2>The contact form</h2>
          <p>
            The form prepares an email with your name, email address and message. Nothing is sent until you press
            send in your own email app. Your message then arrives in my Gmail inbox.
          </p>

          <h2>What this site stores</h2>
          <p>
            This site has <strong>no analytics, advertising trackers or tracking cookies</strong>. Your theme and
            accessibility settings are saved in your own browser and are never sent to me.
          </p>

          <h2>How I use your details</h2>
          <p>
            I use them to reply to you and discuss your project. I don’t add you to a marketing list without asking,
            and I <strong>never sell your information</strong>. Please don’t send your customers’ private details through
            this form.
          </p>

          <h2>Your choices</h2>
          <p>You can ask me to show, correct or delete the information I hold about you.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy or your data: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </div>
    </main>
  )
}
