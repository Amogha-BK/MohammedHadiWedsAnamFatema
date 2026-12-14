import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { EmbossBranch, EmbossPeonyRelief, Floral, Icon, LeafPearlDivider, Pearl } from './ornaments'

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const SOFT = 'cubic-bezier(0.65, 0, 0.35, 1)'
/* Staged reveal timeline (ms) */
const T = { seal: 0, ribbon: 650, flap: 1600, flapDur: 1400, card: 2800, fade: 4700, done: 5500 }

function Lace({ side }: { side: 'left' | 'right' }) {
  return (
    <svg aria-hidden className={`pointer-events-none absolute top-0 h-full w-7 opacity-80 ${side === 'left' ? 'left-0' : 'right-0 -scale-x-100'}`}>
      <defs>
        <pattern id={`lace-${side}`} width="28" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 0h10a11 11 0 0 1 0 22H0z" fill="#fbf9f4" />
          <path d="M10 0a11 11 0 0 1 0 22" fill="none" stroke="#e2d9ca" strokeWidth=".7" />
          <circle cx="11" cy="11" r="3.2" fill="none" stroke="#ddd3c2" strokeWidth=".7" />
          <circle cx="11" cy="11" r="1" fill="#ddd3c2" />
          <circle cx="17" cy="11" r=".9" fill="#e2d9ca" />
          <circle cx="4" cy="4" r="1.1" fill="none" stroke="#e2d9ca" strokeWidth=".6" />
          <circle cx="4" cy="18" r="1.1" fill="none" stroke="#e2d9ca" strokeWidth=".6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#lace-${side})`} />
    </svg>
  )
}

function WaxSeal() {
  const edge = useMemo(() => {
    const pts: string[] = []
    const n = 72
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2
      const r = 47 + Math.sin(a * 7) * 1.4 + Math.sin(a * 13 + 1) * 0.9 + Math.cos(a * 5) * 0.8
      pts.push(`${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`)
    }
    return `M${pts.join('L')}Z`
  }, [])
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#f8f4ea" />
          <stop offset=".75" stopColor="#e9e0cf" />
          <stop offset="1" stopColor="#d3c7b1" />
        </radialGradient>
        <radialGradient id="waxInner" cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#fbf8f1" />
          <stop offset="1" stopColor="#ebe3d3" />
        </radialGradient>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#5a4a30" floodOpacity=".35" />
        </filter>
      </defs>
      <path d={edge} fill="url(#wax)" filter="url(#sealShadow)" />
      <circle cx="50" cy="50" r="36" fill="url(#waxInner)" />
      {/* debossed rim: dark top-left, light bottom-right */}
      <circle cx="50" cy="50" r="36" fill="none" stroke="#cbbfa8" strokeWidth="1.6" transform="translate(-.5 -.5)" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#ffffff" strokeWidth="1" transform="translate(.6 .6)" />
      <circle cx="50" cy="50" r="32.5" fill="none" stroke="#d9cfbd" strokeWidth=".4" strokeDasharray="1 1.6" />
      <g fontFamily="'Cormorant Garamond', serif" fontSize="25" fontWeight="500" textAnchor="middle">
        <text x="50.6" y="54.6" fill="#ffffff">M&amp;A</text>
        <text x="50" y="54" fill="#bfb29a">M&amp;A</text>
      </g>
      <g transform="translate(50 66)" stroke="#a9b3a2" strokeWidth=".8" fill="#b8c1b0">
        <path d="M0 5V-3" fill="none" />
        <path d="M0 2C-3 0-6 0-7 1C-5 3-2 3 0 2Z" />
        <path d="M0 2C3 0 6 0 7 1C5 3 2 3 0 2Z" />
        <path d="M0-1C-2-3-4-3-5-2C-4 0-2 0 0-1Z" />
        <path d="M0-1C2-3 4-3 5-2C4 0 2 0 0-1Z" />
      </g>
    </svg>
  )
}

