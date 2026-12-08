import imgBg from '../../assets/exported/4c14a5360c544b3c55a2fce6037a5999b5fced51.png'
import imgGoggles from '../../assets/exported/b0d37546394aa9419041267d4a2fe2d819171a2c.png'
import imgImage313 from '../../assets/exported/bbb75aaffbdacd9f59391f6186cf7fbf3452f1be.png'
import imgImage528 from '../../assets/exported/abfc3985a9c51c37300a0044a975391f089a1008.png'
import imgRectangle534 from '../../assets/exported/4f7c15403e2676668bead741fc5a0fa54ebdf7b2.svg'
import imgScreen from '../../assets/exported/8281c26f455abd6701ab37b6f751a0455eaae366.png'
import MockUp from '../../../public/img/main.png'
import MockUpKo from '../../../public/img/main_ko.png'

import { useState } from 'react'
import ScaledArtwork from '../ui/ScaledArtwork'
import type { Language } from '../../App'

const imgArrow = '/img/arrow.png'

const devicesCopy = {
  ko: {
    title: '시간 단축을 가능케 하는\nFICA의 3대 전술 기기',
  },
  en: {
    title: 'Three Core Tactical Technologies\nPowering Faster Response Times',
  },
  ja: {
    title: '時間短縮を可能にする\nFICAの3大戦術機器',
  },
} as const

const SLIDES = [
  {
    id: 'tablet',
    description:
      'AI proactively manages safer crew rotation timing based on cumulative fatigue analysis and automatically prepares report drafts using radio communication records collected during return operations.',
    descriptionKo:
      'AI가 대원의 누적 피로도를 분석해 안전한 교대 타이밍을 먼저 제어하고, 복귀 중 무전 기록을 토대로 보고서 초안까지 자동으로 완성합니다.',
    descriptionJa:
      'AIが隊員の累積疲労度を分析し安全な交代タイミングを調整し、帰還中の無線記録をもとに報告書の草案まで自動で完成させます。',
    offset: 0,
  },
  {
    id: 'screen',
    description:
      'Sent into the scene ahead of firefighters, the system maps interior structures and detects potential hazards, enabling immediate action and improving initial suppression success rates.',
    descriptionKo:
      '대원이 현장에 진입하기 전, 선투입되어 내부 구조와 위험 요소를 선제 파악합니다. 진입 전 탐색 시간을 100% 단축하여 초기 진압 성공률을 극대화합니다.',
    descriptionJa:
      '消防士が進入する前に火災中心部へ先行投入され、室内構造を探索し、崩壊リスクを診断します。',
    offset: -1723,
  },
  {
    id: 'goggles',
    description:
      'Through real-time visualization of 3D spatial intelligence and safe navigation paths, FICA empowers firefighters to take control of the scene and respond with speed and precision.',
    descriptionKo:
      '선제 확보된 3D 데이터와 안전 경로를 실시간 투사해, 대원이 현장을 주도적이고 신속하게 대응할 수 있도록 지원합니다.',
    descriptionJa:
      '現場隊員の視野をリアルタイムで確保し、危険要素を可視化。火災現場でも地形と要救助者を識別し、迅速な進入を支援します。',
    offset: -3846,
  },
] as const

function TabletSlide({ lang }: { lang: Language }) {
  const mockupSrc = lang === 'ko' ? MockUpKo : MockUp

  return (
    <div className="relative h-[719px] w-[995px] shrink-0">
      <div className="absolute left-0 top-[37px] h-[476px] w-[995px] overflow-hidden">
        <img
          src={imgImage313}
          alt=""
          className="absolute left-[0.01%] top-[-0.08%] h-[151.23%] max-w-none w-[99.99%]"
        />
      </div>
      <div className="absolute left-0 top-[272px] h-[404px] w-[995px] overflow-hidden">
        <img
          src={imgImage313}
          alt=""
          className="absolute left-[0.01%] top-[-78.07%] h-[178.19%] max-w-none w-[99.99%]"
        />
      </div>
      <div className="absolute left-[42px] top-[76px] h-[557px] w-[911px]">
        <img src={mockupSrc} alt="" className="size-full object-cover" />
      </div>
      <div className="absolute left-[4.47px] top-[40.05px] h-[626.445px] w-[668.721px]">
        <img src={imgRectangle534} alt="" className="size-full" />
      </div>
    </div>
  )
}

