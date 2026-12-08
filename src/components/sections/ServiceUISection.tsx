import { useSectionCopy } from '../../locales/useSectionCopy'
import imgCommanderScreen from '../../assets/exported/19f7833a56f8916a65f7347d497dbfb462e5a600.png'
import imgMemberScreen from '../../assets/exported/e521b33d2deb5531c6ab4e963c44ce0bad12a425.png'
import imgOnboardingCamera from '../../assets/exported/9e932de3fbd7a9a9a1f45db4ac5b1619e5a1f192.png'
import imgOnboardingLogin from '../../assets/exported/829c633d52af391295d69ce039f3b585a7756431.png'
import imgOnboardingManual from '../../assets/exported/7f1a5360e3ed9f0d76a87d6da46465a4b7af5b12.png'
import imgOnboardingVital from '../../assets/exported/afac788ca350c66893fa2670163ff69d43d44290.png'

import { useState, type ReactNode } from 'react'

const imgArrow = '/img/arrow.png'

const ONBOARDING_STEPS = [
  {
    label: 'Sign In',
    image: imgOnboardingLogin,
    imageAlt: '온보딩 로그인 화면',
    cardTitle: ['Begin Registration ', 'for Safer Operations'],
  },
  {
    label: 'Camera Check',
    image: imgOnboardingCamera,
    imageAlt: '소속 권한 인증 카메라 화면',
    cardTitle: ['Verify Your Identity ', 'for Tactical Access'],
  },
  {
    label: 'Manual Check',
    image: imgOnboardingManual,
    imageAlt: '소속 권한 인증 수기작성 화면',
    cardTitle: ['Verify Your Identity', 'for Tactical Access'],
  },
  {
    label: 'Vital Setup',
    image: imgOnboardingVital,
    imageAlt: '개인 바이탈 설정 화면',
    cardTitle: ['Provide Medical Information ', 'for Emergency Response'],
  },
] as const

function Badge({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center justify-center rounded-full bg-[#999999] px-6 py-[6px]">
      <span className="text-[20px] font-bold leading-[1.5] tracking-[-0.4px] text-[#e0e0e0]">
        {children}
      </span>
    </div>
  )
}

function DashboardScreen({
  className,
  filename,
  poster,
  caption,
}: {
  className: string
  filename: string
  poster: string
  caption: string
}) {
  return (
    <figure className={className}>
      <div className="service-ui-screen overflow-hidden">
        <video
          src={filename}
          poster={poster}
          className="size-full object-contain"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
      <figcaption className="mt-4 text-[18px] leading-[1.5] tracking-[-0.36px] text-[#999999]">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function ServiceUISection() {
  const t = useSectionCopy("ServiceUISection")
  const [activeStep, setActiveStep] = useState(0)
  const currentStep = ONBOARDING_STEPS[activeStep]

  return (
    <section className="service-ui-section bg-white page-gutter" data-name="section14">
      <div className="service-ui-registration">
        <div className="flex min-w-0 flex-col items-start gap-7">
          <Badge>{t("Onboarding")}</Badge>
          <h2 className="text-[50px] font-semibold leading-[1.3] tracking-[-1px] text-[#0b0b0b]">
            <span className="block">{t("Begin Your Registration")}</span>
            <span className="block">{t("for Safer Operations")}</span>
          </h2>
        </div>

        <div className="service-ui-steps">
          <div className="service-ui-preview relative overflow-hidden bg-[#0a0a0a]">
            {ONBOARDING_STEPS.map((step, index) => (
              <img
                key={step.image}
                src={step.image}
                alt={index === activeStep ? step.imageAlt : ''}
                aria-hidden={index !== activeStep}
                className={`absolute inset-0 size-full object-contain transition-opacity duration-500 ${
                  index === activeStep ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
          <div className="service-ui-options flex min-w-0 flex-col justify-between bg-[#f7f7f7]">
            <div className="text-[20px] font-bold leading-[1.5] tracking-[-0.4px] text-[#999999]">
              {currentStep.cardTitle.map((line) => <p key={line}>{t(line)}</p>)}
            </div>
            <div className="grid gap-2">
              {ONBOARDING_STEPS.map((step, index) => {
                const isActive = index === activeStep

                return (
                  <button
                    key={step.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStep(index)}
                    className="service-ui-option w-full text-left"
                  >
                    <img src={imgArrow} alt="" width={28} height={28} className={`service-ui-option-arrow ${isActive ? '' : 'invisible'}`} />
                    <span
                      className={`min-w-0 font-bold leading-[1.4] tracking-[-0.02em] ${
                        isActive ? 'text-[#333333]' : 'text-[#999999]'
                      }`}
                    >
                      {t(step.label)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="service-ui-dashboard">
        <div className="service-ui-dashboard-title flex min-w-0 flex-col items-start gap-7">
          <Badge>{t("Main")}</Badge>
          <h2 className="text-[40px] font-semibold leading-[1.3] tracking-[-1px] text-[#0b0b0b]">
            <span className="block">{t("From Dispatch to Recovery,")}</span>
            <span className="block">{t("Everything You Need in One View")}</span>
          </h2>
        </div>

        <DashboardScreen
          className="service-ui-member"
          filename="/videos/main_3.mp4#t=0.001"
          poster={imgMemberScreen}
          caption={t("Firefighter Dashboard")}
        />
        <DashboardScreen
          className="service-ui-commander"
          filename="/videos/main_4.mp4#t=0.001"
          poster={imgCommanderScreen}
          caption={t("Commander Dashboard")}
        />
        <div className="service-ui-dashboard-copy flex min-w-0 flex-col gap-[18px]">
          <h3 className="text-[30px] font-semibold leading-[1.25] tracking-[-0.6px] text-[#0b0b0b]">
            {t("Personalized Tactical Control System")}
          </h3>
          <p className="text-[20px] leading-[1.6] tracking-[-0.48px] text-[#999999]">
            {t("Objective operational data replaces guesswork, enabling firefighters to respond with confidence and precision. From field command and crew management to recovery and mental wellness support, every critical function is unified within a single intuitive dashboard experience.")}
          </p>
        </div>
      </div>
    </section>
  )
}
