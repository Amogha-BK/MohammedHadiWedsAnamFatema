import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from './ornaments'

const VIDEO_ID = '1lCLSSvzCwU'

type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  setVolume: (v: number) => void
  unMute: () => void
}
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer; PlayerState: { PLAYING: number; PAUSED: number; ENDED: number } }
    onYouTubeIframeAPIReady?: () => void
  }
}

export function useMusic() {
  const host = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const ready = useRef(false)
  const wantPlay = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const create = () => {
      if (!host.current || player.current || !window.YT?.Player) return
      player.current = new window.YT.Player(host.current, {
        videoId: VIDEO_ID,
        width: 1,
        height: 1,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1, modestbranding: 1, rel: 0 },
        events: {
          onReady: () => {
            ready.current = true
            player.current?.setVolume(70)
            if (wantPlay.current) {
              player.current?.unMute()
              player.current?.playVideo()
            }
          },
          onStateChange: (e: { data: number }) => {
            const S = window.YT!.PlayerState
            if (e.data === S.PLAYING) setPlaying(true)
            else if (e.data === S.PAUSED || e.data === S.ENDED) setPlaying(false)
          },
        },
      })
    }
    if (window.YT?.Player) create()
    else {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        prev?.()
        create()
      }
      if (!document.querySelector('script[data-yt-api]')) {
        const s = document.createElement('script')
        s.src = 'https://www.youtube.com/iframe_api'
        s.async = true
        s.dataset.ytApi = 'true'
        document.head.appendChild(s)
      }
    }
  }, [])

  const play = useCallback(() => {
    wantPlay.current = true
    if (ready.current && player.current) {
      player.current.unMute()
      player.current.playVideo()
    }
  }, [])

  const toggle = useCallback(() => {
    if (playing) {
      wantPlay.current = false
      player.current?.pauseVideo()
      setPlaying(false)
    } else play()
  }, [playing, play])

  return { host, playing, play, toggle }
}

export function MusicHost({ hostRef }: { hostRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div aria-hidden className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0">
      <div ref={hostRef} />
    </div>
  )
}

export function MusicButton({ playing, onToggle, visible }: { playing: boolean; onToggle: () => void; visible: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
      className={`fixed top-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-ivory/70 text-forest shadow-[0_6px_20px_-6px_rgba(37,66,49,0.35)] backdrop-blur-md transition-all duration-700 ease-out hover:scale-105 active:scale-95 ${
        visible ? 'opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
      }`}
      style={{ right: 'max(1rem, calc(50vw - 215px + 1rem))' }}
    >
      <span className="absolute inset-1 rounded-full border border-white/80" aria-hidden />
      {playing ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 0.25, 0.5, 0.15].map((d, i) => (
            <span key={i} className="eq-bar block h-4 w-[2.5px] rounded-full bg-sage" style={{ animationDelay: `${d}s` }} />
          ))}
        </span>
      ) : (
        <Icon.Music className="h-5 w-5" />
      )}
    </button>
  )
}
