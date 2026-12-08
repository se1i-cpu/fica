import iconMockup from '../../../public/img/fica_mockup.png'
import logo from '../../../public/img/logo.png'
import type { Language } from '../../App'

const heroCopy = {
  ko: {
    title: '현장의 불확실성을 완벽하게 제거하는',
    subtitle: '소방관 전용 AI 파트너 서비스',
  },
  en: {
    title: 'Eliminating Uncertainty in Emergency Response,',
    subtitle: 'an AI-Powered Partner for Firefighters',
  },
  ja: {
    title: '現場の不確実性を完全に排除する',
    subtitle: '消防士専用AIパートナーサービス',
  },
} as const

type HeroSectionProps = {
  lang: Language
}

export default function HeroSection({ lang }: HeroSectionProps) {
  const copy = heroCopy[lang]

  return (
    <section className="hero-section relative w-full overflow-hidden bg-fica-hero">
      <img
        src={iconMockup}
        alt=""
        className="hero-image absolute inset-0 size-full object-cover"
      />
      <div className="hero-copy relative z-10 page-gutter">
        <div className="flex items-center gap-9">
          <div className="flex size-[108px] shrink-0 items-center justify-center rounded-[18px]">
            <img src={logo} alt="" />
          </div>
          <h1 className="font-[family-name:var(--font-clash)] text-7xl font-medium leading-[1.4] text-fica-yellow md:text-[119px]">
            FICA
          </h1>
        </div>
        <p className="mt-1 max-w-xl text-[20px] font-semibold leading-[1.35] tracking-[-0.24px] text-white/70">
          {copy.title}
          <br />
          {copy.subtitle}
        </p>
      </div>
    </section>
  )
}
