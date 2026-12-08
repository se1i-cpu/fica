import type { Language } from '../../App'

const statsCopy = {
  ko: {
    badge: '현장 불확실성 제거 및 초기 진압 성공률 극대화',
    title: '평균 13분에서 5분으로\n극적인 진압 시간 단축',
    description:
      '재난 현장의 정보 공백은 대원의 생존을 위협하고 초기 골든타임을 놓치게 만드는 가장 근본적인 원인입니다. FICA는 현장의 불확실성을 완벽하게 제거함으로써, 평균 13분이 소요되던 진압 시간을 5분으로 극적으로 단축하고 대원의 안전한 생존과 압도적인 초기 진압 성공률을 동시에 증명합니다.',
  },
  en: {
    badge: 'Eliminating Field Uncertainty and Maximizing Initial Suppression Success',
    title: 'From 13 Minutes to 5 Minutes\nDramatic Reduction in Critical Response Time',
    description:
      'Information gaps at emergency scenes threaten firefighter safety and reduce the chances of successful early intervention. By eliminating operational uncertainty, FICA reduces average response time from 13 minutes to 5 minutes, significantly improving both firefighter safety and initial suppression success rates.',
  },
  ja: {
    badge: '現場の不確実性を排除し、初期鎮圧の成功率を最大化',
    title: '平均13分から5分へ\n劇的な鎮圧時間の短縮',
    description:
      '災害現場の情報空白は隊員の生存を脅かし、初期ゴールデンタイムを逃す最も根本的な原因です。FICAは現場の不確実性を完全に排除することで、平均13分かかっていた鎮圧時間を5分に劇的に短縮し、隊員の安全確保と初期鎮圧成功率の向上を同時に実現します。',
  },
} as const

type StatsSectionProps = {
  lang: Language
}

export default function StatsSection({ lang }: StatsSectionProps) {
  const copy = statsCopy[lang]

  return (
    <section id="planning" className="stats-section relative w-full bg-fica-black" data-name="section4">
      <div
        className="relative h-[1080px] w-full overflow-hidden"
        data-name="video_area"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-[calc(50%+1px)] h-[1080px] w-[2084px] max-w-none -translate-x-1/2 object-cover opacity-40"
          aria-hidden
        >
          <source src="/videos/section4.mp4" type="video/mp4" />
        </video>

        <div className="absolute bottom-[109px] left-0 right-0 flex flex-col items-center gap-7 text-center not-italic page-gutter">
          <p className={`${lang === 'ko' ? 'text-[24px] leading-[1.5] tracking-[-0.48px]' : 'text-2xl leading-[1.5] tracking-[-0.48px] md:text-[20px]'} font-medium text-fica-text/80`}>
            {copy.badge}
          </p>
          <h2 className={`${lang === 'ko' ? 'text-[80px] leading-[1.05] tracking-[-2.4px]' : 'text-5xl leading-[1.23] tracking-[-1.6px] md:text-[48px]'} font-bold text-white`}>
            {copy.title.split('\n').map((line, index) => (
              <span key={`${line}-${index}`} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>
      </div>

      <div className="pt-[60px] pb-[200px] page-gutter">
        <p className={`${lang === 'ko' ? 'max-w-[745px] text-[24px] leading-[1.6] tracking-[-0.48px]' : 'max-w-[745px] text-2xl leading-[1.6] tracking-[-0.48px] md:text-[20px]'} text-fica-text/80`}>
          {copy.description}
        </p>
      </div>
    </section>
  )
}
