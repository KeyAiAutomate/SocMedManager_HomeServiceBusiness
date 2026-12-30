import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, CalendarCheck, CheckCircle, Flask, Play } from '@/components/slab'
import { WALKTHROUGHS, type Walkthrough } from '@/data/videos'

/**
 * VideosView - /videos: client videos.
 *
 * A video plays from YouTube (unlisted) through the IFrame Player API, or from
 * a file the site serves when it has `src`. Each
 * has a chapter list beside it: a click jumps to that moment and plays, and
 * the chapter being played is highlighted. Starting one video pauses the
 * other. Uses the case-study frame and type (case-study.css);
 * videos.css adds the player layout and the chapter list.
 */

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/* ---------- YouTube IFrame Player API (only the parts used here) ---------- */
type YTPlayer = {
  getCurrentTime: () => number
  seekTo: (s: number, allowSeekAhead: boolean) => void
  playVideo: () => void
  pauseVideo: () => void
  destroy: () => void
}
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string
      host?: string
      playerVars?: Record<string, number | string>
      events?: { onStateChange?: (e: { data: number }) => void }
    },
  ) => YTPlayer
  PlayerState: { PLAYING: number }
}
declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

let ytReady: Promise<YTNamespace> | null = null
function loadYouTube(): Promise<YTNamespace> {
  if (ytReady) return ytReady
  ytReady = new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT)
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev?.()
      if (window.YT) resolve(window.YT)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.async = true
    document.head.appendChild(s)
  })
  return ytReady
}

// Every player on the page, so starting one can pause the others.
const players = new Set<YTPlayer>()

