import imgTopBtn from '../../assets/exported/80dfd4d53f558ae86920904a57dcb1b5525f263e.svg'

import { useEffect, useState } from 'react'
export default function TopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      aria-label="맨 위로"
      data-name="top_btn"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="top-button fixed z-40 size-10 transition-opacity hover:opacity-80"
    >
      <img alt="" width="40" height="40" className="block" src={imgTopBtn} />
    </button>
  )
}
