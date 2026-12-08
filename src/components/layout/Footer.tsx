import { useSectionCopy } from '../../locales/useSectionCopy'
import imgLogo from '../../assets/exported/e30eeb7b9cea40caed5ae9bc19740bdfd969610e.svg'

const designers = [
  { name: 'Yookyung Han' },
  { name: 'Seungmin Noh' },
  { name: 'Sewon Jang' },
]

export default function Footer() {
  const t = useSectionCopy("Footer")
  return (
    <footer className="site-footer w-full bg-fica-black page-gutter">
      <div className="footer-brand flex min-w-0 flex-col gap-2">
        <div className="flex items-center">
          <img src={imgLogo} alt="" className="size-[88px]" />
          <span className="font-[family-name:var(--font-clash)] text-[58px] font-semibold text-fica-yellow">
            FICA
          </span>
        </div>
        <p className="text-2xl tracking-[-0.48px] text-fica-text">
          © 2026. FICA All rights reserved.
        </p>
      </div>
      <div className="footer-credits">
        {designers.map(({ name }) => (
          <div key={name} className="flex min-w-0 flex-col gap-1.5">
            <p className="footer-role font-bold tracking-[-0.64px] text-fica-text">Designer</p>
            <p className="text-[20px] tracking-[-0.48px] text-fica-muted">{t(name)}</p>
          </div>
        ))}
      </div>
    </footer>
  )
}
