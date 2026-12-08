import { useEffect, useRef, useState, type CSSProperties } from 'react'
import imgBar from '../../assets/exported/0b8b9efee38e12b947d8f246583df709fedcda23.png'
import imgGraphLegend from '../../assets/exported/1a292e676746f118f05c0a5ef341c255daa74be7.svg'
import type { Language } from '../../App'

const researchCopy = {
  ko: {
    title: ['무엇이 소방관을 불안하게 만들고,', '현장을 지체되게 할까요?'],
    summary: '설문 결과, 소방공무원의 스트레스를 유발하는 주요 요인은 직무 자율성 결여로 나타났습니다. 이는 현장의 업무 부담과 심리적 압박을 심화시키는 핵심 원인입니다.',
    stressTitle: '소방공무원 직무 스트레스 요인 심층 분석',
    mentalTitle: '소방공무원 정신건강 실태 분석',
    legend: '소방관 52,802명이 심리적 불안을 겪고 있습니다.',
    source: '자료: 2023년 소방공무원 마음건강 설문 주요 결과',
    countSuffix: '명',
  },
  en: {
    title: ["What's Standing Between", 'Firefighters and Faster Response?'],
    summary: 'Survey results revealed that a lack of operational autonomy is one of the primary sources of stress among firefighters. This limitation increases both workload and psychological pressure, making emergency response more challenging and less efficient.',
    stressTitle: 'Key Sources of Occupational Stress Among Firefighters',
    mentalTitle: 'Mental Health Challenges Among Firefighters',
    legend: '52,802 Firefighters Face Ongoing Mental Health Risks',
    source: 'Source: Key Results of the 2023 Firefighter Mental Health Survey',
    countSuffix: '',
  },
  ja: {
    title: ['何が消防士を不安にさせ、', '現場対応を遅らせるのか？'],
    summary: '調査の結果、消防公務員のストレスを誘発する主な要因は職務自律性の欠如と判明しました。これは、現場の業務負担と心理的圧迫を深める主要な要因です。',
    stressTitle: '消防職員の職務ストレス要因の深層分析',
    mentalTitle: '消防公務員メンタルヘルス実態分析',
    legend: '消防士52,802名が心理的不安を抱えています。',
    source: '資料：2023年消防公務員メンタルヘルス調査主要結果',
    countSuffix: '名',
  },
}

const stressFactors = [
  { labels: { ko: '직무자율성 결여', en: 'Lack of Operational Autonomy', ja: '職務自律性の欠如' }, percent: '44.5%', count: '23,368', width: 514 },
  { labels: { ko: '조직 불공정성', en: 'Organizational Inequity', ja: '組織の不公正性' }, percent: '30.6%', count: '16,057', width: 335 },
  { labels: { ko: '보상 부적절', en: 'Inadequate Compensation', ja: '報酬の不適切さ' }, percent: '24.2%', count: '12,699', width: 294 },
  { labels: { ko: '사회적 지지부족', en: 'Lack of Social Support', ja: '社会的支援不足' }, percent: '22.1%', count: '11,592', width: 270 },
  { labels: { ko: '그 외', en: 'Other Factors', ja: 'その他' }, percent: '38.8%', count: '20,395', width: 462 },
]

const mentalHealthBars = [
  { labels: { ko: '수면장애', en: 'Sleep Disorders', ja: '睡眠障害' }, percent: '27.2%', height: 237 },
  { labels: { ko: '문제성 음주', en: 'Problematic Alcohol Use', ja: '問題飲酒' }, percent: '26.4%', height: 220 },
  { labels: { ko: 'PTSD', en: 'PTSD', ja: 'PTSD' }, percent: '6.5%', height: 115 },
  { labels: { ko: '우울증', en: 'Depression', ja: 'うつ病' }, percent: '6.3%', height: 93 },
]

function MentalHealthGraph({ isVisible, lang }: { isVisible: boolean; lang: Language }) {
  return (
    <article className="research-chart research-mental rounded-[30px] bg-[#141414]">
      <h3 className="text-[24px] leading-[1.6] tracking-[-0.48px] text-[#c5c5c5]">{researchCopy[lang].mentalTitle}</h3>
      <div className="research-mental-grid">
        {mentalHealthBars.map(({ labels, percent, height }, index) => (
          <div className="research-mental-column" key={percent}>
            <div className="research-mental-plot">
              <div
                className={`research-mental-bar ${index === 0 ? 'research-mental-highlight' : ''}`}
                style={{ height: isVisible ? `${height / 237 * 100}%` : '32px' }}
              >
                <span className="font-[family-name:var(--font-clash)] font-semibold">{percent}</span>
              </div>
            </div>
            <p className={index === 0 ? 'text-fica-yellow' : 'text-[#9f9f9f]'}>{labels[lang]}</p>
          </div>
        ))}
      </div>
      <div className="research-mental-legend">
        <img src={imgGraphLegend} alt="" width={97.5} height={50} />
        <p className="text-[16px] font-bold leading-[1.5] text-fica-yellow">{researchCopy[lang].legend}</p>
      </div>
    </article>
  )
}

export default function DeskResearchSection({ lang }: { lang: Language }) {
  const [isVisible, setIsVisible] = useState(false)
  const firstChartRef = useRef<HTMLElement>(null)
  const copy = researchCopy[lang]

  useEffect(() => {
    const target = firstChartRef.current
    if (!target) return

    let timer: number | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        timer = window.setTimeout(() => setIsVisible(true), 250)
        observer.disconnect()
      }
    }, { threshold: 0.15 })

    observer.observe(target)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <section className="research-section w-full bg-fica-black page-gutter">
      <div className="research-heading">
        <p className="font-[family-name:var(--font-clash)] text-[28px] font-semibold text-fica-yellow">Desk Research</p>
        <div className="research-intro">
          <h2 className={`${lang === 'ko' ? 'text-[50px]' : 'text-[40px]'} font-semibold leading-[1.3] tracking-[-1px] text-fica-text`}>
            {copy.title.map((line) => <span className="block" key={line}>{line}</span>)}
          </h2>
          <p className="text-[20px] leading-[1.6] tracking-[-0.48px] text-fica-text/80">{copy.summary}</p>
        </div>
      </div>

      <div className="research-card-grid">
        <article ref={firstChartRef} className="research-chart research-stress rounded-[30px] bg-[#141414]">
          <h3 className="text-[24px] leading-[1.6] tracking-[-0.48px] text-[#c5c5c5]">{copy.stressTitle}</h3>
          <ul className="research-stress-rows">
            {stressFactors.map(({ labels, percent, count, width }, index) => (
              <li className="research-stress-row" key={percent}>
                <div
                  className={`research-stress-meter ${index === 0 ? 'research-stress-highlight' : ''}`}
                  style={{ '--stress-width': `${width / 611 * 100}%`, '--stress-scale': isVisible ? 1 : 0 } as CSSProperties}
                >
                  {index === 0 && <img src={imgBar} alt="" className="research-stress-art" />}
                  <span className="relative text-[20px] font-bold">{labels[lang]}</span>
                  <span className="relative shrink-0 font-[family-name:var(--font-clash)] text-[20px] font-semibold">{percent}</span>
                </div>
                <span className="research-stress-count text-[#666]">{count}{copy.countSuffix}</span>
              </li>
            ))}
          </ul>
        </article>
        <MentalHealthGraph isVisible={isVisible} lang={lang} />
      </div>
      <p className="research-citation text-lg tracking-[-0.36px] text-[#666]">{copy.source}</p>
    </section>
  )
}
