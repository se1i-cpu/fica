import { useSectionCopy } from '../../locales/useSectionCopy'
import imgCircleArrow from '../../assets/exported/32e0785c05111f0ff8b08b72ce653e156adcebf6.svg'
import imgCircleMask2 from '../../assets/exported/6e0f95226adfa202ae6afe3f638bf9518aa28d8a.svg'
import imgCircleMask3 from '../../assets/exported/f3a390f04f617663f5b41cd6cb6113414d570e5f.svg'
import imgCircleWave from '../../assets/exported/bad6713a67bcd62eeaffa3873b5287390115de75.png'
import imgDispatch from '../../assets/exported/c6a80674abad3c8e260774d2acf12ebc708b4a71.png'
import imgGogglesMain from '../../assets/exported/a1ef62d3632e52832eac55c5e7677c730593871e.png'
import imgLineDispatch from '../../assets/exported/5931aee96f8c5c1125f10ab0f0159a718c46d443.svg'
import imgLineOffline from '../../assets/exported/b0c6622893daad04771576bcc7ef8789cf8ae9ff.svg'
import imgLineRescue from '../../assets/exported/9e2c6729cabdec8d0423378fe9436c282c150ee8.svg'
import imgLineStability from '../../assets/exported/8e3654b6c9db686a606d8220623fe68bb1d51ce6.svg'
import imgLineThermal from '../../assets/exported/0b549d5718d5512d675d86e01722ffe8f4edd3a4.svg'
import imgLineVital from '../../assets/exported/7286994d941f7f951db5bf5636ba77685591d46f.svg'
import imgRobotScreen from '../../assets/exported/8281c26f455abd6701ab37b6f751a0455eaae366.png'
import imgTacticalMap from '../../assets/exported/84fdcf79a74f57647d0f32bfc268feeee6ba1460.png'
import imgThermalBadge1 from '../../assets/exported/62b70b3e0e820563121bf07e2545b97b026fa27c.png'
import imgThermalBadge2 from '../../assets/exported/1d688b0771667d34ea9533d750a0f25c6db4be8c.png'
import imgThermalView1 from '../../assets/exported/b3814752f6d4e62c585a469c6203bc43698cb26a.png'
import imgThermalView2 from '../../assets/exported/59291a81dcc9018fd8ff2ed11273e703cb588f0a.png'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import SectionBadge from '../ui/SectionBadge'

type CircleVariant = 'default' | 'variant2' | 'variant3'

