import imgHero from '../../assets/exported/a61c47915919955c5ca0c1b02c259b04049da27f.png'
import imgLogo from '../../assets/exported/212bb36dfbbdddd474202b2c63e5c29135d880de.svg'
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
    <section className="hero-section relative min-h-[1450px] w-full overflow-hidden bg-fica-hero pt-[74px]">
      <img
        src={iconMockup}
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="relative z-10 pt-28 page-gutter">
        <div className="flex items-center gap-9">
          <div className="flex size-[108px] items-center justify-center rounded-[18px] ">
            <img src={logo} alt=""  />
          </div>
          <h1 className="font-[family-name:var(--font-clash)] text-7xl font-medium leading-[1.4] text-fica-yellow md:text-[119px]">
            FICA
          </h1>
        </div>
        <p className="mt-1 max-w-xl text-2xl font-semibold leading-[1.35] tracking-[-0.24px] text-fica-text/50">
          {copy.title}
          <br />
          {copy.subtitle}
        </p>
      </div>
    </section>
  )
}