function VideoBlock({ v }: { v: Walkthrough }) {
  const mount = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    let cancelled = false
    let timer = 0

    const tick = () => {
      const now = player.current?.getCurrentTime() ?? 0
      let i = 0
      v.chapters.forEach((c, n) => {
        if (c.t <= now + 0.25) i = n
      })
      setActive(i)
    }

    const onPlaying = (p: YTPlayer) => {
      // Only one video plays at a time.
      players.forEach((other) => {
        if (other !== p) other.pauseVideo()
      })
      timer = window.setInterval(tick, 500)
    }

    // A video file served by the site: wrap the <video> element in the same
    // small interface as the YouTube player so chapters work the same way.
    if (v.src && mount.current) {
      const el = document.createElement('video')
      el.src = v.src
      if (v.poster) el.poster = v.poster
      el.controls = true
      el.playsInline = true
      el.preload = 'metadata'
      const p: YTPlayer = {
        getCurrentTime: () => el.currentTime,
        seekTo: (t) => {
          el.currentTime = t
        },
        playVideo: () => void el.play().catch(() => {}),
        pauseVideo: () => el.pause(),
        destroy: () => {
          el.pause()
          el.remove()
        },
      }
      el.addEventListener('play', () => {
        window.clearInterval(timer)
        onPlaying(p)
      })
      el.addEventListener('pause', () => window.clearInterval(timer))
      el.addEventListener('seeked', tick)
      mount.current.appendChild(el)
      player.current = p
      players.add(p)
    } else void loadYouTube().then((YT) => {
      if (cancelled || !mount.current) return
      // YouTube replaces the element it is given with its iframe, so hand it a
      // child React does not manage.
      const slot = document.createElement('div')
      mount.current.appendChild(slot)
      const p = new YT.Player(slot, {
        videoId: v.youtubeId ?? '',
        host: 'https://www.youtube-nocookie.com',
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onStateChange: (e) => {
            window.clearInterval(timer)
            if (e.data === YT.PlayerState.PLAYING) onPlaying(p)
            tick()
          },
        },
      })
      player.current = p
      players.add(p)
    })

    return () => {
      cancelled = true
      window.clearInterval(timer)
      if (player.current) {
        players.delete(player.current)
        player.current.destroy()
        player.current = null
      }
    }
  }, [v])

  const jump = (t: number) => {
    const p = player.current
    if (!p) return
    p.seekTo(t, true)
    p.playVideo()
    setActive(v.chapters.findIndex((c) => c.t === t))
  }

  return (
    <section className="cs-section vw-video" id={v.id} aria-labelledby={`${v.id}-title`}>
      <header className="cs-section__head">
        <span className="cs-eyebrow">
          {v.kind === 'sample' ? 'Home service sample' : 'Client video'} · {v.length}
        </span>
        <h2 className="cs-h2" id={`${v.id}-title`}>
          {v.title}
        </h2>
        <p className="cs-lede">{v.summary}</p>
      </header>

      <div className="vw-player">
        <div ref={mount} className="vw-frame" aria-label={`Video: ${v.title}`} />
        <nav className="vw-chapters" aria-label={`Chapters: ${v.title}`}>
          <h3 className="vw-chapters__title">Chapters</h3>
          <ol>
            {v.chapters.map((c, n) => (
              <li key={c.t}>
                <button
                  type="button"
                  className={`vw-chapter${n === active ? ' is-active' : ''}`}
                  aria-current={n === active ? 'step' : undefined}
                  onClick={() => jump(c.t)}
                >
                  <span className="vw-chapter__t">{clock(c.t)}</span>
                  <span className="vw-chapter__label">{c.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="cs-benefits">
        {v.notes.map((note) => (
          <div key={note.title} className="cs-card cs-card--good">
            <CheckCircle size={18} weight="duotone" className="cs-card__icon" aria-hidden="true" />
            <h3 className="cs-h3">{note.title}</h3>
            {note.body && <p>{note.body}</p>}
            {note.points && (
              <ul className="vw-points">
                {note.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function VideosView() {
  useEffect(() => {
    const prev = document.title
    document.title = `Videos - ${prev}`
    return () => {
      document.title = prev
    }
  }, [])

  // A sample project links to its own video (/videos#id). The shell resets the
  // scroll on every route change, so wait a frame before jumping.
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }), 120)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <article className="cs vw" aria-labelledby="videos-title">
      <header className="vw-head">
        <span className="cs-eyebrow">Videos</span>
        <h1 className="cs-title" id="videos-title">
          Videos that answer real questions.
        </h1>
        <p className="cs-lede">
          Start with three home service samples, then see three videos I made for clients. Click any chapter to jump to that part.
        </p>
        <ul className="vw-jump" role="list" aria-label="Jump to a video">
          {WALKTHROUGHS.map((v, i) => (
            <li key={v.id}>
              <a href={`#${v.id}`} onClick={(e) => {
                // The panel, not the document, scrolls on desktop: scroll the
                // section into view instead of relying on the hash.
                e.preventDefault()
                document.getElementById(v.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}>
                <Play size={13} weight="fill" aria-hidden="true" />
                {i + 1}. {v.title}
                <span className="vw-jump__len">{v.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      {WALKTHROUGHS.map((v) => (
        <VideoBlock key={v.id} v={v} />
      ))}

      <p className="cs-note">
        <Flask size={15} weight="duotone" aria-hidden="true" />
        <span>
          <strong>About these videos.</strong> The first three are samples for fictional companies. The other three were made for real clients. All were made with AI assistance, including the voiceovers. The people, votes, comments and amounts shown are examples.
        </span>
      </p>

      <aside className="cs-cta">
        <div>
          <h2 className="cs-cta__title">Want videos like these for your company?</h2>
          <p>Book a free call. Tell me the question people ask you most, and we can start there.</p>
        </div>
        <div className="cs-cta__actions">
          <Link to="/contact" className="cs-btn cs-btn--primary">
            <CalendarCheck size={15} weight="duotone" aria-hidden="true" />
            Book a free call
          </Link>
          <Link to="/clients" className="cs-btn">
            See past clients
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </article>
  )
}
