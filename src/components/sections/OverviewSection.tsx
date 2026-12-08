import type { Language } from '../../App'

const overviewCopy = {
  ko: {
    badge: 'Overview',
    title: '소방관의 눈과 손발이 되는',
    subtitle: 'FICA의 핵심 기술 탐색하기',
  },
  en: {
    badge: 'Overview',
    title: 'Extending the Eyes and Reach of Firefighters',
    subtitle: "Exploring FICA's Core Technologies",
  },
  ja: {
    badge: 'Overview',
    title: '消防士の目と手足となる、',
    subtitle: 'FICAの中核技術をひも解く',
  },
} as const

type OverviewSectionProps = {
  lang: Language
}

export default function OverviewSection({ lang }: OverviewSectionProps) {
  const copy = overviewCopy[lang]

  return (
    <section className="overview-section flex min-h-[1180px] w-full flex-col justify-end bg-fica-black pb-[138px] page-gutter">
      <div className="flex max-w-5xl flex-col gap-7">
        <p className="font-[family-name:var(--font-clash)] text-[28px] font-semibold leading-[1.5] text-fica-yellow">
          {copy.badge}
        </p>
        <h2 className="text-4xl font-semibold leading-[1.3] tracking-[-1px] text-white md:text-[50px]">
          {copy.title}
          <br />
          {copy.subtitle}
        </h2>
      </div>
    </section>
  )
}
