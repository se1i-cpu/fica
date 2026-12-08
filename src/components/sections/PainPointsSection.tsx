import { useSectionCopy } from '../../locales/useSectionCopy'
import imgArrowChevron100 from '../../assets/exported/730e34ebcc2354414dffe604e177b53eb345c0cb.svg'
import imgArrowChevron30 from '../../assets/exported/2c3852847dcdf147f72843967eac502daabbbc60.svg'
import imgArrowChevron60 from '../../assets/exported/341baeaa5e7341b57288250c06a5e6388e79f154.svg'
import imgProfile1 from '../../assets/exported/8e0a5c9f3e572019d56f323890abd7ad0391672f.png'
import imgProfile2 from '../../assets/exported/c7c1dd2e4635c72406050faf81ac1bd23ea8e506.png'

import { useEffect, useRef, useState } from 'react'







const arrowChevronAssets = {
  dim: imgArrowChevron30,
  mid: imgArrowChevron60,
  bright: imgArrowChevron100,
} as const

type ChevronAsset = keyof typeof arrowChevronAssets

type ChevronFrame = {
  asset: ChevronAsset
  height: 17 | 18
  insetClass: string
}

const arrowPrototypeFrames: ChevronFrame[][] = [
  [
    { asset: 'dim', height: 18, insetClass: 'inset-[-11.11%_-6.06%_-16.44%_-6.06%]' },
    { asset: 'mid', height: 17, insetClass: 'inset-[-11.76%_-6.06%_-16.89%_-6.06%]' },
    { asset: 'bright', height: 18, insetClass: 'inset-[-11.11%_-6.06%_-16.44%_-6.06%]' },
  ],
  [
    { asset: 'bright', height: 18, insetClass: 'inset-[-11.11%_-6.06%_-16.44%_-6.06%]' },
    { asset: 'dim', height: 18, insetClass: 'inset-[-11.11%_-6.06%_-16.44%_-6.06%]' },
    { asset: 'mid', height: 17, insetClass: 'inset-[-11.76%_-6.06%_-16.89%_-6.06%]' },
  ],
  [
    { asset: 'mid', height: 17, insetClass: 'inset-[-11.76%_-6.06%_-16.89%_-6.06%]' },
    { asset: 'bright', height: 18, insetClass: 'inset-[-11.11%_-6.06%_-16.44%_-6.06%]' },
    { asset: 'dim', height: 18, insetClass: 'inset-[-11.11%_-6.06%_-16.44%_-6.06%]' },
  ],
]

