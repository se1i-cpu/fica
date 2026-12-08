import { useSectionCopy } from '../../locales/useSectionCopy'
import imgAsset1 from '../../assets/exported/d7c61c9e4eac458a26783c55f3a0d040af407a37.png'
import imgAsset2 from '../../assets/exported/a7f6091b297e378a0492a72cc969917ffac3f1e6.png'
import imgAsset3 from '../../assets/exported/228490f8866b260f11c3d47b9bf9a4f38a8a2d48.png'
import imgAsset4 from '../../assets/exported/086775680db0c6528bd8c34f2054e6fea0ca4014.png'
import imgCarousel1 from '../../assets/exported/1d0385e1dcc79f4a760e719ad5bdd498f2c2db2e.png'
import imgCarousel2 from '../../assets/exported/8d5d1526c0c008d05b8008c16a892eb86cf3e650.png'
import imgCarousel3 from '../../assets/exported/f9221e89d8862840117c7d9471a03fb15b3eb842.png'
import imgCarousel4 from '../../assets/exported/66ef54b8472ebd5484b206439146434a8d7e86bb.png'
import imgConsultLarge from '../../assets/exported/e90f2c8ec66df4d4bd8ed0d642a99c0671d97957.png'
import imgConsultSmall from '../../assets/exported/8c8f08f5228fc5dc4d116e16dd507275a5512333.png'
import imgEllipse79 from '../../assets/exported/0a96e97f3a6de01e86bed36a17cdb7e2f386f0cf.svg'
import imgEllipse80 from '../../assets/exported/6fb080337fe884d0dd3298864761c59bdef0acf2.svg'
import imgEllipse88 from '../../assets/exported/23e6ae44218eed862c1a78593da71feab9646263.svg'
import imgEllipse89 from '../../assets/exported/8c2a0c19a517135de2638e3639e600f8cd3c11f6.svg'
import imgLineReport from '../../assets/exported/832409e6e1b545fe327b5dd4461de3de476b2d65.svg'
import imgProgramLarge from '../../assets/exported/e6bc45aed6bdf9c671c4cac397e0fcaf4f61aca2.png'
import imgVector938 from '../../assets/exported/a7bb9330a204d53f02a9ae91417eaacc74a81be8.svg'
import imgVector939 from '../../assets/exported/f30bd249ce4624364ee3d3d3044cf735be28c884.svg'

import { useEffect, useState, type ReactNode } from 'react'


















const SELF_DIAGNOSIS_SLIDES = [
  imgAsset1,
  imgAsset2,
  imgAsset3,
  imgAsset4,
]

const INFINITY_SLIDES = [
  imgCarousel1,
  imgCarousel2,
  imgCarousel3,
  imgCarousel4,
]

function SectionHeading({
  badge,
  children,
  className = '',
}: {
  badge: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-[28px] ${className}`}>
      <div className="inline-flex w-fit items-center justify-center rounded-full bg-[#999999] px-6 py-[6px]">
        <span className="text-[20px] font-bold leading-[1.5] tracking-[-0.4px] text-[#e0e0e0]">
          {badge}
        </span>
      </div>
      <div className="text-[50px] font-semibold leading-[1.3] tracking-[-1px] text-[#0b0b0b]">
        {children}
      </div>
    </div>
  )
}

function FeatureText({
  title,
  description,
  className = '',
}: {
  title: string
  description: string
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-[18px] text-[#0b0b0b] ${className}`}>
      <p className="text-[30px] font-semibold leading-[1.25] tracking-[-0.6px] opacity-80">
        {title}
      </p>
      <p className="text-[20px] leading-[1.6] tracking-[-0.48px] opacity-50">{description}</p>
    </div>
  )
}

