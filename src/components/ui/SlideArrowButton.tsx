import deviceNext from '../../assets/controls/device-slide-next.svg'
import deviceDisabled from '../../assets/controls/device-slide-disabled.svg'
import techniqueRing from '../../assets/controls/technique-slide-ring.svg'
import techniqueRingDisabled from '../../assets/controls/technique-slide-ring-disabled.svg'
import techniqueChevron from '../../assets/controls/technique-chevron.svg'
import techniqueChevronDisabled from '../../assets/controls/technique-chevron-disabled.svg'

type SlideArrowButtonProps = {
  variant: 'device' | 'technique'
  direction: 'previous' | 'next'
  disabled: boolean
  label: string
  onClick: () => void
}

export default function SlideArrowButton({ variant, direction, disabled, label, onClick }: SlideArrowButtonProps) {
  const previous = direction === 'previous'
  const device = variant === 'device'
  const ring = disabled ? techniqueRingDisabled : techniqueRing
  const arrow = disabled ? techniqueChevronDisabled : techniqueChevron
  const mirrorGlyph = device ? previous !== disabled : !previous

  return (
    <button className="slide-arrow-button" type="button" disabled={disabled} aria-label={label} onClick={onClick}>
      {device ? (
        <img
          src={disabled ? deviceDisabled : deviceNext}
          alt=""
          width="50"
          height="50"
          className={mirrorGlyph ? 'slide-arrow-mirrored' : undefined}
        />
      ) : (
        <>
          <img src={ring} alt="" width="50" height="50" />
          <img
            src={arrow}
            alt=""
            width="28"
            height="28"
            className={`slide-arrow-glyph${mirrorGlyph ? ' slide-arrow-mirrored' : ''}`}
          />
        </>
      )}
    </button>
  )
}
