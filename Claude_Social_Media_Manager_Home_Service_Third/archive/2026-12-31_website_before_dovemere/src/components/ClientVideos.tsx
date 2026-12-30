import { clientPoster, clientVideoSrc, type ClientVideo } from '@/data/client-work'

/** Only one client video plays at a time. */
function pauseOthers(el: HTMLVideoElement) {
  document.querySelectorAll('video.cv__video').forEach((v) => {
    if (v !== el) (v as HTMLVideoElement).pause()
  })
}

export function ClientVideoPlayer({ v, className = '' }: { v: ClientVideo; className?: string }) {
  return (
    <video
      className={`cv__video ${className}`}
      src={clientVideoSrc(v)}
      poster={clientPoster(v)}
      width={v.w}
      height={v.h}
      style={{ aspectRatio: `${v.w} / ${v.h}` }}
      controls
      playsInline
      preload="none"
      aria-label={v.title}
      onPlay={(e) => pauseOthers(e.currentTarget)}
    />
  )
}

/** Every finished video for one client. Nothing downloads until it is played. */
export default function ClientVideos({ videos }: { videos: ClientVideo[] }) {
  const tall = videos[0].h > videos[0].w
  return (
    <ul className={`cv${tall ? ' cv--tall' : ''}`} role="list">
      {videos.map((v) => (
        <li key={v.id} className="cv__item">
          <ClientVideoPlayer v={v} />
          <p className="cv__title">
            {v.title} <span>{v.length}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}
