import imgPolygon from '../../assets/exported/58f6a249803b31b4af7055a46d29419e77974a73.svg'
import final from '../../../public/img/final.png'

export default function GallerySection() {
  return (
    <section className="fica-gallery relative" data-name="section18">
      <img src={final} width={1559} height={1009} alt="FICA 서비스 갤러리" className="block h-auto w-full" />
      <img src={imgPolygon} alt="" className="fica-gallery-notch pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rotate-180" />
    </section>
  )
}
