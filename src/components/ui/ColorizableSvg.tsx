type ColorizableSvgProps = {
  src: string
}

export default function ColorizableSvg({ src }: ColorizableSvgProps) {
  return (
    <span
      aria-hidden="true"
      className="colorizable-svg"
      style={{ maskImage: `url("${src}")` }}
    />
  )
}