function RibbonHalf({ side, open }: { side: 'left' | 'right'; open: boolean }) {
  const isLeft = side === 'left'
  const style: CSSProperties = {
    transition: `transform 1300ms ${EASE} ${T.ribbon}ms, opacity 1000ms ease-out ${T.ribbon + 400}ms`,
    transform: open ? `translateX(${isLeft ? '-55%' : '55%'}) rotate(${isLeft ? -4 : 4}deg)` : 'none',
    opacity: open ? 0 : 1,
  }
  const gid = `rib-${side}`
  return (
    <div className="pointer-events-none absolute inset-0" style={style} aria-hidden>
      {/* horizontal band */}
      <div
        className="absolute top-[49%] h-[13%] shadow-[0_3px_6px_-2px_rgba(60,70,55,0.35)]"
        style={{
          left: isLeft ? '-4%' : '50%',
          right: isLeft ? '50%' : '-4%',
          background: `repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 4px),
            linear-gradient(180deg, rgba(102,122,104,.78) 0%, rgba(150,166,148,.72) 30%, rgba(122,140,123,.8) 62%, rgba(96,115,98,.86) 100%)`,
          borderRadius: isLeft ? '2px 0 0 2px' : '0 2px 2px 0',
          clipPath: isLeft
            ? 'polygon(0 6%, 100% 0, 100% 100%, 0 94%)'
            : 'polygon(0 0, 100% 6%, 100% 94%, 0 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: isLeft
              ? 'linear-gradient(90deg, transparent 60%, rgba(60,80,62,.35) 100%)'
              : 'linear-gradient(270deg, transparent 60%, rgba(60,80,62,.35) 100%)',
          }}
        />
      </div>
      {/* draped tail */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2={isLeft ? '-0.4' : '1.4'} y2="1">
            <stop offset="0" stopColor="#6c8270" stopOpacity=".9" />
            <stop offset=".45" stopColor="#97a996" stopOpacity=".78" />
            <stop offset="1" stopColor="#6f8271" stopOpacity=".88" />
          </linearGradient>
        </defs>
        {isLeft ? (
          <>
            <path d="M48 58C43 70 34 86 18 112L30 114C38 96 45 80 52 62Z" fill={`url(#${gid})`} />
            <path d="M48 58C43 70 34 86 18 112" fill="none" stroke="#56695a" strokeWidth=".35" opacity=".6" />
            <path d="M44 72C40 82 33 94 26 106" fill="none" stroke="#fff" strokeWidth=".5" opacity=".18" />
          </>
        ) : (
          <>
            <path d="M52 58C58 72 68 90 84 113L95 108C80 88 66 72 48 62Z" fill={`url(#${gid})`} />
            <path d="M95 108C80 88 66 72 48 62" fill="none" stroke="#56695a" strokeWidth=".35" opacity=".6" />
            <path d="M58 72C64 82 72 94 82 104" fill="none" stroke="#fff" strokeWidth=".5" opacity=".18" />
          </>
        )}
      </svg>
    </div>
  )
}

const FOLD_BG = 'linear-gradient(160deg, #faf7f0 0%, #f2ece1 60%, #ebe4d7 100%)'
const FLAP_CLIP = 'polygon(0 0, 100% 0, 50% 62%)'

export default function Envelope({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false)
  const [fade, setFade] = useState(false)

  useEffect(() => {
    if (!open) return
    const t1 = setTimeout(() => setFade(true), T.fade)
    const t2 = setTimeout(onDone, T.done)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [open, onDone])

  const handleOpen = () => {
    if (open) return
    setOpen(true)
    onOpen()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center"
      style={{ transition: `opacity 800ms ${SOFT}`, opacity: fade ? 0 : 1, pointerEvents: fade ? 'none' : 'auto' }}
    >
      <div className="paper relative flex h-full w-full max-w-[430px] flex-col items-center justify-between overflow-hidden px-6 py-[max(2rem,5vh)] shadow-[0_0_60px_rgba(80,66,44,0.18)]">
        <Lace side="left" />
        <Lace side="right" />
        <Floral corner="tl" size={190} className="-left-6 -top-6" depth={0} />
        <Floral corner="br" size={210} className="-bottom-8 -right-6" depth={0} />

        <p
          className="relative z-10 text-center text-[1.35rem] leading-snug text-forest/90"
          style={{ transition: `opacity 700ms ease-out ${T.flap - 400}ms, transform 900ms ${EASE} ${T.flap - 400}ms`, opacity: open ? 0 : 1, transform: open ? 'translateY(-12px)' : 'none' }}
        >
          With all our love,
          <br />
          we invite you to share our joy
        </p>

        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open the invitation"
          className="group relative z-10 my-6 aspect-square w-[min(84vw,350px,50vh)] cursor-pointer select-none outline-none"
          style={{
            perspective: '1400px',
            containerType: 'inline-size',
            transition: `transform 1400ms ${EASE} ${T.flap}ms`,
            transform: open ? 'translateY(12%)' : 'none',
          }}
        >
          {/* envelope body (inner liner visible once opened) */}
          <div className="absolute inset-0 overflow-hidden rounded-[4px] shadow-[0_24px_40px_-18px_rgba(70,56,34,0.45),0_2px_6px_rgba(70,56,34,0.12)]" style={{ background: 'linear-gradient(180deg,#e6dece,#efe8dc 55%)' }} />

          {/* inner card rising out */}
          <div
            className="absolute inset-x-[7%] top-[5%] z-[5] h-[82%] rounded-[3px] border border-hairline bg-ivory shadow-[0_-6px_18px_-8px_rgba(70,56,34,0.3)]"
            style={{ transition: `transform 1300ms ${EASE} ${T.card}ms`, transform: open ? 'translateY(-46%)' : 'none' }}
          >
            <div className="absolute inset-[3.5%] rounded-[2px] border border-sage/25" />
            <div className="relative flex flex-col items-center pt-[7%]">
              <p className="font-arabic text-forest/85" style={{ fontSize: '5.4cqw' }} dir="rtl" lang="ar">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <LeafPearlDivider className="mt-[2cqw] scale-[.7]" />
              <p className="mt-[2cqw] font-script leading-[1.05] text-forest" style={{ fontSize: '8cqw' }}>
                Mohammed Hadi
                <br />
                <span className="font-serif italic text-sage" style={{ fontSize: '4.6cqw' }}>&amp;</span>
                <br />
                Anam Fatema
              </p>
              <p className="mt-[2.5cqw] font-serif tracking-[0.2em] text-forest/75" style={{ fontSize: '3.6cqw' }}>
                28 · 01 · 2027
              </p>
            </div>
          </div>

          {/* side & bottom folds */}
          <div className="absolute inset-0 z-10" style={{ filter: 'drop-shadow(1px 0 1.5px rgba(90,74,50,.22))' }}>
            <div className="absolute inset-0 overflow-hidden rounded-l-[4px]" style={{ background: FOLD_BG, clipPath: 'polygon(0 0, 52% 55%, 0 100%)' }}>
              <EmbossPeonyRelief className="absolute -left-[6%] top-[28%] w-[44%] -rotate-[70deg] opacity-90" />
            </div>
          </div>
          <div className="absolute inset-0 z-10" style={{ filter: 'drop-shadow(-1px 0 1.5px rgba(90,74,50,.22))' }}>
            <div className="absolute inset-0 overflow-hidden rounded-r-[4px]" style={{ background: FOLD_BG, clipPath: 'polygon(100% 0, 48% 55%, 100% 100%)' }}>
              <EmbossPeonyRelief className="absolute -right-[6%] top-[28%] w-[44%] rotate-[70deg] opacity-90" />
            </div>
          </div>
          <div className="absolute inset-0 z-10" style={{ filter: 'drop-shadow(0 -1.5px 1.5px rgba(90,74,50,.2))' }}>
            <div className="absolute inset-0 overflow-hidden rounded-b-[4px]" style={{ background: 'linear-gradient(180deg,#f6f2ea,#ede6d9)', clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }}>
              <EmbossBranch className="absolute bottom-[2%] left-[14%] w-[30%]" flower={false} />
              <EmbossBranch className="absolute bottom-[2%] right-[14%] w-[30%] -scale-x-100" flower={false} />
            </div>
          </div>

          {/* top flap: drops behind the card once it passes vertical */}
          <div
            className="absolute inset-0 origin-top"
            style={{
              transformStyle: 'preserve-3d',
              zIndex: open ? 1 : 20,
              transition: `transform ${T.flapDur}ms ${SOFT} ${T.flap}ms, z-index 0s linear ${T.flap + T.flapDur / 2}ms`,
              transform: open ? 'rotateX(-180deg)' : 'rotateX(0deg)',
            }}
          >
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', filter: 'drop-shadow(0 4px 4px rgba(90,74,50,.22))' }}>
              <div className="absolute inset-0 overflow-hidden rounded-t-[4px]" style={{ background: 'linear-gradient(180deg,#fbf9f4 0%,#f4efe5 70%,#efe8db 100%)', clipPath: FLAP_CLIP }}>
                <EmbossBranch className="absolute left-[2%] top-[18%] w-[30%] rotate-[20deg]" />
                <EmbossBranch className="absolute right-[2%] top-[18%] w-[30%] -scale-x-100 -rotate-[20deg]" />
                <div className="absolute inset-x-0 top-[8%] flex flex-col items-center">
                  <p className="whitespace-nowrap font-script leading-none text-forest" style={{ fontSize: '6.3cqw' }}>
                    Mohammed Hadi &amp; Anam Fatema
                  </p>
                  <LeafPearlDivider className="mt-[4cqw] scale-[.8]" />
                  <p className="mt-[2.2cqw] font-serif font-medium tracking-[0.18em] text-forest/80" style={{ fontSize: '4.4cqw' }}>
                    28.01.2027
                  </p>
                </div>
              </div>
            </div>
            {/* inside of the flap */}
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', filter: 'drop-shadow(0 -2px 3px rgba(90,74,50,.18))' }}>
              <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(0deg,#ece4d6,#e4dbca)', clipPath: FLAP_CLIP }}>
                <EmbossBranch className="absolute left-1/2 top-[6%] w-[34%] -translate-x-1/2 rotate-[135deg] opacity-70" flower={false} />
              </div>
            </div>
          </div>

          <div className="absolute inset-0 z-30">
            <RibbonHalf side="left" open={open} />
            <RibbonHalf side="right" open={open} />
          </div>

          {/* wax seal */}
          <span
            className="absolute left-1/2 top-[55.5%] z-40 block aspect-square w-[27%]"
            style={{
              transition: `transform 900ms ${EASE}, opacity 800ms ease-out 150ms, filter 800ms ease-out 150ms`,
              transform: `translate(-50%,-50%) ${open ? 'scale(1.35)' : 'scale(1)'}`,
              opacity: open ? 0 : 1,
              filter: open ? 'blur(8px)' : 'none',
            }}
          >
            <span className={`absolute inset-[4%] rounded-full ${open ? '' : 'seal-breathe'}`} />
            <span className="relative block h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] group-active:scale-95">
              <WaxSeal />
            </span>
          </span>
        </button>

        <div
          className="relative z-10 flex flex-col items-center"
          style={{ transition: 'opacity 600ms ease-out', opacity: open ? 0 : 1 }}
        >
          <p className="text-[1.5rem] tracking-wide text-forest">Tap the seal to open</p>
          <div className="mt-2 flex items-center gap-2 text-sage">
            <Pearl size={4} />
            <Icon.Sprig className="float-soft h-5 w-10" />
            <Pearl size={4} />
          </div>
        </div>
      </div>
    </div>
  )
}
