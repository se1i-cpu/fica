import imgLogo from '../../assets/exported/68e3c4fa0b0dfd620e708b7fa44ea498008aff0c.svg'

import { useEffect, useState } from 'react'
import type { Language } from '../../App'

const navItems = ['Video', 'Planning', 'Technique', 'Design', 'Service'] as const

const languageOptions = [
  { value: 'ko', label: 'KO' },
  { value: 'en', label: 'EN' },
  { value: 'ja', label: 'JP' },
] as const

type HeaderProps = {
  lang: Language
  setLang: (lang: Language) => void
}

export default function Header({ lang, setLang }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <header
      onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false) }}
      className={`site-header fixed top-0 z-50 flex w-full items-center justify-between bg-white/45 py-3 backdrop-blur-[30px] transition-transform duration-300 page-gutter ${
        isVisible || menuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <a href="#" className="block size-12 shrink-0">
        <img src={imgLogo} alt="FICA" className="size-full" />
      </a>

      <div className="flex items-center gap-3">
        <nav aria-label="주 메뉴" className="desktop-nav hidden items-center gap-5 xl:flex">
          {navItems.map((item, index) => (
            <a
              key={`${item}-${index}`}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="rounded-full px-5 py-1.5 text-xl tracking-[-0.4px] text-fica-black opacity-30 transition hover:opacity-100"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="language-toggle rounded-full border border-black/10 bg-white/70">
          {languageOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={lang === option.value}
              onClick={() => setLang(option.value)}
              className={`language-toggle-option rounded-full font-medium transition ${
                lang === option.value
                  ? 'bg-fica-black text-white'
                  : 'text-fica-black/60 hover:text-fica-black'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="모바일 주 메뉴" className="mobile-navigation" hidden={!menuOpen}>
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
        ))}
      </nav>
    </header>
  )
}