function CircleDivider() {
  const [variant, setVariant] = useState<CircleVariant>('default')
  const containerRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<number[]>([])
  const hasPlayedRef = useRef(false)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true
          clearTimers()
          setVariant('variant2')
          timersRef.current.push(
            window.setTimeout(() => setVariant('variant3'), 500)
          )
        }
      },
      { threshold: 0.2 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      observer.disconnect()
      clearTimers()
    }
  }, [clearTimers])

  const isExpanded = variant !== 'default'

  return (
    <div
      ref={containerRef}
      className="detail-divider relative overflow-hidden" aria-hidden="true" data-name="circle"
    >
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[73.4%] transition-opacity duration-500 ease-out ${
          variant === 'variant2' ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden
      >
        <img src={imgCircleMask2} alt="" className="absolute inset-0 size-full max-w-none" />
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[73.4%] transition-opacity duration-500 ease-out ${
          variant === 'variant3' ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden
      >
        <img src={imgCircleMask3} alt="" className="absolute inset-0 size-full max-w-none" />
      </div>

      <div
        className="detail-divider-arrow absolute left-1/2 z-10 flex -translate-x-1/2 items-center justify-center transition-[top] duration-500 ease-out"
        style={{ top: isExpanded ? '0' : 'calc(-.69 * var(--divider-arrow-length))' }}
      >
        <div
          className={`flex-none ${variant === 'default' ? 'animate-circle-arrow-bounce' : '-rotate-90'}`}
        >
          <div className="detail-divider-arrow-image relative">
            <img src={imgCircleArrow} alt="" className="absolute inset-0 size-full max-w-none" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[15.5%]">
        <img
          src={imgCircleWave}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </div>
  )
}

function SectionHeading({
  badge,
  children,
  className = '',
  titleClassName = '',
}: {
  badge: string
  children: ReactNode
  className?: string
  titleClassName?: string
}) {
  return (
    <div className={`flex flex-col items-start gap-[28px] ${className}`}>
      <SectionBadge>{badge}</SectionBadge>
      <div
        className={`text-[50px] font-semibold leading-[1.3] tracking-[-1px] text-[#e0e0e0] ${titleClassName}`}
      >
        {children}
      </div>
    </div>
  )
}

function FeatureText({
  title,
  description,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}: {
  title: ReactNode
  description: string
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}) {
  return (
    <div className={`flex flex-col gap-[18px] text-[#e0e0e0] ${className}`}>
      <div
        className={`text-[30px] font-semibold leading-[1.25] tracking-[-0.6px] opacity-80 ${titleClassName}`}
      >
        {title}
      </div>
      <p
        className={`text-[20px] leading-[1.6] tracking-[-0.48px] opacity-60 ${descriptionClassName}`}
      >
        {description}
      </p>
    </div>
  )
}

export default function DeviceDetailsSection() {
  const t = useSectionCopy("DeviceDetailsSection")
  return (
    <section className="device-details-section relative overflow-hidden bg-[#1c1c1c] page-gutter" data-name="section15">
      <div className="detail-group detail-group-robot">
        <div
          data-layout="robot-title"
          data-name="title"
        >
          <SectionHeading badge={t("Tactical Robot")} titleClassName="max-w-[720px]">
            <p className="mb-0">{t("Visualizing Hidden Hazards")} </p>
            <p className="mb-0">{t("for Safer Operations")}</p>
          </SectionHeading>
        </div>

        <div
          data-layout="robot-media" className="relative overflow-hidden rounded-[20px]"
          data-name="image 133"
        >
          <div className="-scale-x-100 size-full">
            <div className="relative size-full overflow-hidden rounded-[20px]">
              <img
                src={imgRobotScreen}
                alt="전술 로봇 화면"
                className="absolute left-[-20.01%] top-0 h-full max-w-none w-[132.35%] object-cover"
              />
            </div>
          </div>
        </div>

        <div
          data-layout="robot-copy"
          data-name="title"
        >
          <FeatureText
            title={t("Safer Operations Through Advanced Reconnaissance")}
            description={t("Before firefighters enter the scene, the tactical robot gathers critical environmental data through integrated sensors and real-time 3D mapping. Fire sources, toxic gas levels, and victim locations are transformed into actionable intelligence, enabling faster and safer operational decisions.")}
          />
        </div>
      </div>

      <CircleDivider />

      <div className="detail-group detail-group-thermal">
        <div
          id="robot-streaming"
          data-layout="thermal-title"
          data-name="title"
        >
          <SectionHeading badge={t("Robot-streaming")} titleClassName="max-w-[720px]">
            <p className="mb-0">{t("See the Scene Before Entry")}</p>
            <p className="mb-0">{t("for Safer Operations")}</p>
          </SectionHeading>
        </div>

        <div
          data-layout="thermal-media"
          data-name="img"
        >
          <div className="flex min-w-0 flex-col items-end gap-4" data-name="img1">
            <div className="detail-thermal-badge">
              <img src={imgThermalBadge1} alt="" className="size-full object-cover" />
            </div>
            <div className="relative aspect-[1319/1028] w-full overflow-hidden rounded-[20px]">
              <img
                src={imgThermalView1}
                alt="열화상 카메라 뷰 1"
                className="absolute left-[-24.05%] top-[-1%] h-[100.97%] max-w-none w-[144.13%] object-cover"
              />
            </div>
          </div>
          <div className="flex min-w-0 flex-col items-end gap-4" data-name="img2">
            <div className="detail-thermal-badge">
              <img src={imgThermalBadge2} alt="" className="size-full object-cover" />
            </div>
            <div className="relative aspect-[1319/1028] w-full overflow-hidden rounded-[20px]">
              <img
                src={imgThermalView2}
                alt="열화상 카메라 뷰 2"
                className="absolute left-[-24.56%] top-[-0.01%] h-[100.02%] max-w-none w-[144.35%] object-cover"
              />
            </div>
          </div>
        </div>

        <div
          data-layout="thermal-copy"
          data-name="title"
        >
          <img src={imgLineThermal} className="detail-connector" alt="" />
          <FeatureText
            title={t("Thermal Vision Switching")}
            description={t("Through remote tablet control, the camera can instantly switch between standard visual imaging and uncooled infrared thermal imaging, allowing firefighters to identify heat sources and hidden hazards in real time.")}
          />
        </div>

        <div
          data-layout="map-media" className="overflow-hidden rounded-[30px]"
          data-name="image 453"
        >
          <img src={imgTacticalMap} alt="전술 지도" className="size-full object-contain" />
        </div>

        <div
          data-layout="reliability-copy"
          data-name="title"
        >
          <img src={imgLineStability} className="detail-connector" alt="" />
          <FeatureText
            title={t("System Reliability & Offline Operation")}
            titleClassName="max-w-[612px]"
            description={t("A disaster-grade wireless mesh network ensures stable communication in unpredictable environments. When necessary, commanders can activate a remote manual override system to maintain operational control during critical situations.")}
          />
        </div>
      </div>

      <div className="detail-group detail-group-map">
        <div
          data-layout="map-title"
          data-name="title"
        >
          <SectionHeading badge={t("Integrated Tactical Map")}>
            <p className="mb-0">{t("Visualizing Complex Indoor Environments")}</p>
            <p className="mb-0">{t("to Locate Victims and Hazards")}</p>
          </SectionHeading>
        </div>

        <div
          data-layout="tactical-media" className="overflow-hidden rounded-[30px]"
          data-name="image 462"
        >
          <video
            src="/videos/map.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="size-full object-contain"
          />
        </div>

        <div className="detail-map-features">
          <div
            data-layout="offline-copy"
            data-name="title"
          >
            <img src={imgLineOffline} className="detail-connector" alt="" />
            <FeatureText
              title={t("Offline Map Download")}
              description={t("Using local data preset technology, tactical maps are securely stored on the device, allowing firefighters to access critical spatial information even when network connectivity is unavailable.")}
            />
          </div>

          <div
            data-layout="rescue-copy"
            data-name="title"
          >
            <img src={imgLineRescue} className="detail-connector" alt="" />
            <FeatureText
              title={t("Victim Monitoring")}
              description={t("AI-powered computer vision identifies victim locations and occupancy data in real time, enabling faster and more effective rescue operations.  ")}
            />
          </div>
        </div>
      </div>

      <CircleDivider />

      <div className="detail-group detail-group-goggles">
        <div
          id="tactical-goggles"
          data-layout="goggles-title"
          data-name="title"
        >
          <SectionHeading badge={t("Tactical Goggles")} titleClassName="max-w-[651px]">
            <p className="mb-0">{t("Making Invisible Risks Visible for Faster Response")}</p>
          </SectionHeading>
        </div>

        <div
          data-layout="goggles-image" className="overflow-hidden rounded-[20px]"
          data-name="img"
        >
          <img src={imgGogglesMain} alt="전술 고글 화면" className="size-full object-cover" />
        </div>

        <div
          data-layout="goggles-video" className="overflow-hidden rounded-[20px]"
          data-name="고글 영상 1"
        >
          <video
            src="/videos/section15.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="size-full object-contain"
          />
        </div>

        <div
          data-layout="goggles-copy"
          data-name="title"
        >
          <FeatureText
            title={
              <>
                <p className="mb-0">{t("Tactical AR Navigation")} </p>
                <p className="mb-0">{t("Powered by Spatial Intelligence")}</p>
              </>
            }
            description={t("Spatial data collected by the reconnaissance robot is transformed into real-time AR guidance and HUD overlays, delivering critical navigation and hazard information directly within the firefighter's field of view.")}
            descriptionClassName="max-w-[616px]"
          />
        </div>
      </div>

      <div className="detail-group detail-group-dispatch">
        <div
          data-layout="dispatch-title"
          data-name="title"
        >
          <SectionHeading badge={t("Dispatch Assignment")} titleClassName="max-w-[706px]">
            <p className="mb-0">{t("Assigning the Right Firefighter")}</p>
            <p className="mb-0">{t("Through Data-Driven Matching")}</p>
          </SectionHeading>
        </div>

        <div
          data-layout="dispatch-media" className="overflow-hidden rounded-[30px]"
          data-name="image 464"
        >
          <img src={imgDispatch} alt="출동 배정 화면" className="size-full object-contain" />
        </div>

        <div
          data-layout="dispatch-copy"
          data-name="title"
        >
          <img src={imgLineDispatch} className="detail-connector" alt="" />
          <FeatureText
            title={t("Intelligent Dispatch Assignment System")}
            description={t("Real-time biometric data is analyzed to generate automated assignment scores for each firefighter. Personnel with unstable physiological conditions are automatically excluded from deployment recommendations, ensuring optimal crew readiness and operational safety.")}
          />
        </div>
      </div>

      <div className="detail-group detail-group-vital">
        <div
          data-layout="vital-title"
          data-name="title"
        >
          <SectionHeading badge={t("Vital Status")} titleClassName="max-w-[751px]">
            <p className="mb-0">{t("Analyzing Vital Data in Real Time")}</p>
            <p className="mb-0">{t("to Support Safer Operations")}</p>
          </SectionHeading>
        </div>

        <div
          data-layout="vital-media" className="overflow-hidden rounded-[30px]"
          data-name="image 463"
        >
          <video
            src="/videos/vital.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="size-full object-contain"
          />
        </div>

        <div
          data-layout="vital-copy"
          data-name="title"
        >
          <img src={imgLineVital} className="detail-connector" alt="" />
          <FeatureText
            title={
              <>
                {t("Vital Monitoring")}
                <br />
                {t("& Crew Rotation Alerts")}
              </>
            }
            description={t("Predictive heat-stress algorithms continuously analyze real-time biometric data. When vital indicators reach critical thresholds, instant visual alerts support timely crew rotation and safer field operations.")}
          />
        </div>
      </div>
    </section>
  )
}