function SelfDiagnosisSlider() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SELF_DIAGNOSIS_SLIDES.length)
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div
      className="relative h-[377px] w-[616px] shrink-0 overflow-hidden rounded-[30px] bg-[#0a0a0a]"
      data-name="심리 케어 - 심리 자가 진단"
    >
      {SELF_DIAGNOSIS_SLIDES.map((src, index) => (
        <img
          key={src}
          src={src}
          alt="심리 자가 진단"
          className={`absolute left-1/2 top-[calc(50%+0.18px)] h-[377.5px] w-[616px] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  )
}

function InfinitySlider() {
  const slides = [...INFINITY_SLIDES, ...INFINITY_SLIDES]

  return (
    <div className="relative h-[626px] w-full overflow-hidden" data-name="infinity">
      <div
        className="flex w-max items-center gap-[30px]"
        style={{ animation: 'infinity-scroll-left 26s linear infinite' }}
      >
        {slides.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="h-[626px] w-[1022px] shrink-0 overflow-hidden rounded-[30px]"
          >
            <img src={src} alt="" className="size-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}

function ConsultLine() {
  const t = useSectionCopy("SmartAdminSection")
  return (
    <>
      <div
        className="pointer-events-none absolute left-[306px] top-[44.68px] hidden size-[30px] md:block"
        data-node-id="3390:12473"
      >
        <img src={imgEllipse79} alt="" className="size-full" />
      </div>
      <div
        className="pointer-events-none absolute left-[313.81px] top-[52.68px] hidden size-[14px] md:block"
        data-node-id="3390:12475"
      >
        <img src={imgEllipse80} alt="" className="size-full" />
      </div>
      <div
        className="pointer-events-none absolute left-[321px] top-[59.68px] hidden h-[2px] w-[372px] items-center justify-center md:flex"
        data-node-id="3390:12456"
      >
        <div className="rotate-90">
          <div className="relative h-[372px] w-[2px]">
            <div className="absolute inset-[0_-50%]">
              <img src={imgVector938} alt="" className="block size-full max-w-none" />
            </div>
          </div>
        </div>
      </div>
      <p
        className="pointer-events-none absolute left-[320.5px] top-[82.68px] hidden -translate-x-1/2 whitespace-nowrap text-[20px] leading-[1.5] tracking-[-0.4px] text-[#333333] md:block"
        data-node-id="3390:12454"
      >
        {t("Appointment")}
      </p>
    </>
  )
}

function ProgramLine() {
  const t = useSectionCopy("SmartAdminSection")
  return (
    <>
      <div
        className="pointer-events-none absolute left-[298px] top-[27px] hidden size-[30px] items-center justify-center md:flex"
        data-node-id="3390:12474"
      >
        <div className="-scale-y-100">
          <img src={imgEllipse88} alt="" className="size-[30px]" />
        </div>
      </div>
      <div
        className="pointer-events-none absolute left-[306px] top-[35px] hidden size-[14px] items-center justify-center md:flex"
        data-node-id="3390:12476"
      >
        <div className="-scale-y-100">
          <img src={imgEllipse89} alt="" className="size-[14px]" />
        </div>
      </div>
      <div
        className="pointer-events-none absolute left-[320px] top-[40px] hidden h-[2px] w-[372px] items-center justify-center md:flex"
        data-node-id="3390:12457"
      >
        <div className="-rotate-90 -scale-y-100">
          <div className="relative h-[372px] w-[2px]">
            <div className="absolute inset-[0_-50%]">
              <img src={imgVector939} alt="" className="block size-full max-w-none" />
            </div>
          </div>
        </div>
      </div>
      <p
        className="pointer-events-none absolute left-[312.5px] top-[69px] hidden -translate-x-1/2 whitespace-nowrap text-[20px] leading-[1.5] tracking-[-0.4px] text-[#333333] md:block"
        data-node-id="3390:12455"
      >
        {t("Program Detail")}
      </p>
    </>
  )
}

export default function SmartAdminSection() {
  const t = useSectionCopy("SmartAdminSection")
  return (
    <section
      className="admin-section relative w-full overflow-hidden bg-[#f5f5f5] min-h-[4955px]"
      data-name="section16"
    >
      {/* 스마트 행정 — top 214 */}
      <div className="absolute left-0 right-0 top-[214px] page-gutter" data-name="title">
        <SectionHeading badge={t("Smart Administration")}>
          <p className="mb-0">{t("Reducing Administrative Burden")} </p>
          <p className="mb-0">{t("Through Automation")}</p>
        </SectionHeading>
      </div>

      {/* infinity carousel — top 543, h 612 */}
      <div
        className="absolute left-0 right-0 top-[543px] h-[612px]"
        data-name="infinity"
      >
        <InfinitySlider />
      </div>

      {/* 심리케어 — top 1494 */}
      <div className="absolute left-0 right-0 top-[1494px] page-gutter" data-name="title">
        <SectionHeading badge={t("Mental Care")}>
          <p className="mb-0">{t("Managing Psychological Aftereffects")} </p>
          <p className="mb-0">{t("for Sustainable Operations")}</p>
        </SectionHeading>
      </div>

      {/* care 1 — top 1889, 상담 예약 */}
      <div
        className="absolute left-6 top-[1889px] h-[535px] w-[1520px] max-w-[calc(100%-48px)] md:left-[200px] md:max-w-none"
        data-name="care"
      >
        <div className="absolute left-0 top-0 flex items-end gap-[30px]">
          <div className="h-[377px] w-[616px] shrink-0 overflow-hidden rounded-[30px]">
            <img src={imgConsultSmall} alt="상담 예약" className="size-full object-cover" />
          </div>
          <div className="h-[535px] w-[874px] shrink-0 overflow-hidden rounded-[30px]">
            <img src={imgConsultLarge} alt="심리 상담 채팅" className="size-full object-cover" />
          </div>
        </div>
        <ConsultLine />
      </div>

      {/* 전문 심리 상담사 — left 846, top 2478 */}
      <FeatureText
        className="absolute left-6 top-[2478px] w-full max-w-[874px] md:left-[846px]"
        title={t("Professional Counseling Support")}
        description={t("Connect with certified mental health professionals through private real-time counseling and appointment scheduling. Personalized support is provided based on individual stress and recovery data to promote long-term psychological resilience.")}
      />

      {/* care 2 — top 2951, 자가진단 */}
      <div
        className="absolute left-6 top-[2951px] h-[535px] w-[1520px] max-w-[calc(100%-48px)] md:left-[200px] md:max-w-none"
        data-name="care"
      >
        <div className="pointer-events-none absolute left-[306px] top-[236px] hidden h-[258px] w-[310px] items-center justify-center md:flex">
          <div className="rotate-180">
            <div className="relative h-[258px] w-[310px]">
              <div className="absolute inset-[-2.89%_-0.28%_-0.39%_-0.33%]">
                <img src={imgLineReport} alt="" className="block size-full max-w-none" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-0 top-0 flex items-start gap-[29px]">
          <SelfDiagnosisSlider />
          <div className="h-[535px] w-[875px] shrink-0 overflow-hidden rounded-[30px]">
            <video
              src="/videos/care.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 자가진단 및 AI분석리포트 — left 845, top 3529 */}
      <FeatureText
        className="absolute left-6 top-[3529px] w-full max-w-[905px] md:left-[845px]"
        title={t("Self-Assessment & AI Analysis Report")}
        description={t("AI analyzes self-assessments and accumulated biometric data to evaluate current stress levels. Personalized reports provide actionable insights for continuous mental health management and recovery.")}
      />

      {/* care 3 — top 4021, 프로그램 */}
      <div
        className="absolute left-6 top-[4021px] h-[535px] w-[1520px] max-w-[calc(100%-48px)] md:left-[200px] md:max-w-none"
        data-name="care"
      >
        <div className="absolute left-0 top-0 flex w-full items-end justify-between">
          <div className="h-[373px] w-[611px] shrink-0 overflow-hidden rounded-[30px]">
            <video
              src="/videos/program.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="size-full object-cover"
            />
          </div>
          <div className="h-[535px] w-[874px] shrink-0 overflow-hidden rounded-[30px]">
            <img src={imgProgramLarge} alt="맞춤형 회복 프로그램" className="size-full object-cover" />
          </div>
        </div>
        <ProgramLine />
      </div>

      {/* 맞춤형 회복 프로그램 — left 846, top 4602 */}
      <FeatureText
        className="absolute left-6 top-[4602px] w-full max-w-[874px] md:left-[846px]"
        title={t("Personalized Recovery Program Recommendation")}
        description={t("Based on AI psychological analysis reports and real-time stress indicators, personalized recovery programs are recommended to support each firefighter's mental well-being.")}
      />
    </section>
  )
}
