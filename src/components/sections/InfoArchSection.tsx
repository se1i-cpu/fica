import ia from '../../../public/img/IA.png'
export default function InfoArchSection() {
  return (
    <section className="architecture-section w-full bg-white pt-[130px] pb-[130px] page-gutter">
      <p className="mb-[120px] font-[family-name:var(--font-clash)] text-[28px] font-semibold text-fica-dark">
        Information Architecture
      </p>
      <img src={ia} alt="Information Architecture" className="w-full object-contain" />
    </section>
  )
}