function ProfileAvatar({ variant, src, name }: { variant: 1 | 2; src: string; name: string }) {
  if (variant === 1) {
    return (
      <div className="testimonial-avatar relative shrink-0 overflow-hidden rounded-full bg-fica-dark">
        <div className="absolute inset-[6.98%_0_0_0]">
          <img
            src={src}
            alt={name}
            width={167}
            height={155.349}
            className="absolute inset-0 size-full max-w-none"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="testimonial-avatar relative shrink-0 overflow-hidden rounded-full bg-fica-dark">
      <img src={src} alt={name} className="pointer-events-none absolute inset-0 size-full object-cover" />
    </div>
  )
}

function VerticalDashedArrow() {
  return (
    <svg
      width="17.3205"
      height="113"
      viewBox="0 0 17.3205 113"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      data-name="arrow"
    >
      <defs>
        <linearGradient
          id="pain-points-arrow-fade"
          x1="8.66025"
          y1="0"
          x2="8.66025"
          y2="98"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E0E0E0" stopOpacity="0" />
          <stop offset="1" stopColor="#E0E0E0" />
        </linearGradient>
      </defs>
      <line
        x1="8.66025"
        y1="0"
        x2="8.66025"
        y2="98"
        stroke="url(#pain-points-arrow-fade)"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <path
        d="M8.66025 113L0 98H17.3205L8.66025 113Z"
        fill="#E0E0E0"
      />
    </svg>
  )
}

type ScrollChevronsProps = {
  intervalMs?: number
}

function ScrollChevrons({ intervalMs = 400 }: ScrollChevronsProps) {
  const [frameIndex, setFrameIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % arrowPrototypeFrames.length)
    }, intervalMs)

    return () => window.clearInterval(timer)
  }, [intervalMs])

  const frame = arrowPrototypeFrames[frameIndex]

  return (
    <div
      className="relative flex h-[57px] w-[33px] flex-col items-start gap-[2px] bg-fica-black"
      data-name="arrow"
      aria-hidden
    >
      {frame.map((chevron, index) => (
        <div
          key={index}
          className="relative w-[33px] shrink-0 transition-[height] duration-300 ease-in-out"
          style={{ height: chevron.height }}
        >
          <div className={`absolute ${chevron.insetClass}`}>
            <img
              src={arrowChevronAssets[chevron.asset]}
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

const testimonials = [
  {
    name: 'Jinseop Kwon',
    station: 'Firefighter, Gumi 119 Safety Center',
    photo: imgProfile1,
    profileVariant: 1 as const,
    quote:
      'Building information is available,but it is difficult to access during actual entry and rescue operations.',
  },
  {
    name: 'Hyeonjin Lee',
    station: 'Firefighter, Mokdong 119 Safety Center',
    photo: imgProfile2,
    profileVariant: 2 as const,
    quote:
      'Building information is available to command units. However, firefighters must rely on the control center to access it',
  },
]

export default function PainPointsSection() {
  const t = useSectionCopy("PainPointsSection")
  const [isArrowVisible, setIsArrowVisible] = useState(false)
  const [isArticleVisible, setIsArticleVisible] = useState(false)
  const arrowContainerRef = useRef<HTMLDivElement>(null)
  const lastArticleRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let arrowTimer: number
    let articleTimer: number
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === arrowContainerRef.current) {
              arrowTimer = window.setTimeout(() => setIsArrowVisible(true), 800)
            }
            if (entry.target === lastArticleRef.current) {
              articleTimer = window.setTimeout(() => setIsArticleVisible(true), 800)
            }
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (arrowContainerRef.current) observer.observe(arrowContainerRef.current)
    if (lastArticleRef.current) observer.observe(lastArticleRef.current)

    return () => {
      observer.disconnect()
      clearTimeout(arrowTimer)
      clearTimeout(articleTimer)
    }
  }, [])

  return (
    <section
      className="pain-section relative w-full bg-fica-black"
      data-name="section7_1"
    >
      <div className="pain-content page-gutter">
        <div className="flex min-w-0 flex-col items-start gap-[28px]">
          <p className="w-full font-[family-name:var(--font-clash)] text-[28px] font-semibold leading-[1.5] text-fica-yellow">
            Pain Points
          </p>
          <h2 className="w-full text-[40px] font-semibold leading-[1.3] tracking-[-1px] text-fica-text">
            <span className="block">{t("What's Slowing Down")} </span>
            <span className="block">{t("Firefighters on the Scene?")}</span>
          </h2>
        </div>

        <div>
          <div className="research-card-grid">
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card rounded-[30px] bg-[#141414]">
                <header className="testimonial-header">
                  <ProfileAvatar variant={item.profileVariant} src={item.photo} name={t(item.name)} />
                  <div className="min-w-0">
                    <p className="text-[30px] font-bold tracking-[-0.6px] text-fica-text">{t(item.name)}</p>
                    <p className="text-[20px] tracking-[-0.4px] text-fica-muted">{t(item.station)}</p>
                  </div>
                </header>
                <p className="text-[24px] leading-[1.6] tracking-[-0.48px] text-fica-text">{t(item.quote)}</p>
              </article>
            ))}
          </div>
          <p className="research-citation text-[18px] leading-[1.5] tracking-[-0.36px] text-[#666666]">
            {t("Based on Real Survey Responses")}
          </p>

          <div
            ref={arrowContainerRef}
            className={`research-arrow transition-all duration-1000 ease-out ${
              isArrowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
            }`}
          >
            <VerticalDashedArrow />
          </div>
          <article
            ref={lastArticleRef}
            className={`research-summary rounded-[30px] bg-[#141414] transition-opacity duration-1000 ease-out ${
              isArticleVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="research-summary-body">
              <h3 className="text-[32px] font-bold leading-[1.4] tracking-[-0.64px] text-fica-yellow">
                {t("Entering Without Information Creates Critical Operational Risks")}
              </h3>
              <div className="text-[24px] leading-[1.6] tracking-[-0.48px] text-fica-muted opacity-80">
                <p>{t("Without pre-entry information, firefighters face greater uncertainty and operational risk.")}</p>
                <p>{t("This information gap increases psychological pressure and affects decision-making in the field.")}</p>
              </div>
            </div>
          </article>
        </div>
        <div className="mx-auto">
          <ScrollChevrons />
        </div>
      </div>
    </section>
  )
}