function ScreenSlide() {
  return (
    <div className="relative h-[674px] w-[960px] shrink-0 overflow-hidden rounded-[20px]">
      <img
        src={imgScreen}
        alt=""
        className="absolute left-[-17.42%] top-0 h-full max-w-none w-[129.49%]"
      />
    </div>
  )
}

function GogglesSlide() {
  return (
    <div className="relative h-[720px] w-[1024px] shrink-0">
      <img src={imgGoggles} alt="" className="size-full object-cover" />
    </div>
  )
}

type DevicesSectionProps = {
  lang: Language
}

export default function DevicesSection({ lang }: DevicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const copy = devicesCopy[lang]
  const slideImages = [
    <TabletSlide key="tablet" lang={lang} />,
    <ScreenSlide key="screen" />,
    <GogglesSlide key="goggles" />,
  ]

  const isFirst = activeIndex === 0
  const isLast = activeIndex === SLIDES.length - 1

  const goPrev = () => {
    if (!isFirst) setActiveIndex((index) => index - 1)
  }

  const goNext = () => {
    if (!isLast) setActiveIndex((index) => index + 1)
  }

  return (
    <section
      className="devices-section relative h-[1156px] w-full overflow-hidden bg-fica-black"
      data-name="section5"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[1920/958] opacity-20">
        <img
          src={imgBg}
          alt=""
          className="absolute left-[-0.01%] top-[-13.47%] h-[113.47%] max-w-none w-[100.02%] object-cover"
        />
      </div>

      <div className="absolute inset-x-0 top-[214px] page-gutter">
        <h2
          className={`${
            lang === 'ko'
              ? 'text-[50px] leading-[1.2] tracking-[-1.6px]'
              : 'max-w-1xl text-4xl leading-[1.3] tracking-[-1px] md:text-[50px]'
          } max-w-1xl font-semibold text-white`}
        >
          {copy.title.split('\n').map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {line}
            </span>
          ))}
        </h2>
      </div>

      <div className="device-visual" aria-live="polite">
        <div key={activeIndex}>
          <ScaledArtwork width={1024} height={720}>{slideImages[activeIndex]}</ScaledArtwork>
        </div>
      </div>

      <p
        key={activeIndex}
        className={`device-description max-w-[483px] text-2xl leading-[1.6] tracking-[-0.48px] text-fica-text/80 ${
          lang === 'ko' ? 'md:text-[24px]' : 'md:text-[20px]'
        }`}
      >
        {lang === 'ko'
          ? SLIDES[activeIndex].descriptionKo
          : lang === 'ja'
            ? SLIDES[activeIndex].descriptionJa
            : SLIDES[activeIndex].description}
      </p>

      <div className="device-controls flex items-center gap-[22px]">
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          aria-label="이전 기기"
          className={`relative grid size-[50px] place-items-center transition-opacity ${isFirst ? 'cursor-default opacity-30' : 'cursor-pointer opacity-100'}`}
        >
          <div className="absolute inset-0 size-full rounded-full bg-[#999999]" />
          <img src={imgArrow} alt="" className="relative size-[28px] rotate-180" />
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={isLast}
          aria-label="다음 기기"
          className={`relative grid size-[50px] place-items-center transition-opacity ${isLast ? 'cursor-default opacity-30' : 'cursor-pointer opacity-100'}`}
        >
          <div className="absolute inset-0 size-full rounded-full bg-[#999999]" />
          <img src={imgArrow} alt="" className="relative size-[28px]" />
        </button>
      </div>

      <div
        className="device-pagination flex items-center justify-center gap-3"
        aria-hidden
      >
        {SLIDES.map((slide, index) => (
          <span
            key={slide.id}
            className={`size-2 rounded-full transition-colors duration-300 ${
              index === activeIndex ? 'bg-white' : 'bg-[#666666]'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
