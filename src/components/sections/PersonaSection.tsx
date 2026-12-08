import { useSectionCopy } from '../../locales/useSectionCopy'
import imgConnectorLine from '../../assets/exported/97a1aa543a23cdd06a065c8592d428d01741ac70.svg'
import imgFlow from '../../assets/exported/181d6ff5aa2c458786f8742a015db19450d64562.png'
import imgProfile1 from '../../assets/exported/54f895aa46a1d3777b7663efb1648b4ec7396bb4.png'
import imgProfile2 from '../../assets/exported/db955213590d3be9eb4ec55a8183d5965ce1f350.png'

import { useEffect, useRef, useState, type ReactNode } from 'react'






function PersonaConnectorLine() {
  return (
    <div
      className="persona-connector pointer-events-none"
      data-name="line"
      aria-hidden
    >
      <div className="-rotate-90 flex-none">
        <div className="relative h-[50px] w-[160px]">
          <img
            src={imgConnectorLine}
            alt=""
            className="absolute inset-0 size-full max-w-none"
          />
        </div>
      </div>
    </div>
  )
}

type PersonaCardProps = {
  name: string
  age: string
  role: ReactNode
  photo: string
  quote: string
  painPoints: string[]
  needs: string[]
}

function PersonaCard({ name, age, role, photo, quote, painPoints, needs }: PersonaCardProps) {
  const t = useSectionCopy("PersonaSection")
  return (
    <article className="persona-card rounded-[30px] bg-[#141414]">
      <header className="persona-card-header">
        <div className="persona-avatar overflow-hidden rounded-full bg-fica-dark">
          <img src={photo} alt="" className="size-full object-cover" />
        </div>
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-2xl text-fica-text">{name}</span>
            <span className="text-lg text-fica-text">{age}</span>
          </div>
          <p className="mb-4 text-[16px] text-fica-muted">{role}</p>
          <p className="text-[16px] leading-[1.6] text-fica-muted">{quote}</p>
        </div>
      </header>
      <div className="persona-panel">
        <p className="mb-2 px-2 text-lg font-bold text-fica-text">Pain Point</p>
        <div className="persona-panel-copy rounded-[15px] bg-[#1d1d1d] text-[16px] leading-[1.43] text-fica-text">
          {painPoints.map((point) => (
            <p key={point}>{t(point)}</p>
          ))}
        </div>
      </div>
      <div className="persona-panel">
        <p className="mb-2 px-2 text-lg font-bold text-fica-yellow">Needs</p>
        <div className="persona-panel-copy rounded-[15px] bg-fica-yellow text-[16px] font-semibold leading-[1.43] text-fica-dark">
          {needs.map((need) => (
            <p key={need}>{t(need)}</p>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function PersonaSection() {
  const t = useSectionCopy("PersonaSection")
  const [isConnectorVisible, setIsConnectorVisible] = useState(false)
  const connectorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let timer: number | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setIsConnectorVisible(true), 800)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    if (connectorRef.current) observer.observe(connectorRef.current)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <section
      className="persona-section relative w-full overflow-hidden bg-fica-black"
      data-name="section8"
    >
      <div
        className="persona-artwork pointer-events-none absolute bottom-0"
        data-name="image 567"
      >
        <img src={imgFlow} alt="" className="size-full object-cover" />
      </div>

      <div className="persona-content relative z-10 page-gutter">
        <p className="persona-heading font-[family-name:var(--font-clash)] text-[28px] font-semibold text-fica-yellow">
          Persona
        </p>
        <div className="research-card-grid">
          <PersonaCard
            name={t("Minjun Kim ㅣ")}
            age={t("Male, 34")}
            role={
              <>
                {t("119 Rescue Team, Fire Station in Gyeonggi Province")}
                <br />
                {t("7 Years of Service")}
              </>
            }
            photo={imgProfile1}
            quote={t("“Before entering, I review the robot-generated 3D map of the scene through my AR goggles. Even in dense smoke, I can move directly toward the fire source and victims without hesitation, significantly reducing response time.”")}
            painPoints={[
              'Entering unfamiliar structures leads to lengthy search and waiting times.',
              'Firefighters are forced to rely on radio communication when accessing critical information.',
            ]}
            needs={[
              'Receive real-time hazard information before entering the scene.',
              'Follow the fastest rescue route even in dense smoke to minimize response time.',
            ]}
          />
          <PersonaCard
            name={t("Yiseul Choi ㅣ")}
            age={t("Female, 28")}
            role={
              <>
                {t("Fire Suppression Unit, Fire Station in Gyeongsangbuk-do")}
                <br />
                {t("4 Years of Service")}
              </>
            }
            photo={imgProfile2}
            quote={t("“Since the robot starts recording operational data before entry, the time previously spent reconstructing events and writing reports after deployment has been virtually eliminated.”")}
            painPoints={[
              'Incident data must be reconstructed after operations.',
              'Extensive paperwork consumes valuable recovery time.',
            ]}
            needs={[
              'Real-time automatic data logging.',
              'One-click report generation from collected field data.',
            ]}
          />
        </div>
        <div
          ref={connectorRef}
          className={`transition-all duration-1000 ease-out ${
            isConnectorVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-[50px]'
          }`}
        >
          <PersonaConnectorLine />
        </div>
        <div className="persona-insight text-center">
          <p className="font-[family-name:var(--font-clash)] text-[30px] font-semibold text-fica-yellow">
            Insight
          </p>
          <p className="text-[38px] leading-[1.37] tracking-[-0.76px] text-fica-text">
            <strong>{t("Faster Initial Response")}</strong>{t(" Enables Both ")}
            <br />
            <strong>{t("Administrative Efficiency")}</strong>{t(" and ")}<strong>{t("Psychological Recovery")}</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
