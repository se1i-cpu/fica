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
      className="care-screen relative overflow-hidden bg-[#0a0a0a]"
      data-name="심리 케어 - 심리 자가 진단"
    >
      {SELF_DIAGNOSIS_SLIDES.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={index === activeIndex ? "심리 자가 진단" : ""}
          aria-hidden={index !== activeIndex}
          className={`absolute inset-0 size-full object-contain ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  )
}

function InfinitySlider() {
  return (
    <div className="admin-carousel" data-name="infinity">
      <div className="admin-carousel-track">
        {[false, true].map((duplicate) => (
          <div className="admin-carousel-set" aria-hidden={duplicate} key={String(duplicate)}>
            {INFINITY_SLIDES.map((src) => (
              <div className="care-screen" key={src}>
                <img src={src} alt="" className="size-full object-contain" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function CareNote({
  children,
  outer,
  inner,
  line,
}: {
  children: string
  outer: string
  inner: string
  line: string
}) {
  return (
    <div className="care-note">
      <div className="care-note-marker" aria-hidden="true">
        <img src={outer} alt="" />
        <img src={inner} alt="" />
      </div>
      <img className="care-note-line" src={line} alt="" />
      <p className="text-[20px] leading-[1.5] tracking-[-0.4px] text-[#333333]">{children}</p>
    </div>
  )
}

function CareFeature({
  secondary,
  primary,
  title,
  description,
  marker,
  className = '',
}: {
  secondary: ReactNode
  primary: ReactNode
  title: string
  description: string
  marker?: ReactNode
  className?: string
}) {
  return (
    <div className={`care-feature ${className}`} data-name="care">
      <div className="care-secondary">
        {marker}
        {secondary}
      </div>
      <div className="care-primary">
        <div className="care-screen">{primary}</div>
        <FeatureText title={title} description={description} />
      </div>
    </div>
  )
}

export default function SmartAdminSection() {
  const t = useSectionCopy("SmartAdminSection")
  return (
    <section className="smart-admin-section bg-[#f5f5f5] page-gutter" data-name="section16">
      <SectionHeading badge={t("Smart Administration")}>
        <p>{t("Reducing Administrative Burden")}</p>
        <p>{t("Through Automation")}</p>
      </SectionHeading>

      <InfinitySlider />

      <div className="admin-care">
        <SectionHeading badge={t("Mental Care")}>
          <p>{t("Managing Psychological Aftereffects")}</p>
          <p>{t("for Sustainable Operations")}</p>
        </SectionHeading>
        <CareFeature
          secondary={<div className="care-screen"><img src={imgConsultSmall} alt="상담 예약" className="size-full object-contain" /></div>}
          primary={<img src={imgConsultLarge} alt="심리 상담 채팅" className="size-full object-contain" />}
          marker={<CareNote outer={imgEllipse79} inner={imgEllipse80} line={imgVector938}>{t("Appointment")}</CareNote>}
          title={t("Professional Counseling Support")}
          description={t("Connect with certified mental health professionals through private real-time counseling and appointment scheduling. Personalized support is provided based on individual stress and recovery data to promote long-term psychological resilience.")}
        />
        <CareFeature
          secondary={<SelfDiagnosisSlider />}
          primary={<video src="/videos/care.mp4" autoPlay loop muted playsInline className="size-full object-contain" />}
          className="care-feature-report"
          marker={<img src={imgLineReport} alt="" className="care-report-connector" />}
          title={t("Self-Assessment & AI Analysis Report")}
          description={t("AI analyzes self-assessments and accumulated biometric data to evaluate current stress levels. Personalized reports provide actionable insights for continuous mental health management and recovery.")}
        />
        <CareFeature
          secondary={<div className="care-screen"><video src="/videos/program.mp4" autoPlay loop muted playsInline className="size-full object-contain" /></div>}
          primary={<img src={imgProgramLarge} alt="맞춤형 회복 프로그램" className="size-full object-contain" />}
          className="care-feature-program"
          marker={<CareNote outer={imgEllipse88} inner={imgEllipse89} line={imgVector939}>{t("Program Detail")}</CareNote>}
          title={t("Personalized Recovery Program Recommendation")}
          description={t("Based on AI psychological analysis reports and real-time stress indicators, personalized recovery programs are recommended to support each firefighter's mental well-being.")}
        />
      </div>
    </section>
  )
}
