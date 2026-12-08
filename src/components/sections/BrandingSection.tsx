import { useSectionCopy } from '../../locales/useSectionCopy'
import imgEllipse72 from '../../assets/exported/e264502bd592ceae2195b5ad5167a6dd35c6b3b2.svg'
import imgLogo from '../../assets/exported/b79e3ac39361b63901ade5e581b96326761695b8.svg'
import imgVector931 from '../../assets/exported/5a6bb895ca93ba3b959be5231cd8ded89ef28c1b.svg'
import ficaIcon from '../../../public/img/icon_mockup.png'

export default function BrandingSection() {
  const t = useSectionCopy("BrandingSection")
  return (
    <section
      id="design"
      className="branding-section w-full bg-fica-black"
      data-name="section10"
    >
      <div className="branding-title">
        <p className="font-[family-name:var(--font-clash)] text-[30px] font-semibold leading-[1.5] text-fica-yellow">
          Branding
        </p>
        <div className="branding-wordmark leading-[1.2] tracking-[-1.44px]">
          <p className="mb-0">
            <span className="font-bold text-fica-yellow">Fi</span>
            <span className="font-normal text-fica-text">re</span>
            <span className="font-normal text-fica-text">Fighter</span>
          </p>
          <p className="mb-0">
            <span className="font-bold text-fica-yellow">Ca</span>
            <span className="font-normal text-fica-text">re</span>
          </p>
        </div>
      </div>

      <div className="branding-composition">
        <figure className="branding-mockup bg-fica-yellow">
          <img src={ficaIcon} alt="FICA 앱 아이콘" width={745} height={782} />
        </figure>
        <div className="branding-badge bg-[rgba(51,51,51,0.4)] backdrop-blur-[16.75px]">
          <img src={imgLogo} alt="" width={140} height={140} />
          <p className="font-[family-name:var(--font-clash)] font-semibold leading-[1.6] text-white">FICA</p>
        </div>
        <img src={imgEllipse72} alt="" className="branding-connector-point" width={50} height={50} />
        <span className="branding-connector-line" aria-hidden="true">
          <img src={imgVector931} alt="" />
        </span>
      </div>

      <p className="branding-description text-[24px] leading-[1.6] tracking-[-0.48px] text-[#999999]">
        {t("FICA, derived from FireFighter and Care, is an AI partner designed to support firefighters from emergency response to recovery. By connecting critical information into a single ecosystem, it enhances decision-making, safety, and operational efficiency.")}
      </p>
    </section>
  )
}
