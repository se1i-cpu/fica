import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** Scale only a composed illustration, never the surrounding readable copy. */
export default function ScaledArtwork({ width, height, children }: {
  width: number
  height: number
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const fit = (availableWidth: number) => setScale(Math.min(1, availableWidth / width))
    fit(element.clientWidth)
    const observer = new ResizeObserver(([entry]) => {
      fit(entry.contentRect.width)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [width])

  return (
    <div ref={ref} className="scaled-artwork" style={{ maxWidth: width, aspectRatio: `${width} / ${height}` }}>
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  )
}
