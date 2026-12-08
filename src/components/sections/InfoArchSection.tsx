import ia from '../../../public/img/IA.png'
export default function InfoArchSection() {
  return (
    <section className="architecture-section w-full bg-white pt-[130px] pb-[130px] page-gutter">
      <p id="architecture-title" className="mb-[120px] font-[family-name:var(--font-clash)] text-[28px] font-semibold text-fica-dark">
        Information Architecture
      </p>
      <div className="architecture-diagram" role="region" aria-labelledby="architecture-title" tabIndex={0}>
        <img src={ia} alt="FICA application navigation diagram" width={1760} height={857} />
      </div>
    </section>
  )
}
