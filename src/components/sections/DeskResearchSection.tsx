import imgBar from '../../assets/exported/0b8b9efee38e12b947d8f246583df709fedcda23.png'
import imgGraphLegend from '../../assets/exported/1a292e676746f118f05c0a5ef341c255daa74be7.svg'

import { useEffect, useRef, useState } from 'react'
import type { Language } from '../../App'




const stressFactors = [
  { label: 'Lack of Operational Autonomy', labelKo: '직무자율성 결여', labelJa: '職務自律性の欠如', percent: '44.5%', count: '23,368', width: '600px', highlight: true },
  { label: 'Organizational Inequity', labelKo: '조직 불공정성', labelJa: '組織の不公正性', percent: '30.6%', count: '16,057', width: '405px' },
  { label: 'Inadequate Compensation', labelKo: '보상 부적절', labelJa: '報酬の不適切さ', percent: '24.2%', count: '12,699', width: '364px' },
  { label: 'Lack of Social Support', labelKo: '사회적 지지부족', labelJa: '社会的支援不足', percent: '22.1%', count: '11,592', width: '320px' },
  { label: 'Other Factors', labelKo: '그 외', labelJa: 'その他', percent: '38.8%', count: '20,395', width: '462px' },
]

const mentalHealthBars = [
  {
    label: 'Sleep Disorders',
    labelKo: '수면장애',
    labelJa: '睡眠障害',
    percent: '27.2%',
    x: 0,
    y: -1,
    height: 237,
    highlight: true,
    centerPercent: false,
    paddingX: 27,
  },
  {
    label: 'Problematic Alcohol Use',
    labelKo: '문제성 음주',
    labelJa: '問題飲酒',
    percent: '26.4%',
    x: 149,
    y: 16,
    height: 220,
    centerPercent: false,
    paddingX: 25,
  },
  {
    label: 'PTSD',
    labelKo: 'PTSD',
    labelJa: 'PTSD',
    percent: '6.5%',
    x: 298,
    y: 121,
    height: 115,
    centerPercent: false,
    paddingX: 31,
  },
  {
    label: 'Depression',
    labelKo: '우울증',
    labelJa: 'うつ病',
    percent: '6.3%',
    x: 447,
    y: 143,
    height: 93,
    centerPercent: false,
    paddingX: 32,
  },
]

function MentalHealthGraph({ isVisible, lang }: { isVisible: boolean; lang: Language }) {
  return (
    <div
      className="relative mx-auto h-[558px] w-[746px] max-w-full rounded-[30px] bg-[#141414] lg:h-full"
      data-name="graph_2"
    >
      <div
        className="absolute left-[93px] top-[59px] flex w-[559px] max-w-[calc(100%-186px)] flex-col gap-[6px]"
        data-name="graph_area"
      >
        <div className="flex w-full flex-col gap-[68px]" data-name="bar_area">
          <p className="text-[24px] leading-[1.6] tracking-[-0.48px] text-[#c5c5c5]">
            {lang === 'ko'
              ? '소방공무원 정신건강 실태 분석'
              : lang === 'ja'
                ? '消防公務員メンタルヘルス実態分析'
                : 'Mental Health Challenges Among Firefighters'}
          </p>

          <div className="flex w-full flex-col gap-[14px]" data-name="bar_area">
            <div
              className="relative h-[237px] w-full border-b border-solid border-[#999]"
              data-name="bar"
            >
              {mentalHealthBars.map((bar, index) => (
                <div
                  key={bar.label}
                  className={`absolute flex w-[112px] flex-col rounded-tl-[30px] rounded-tr-[30px] py-3 transition-all duration-1000 ease-out ${
                    bar.centerPercent ? 'items-center justify-center' : 'items-center'
                  } ${
                    bar.highlight
                      ? 'bg-gradient-to-b from-[#f3ff47] to-[#e3d550]'
                      : 'bg-[#353535]'
                  }`}
                  style={{
                    left: `${bar.x / 559 * 100}%`,
                    width: '20%',
                    bottom: 0,
                    height: isVisible ? bar.height : '20px',
                    paddingLeft: 4,
                    paddingRight: 4,
                  }}
                  data-name={`bar_${index + 1}`}
                >
                  <span
                    className={`w-full font-[family-name:var(--font-clash)] text-[20px] font-semibold leading-[1.6] tracking-[-0.4px] ${
                      bar.highlight ? 'text-[#121212]' : 'text-[#999]'
                    } ${bar.centerPercent ? 'whitespace-nowrap' : ''}`}
                  >
                    {bar.percent}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative h-[30px] w-full" data-name="title">
              {mentalHealthBars.map((bar) => (
                <p
                  key={bar.label}
                  className={`absolute top-0 w-[112px] text-center text-[20px] leading-[1.5] tracking-[-0.4px] ${
                    bar.highlight ? 'text-[#f3ff47]' : 'text-[#9f9f9f]'
                  }`}
                  style={{ left: `${bar.x / 559 * 100}%`, width: '20%' }}
                >
                  {lang === 'ko' ? bar.labelKo : lang === 'ja' ? bar.labelJa : bar.label}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`ml-[58px] ${lang === 'ko' ? 'mt-0' : 'mt-[30px]'} flex items-end gap-[10px]`}
          data-name="title"
        >
          <div className="relative h-[50px] w-[97px] shrink-0" data-name="Group 1063">
            <div className="absolute inset-[0_0_0_-0.52%]">
              <img src={imgGraphLegend} alt="" className="block size-full max-w-none" />
            </div>
          </div>
          <p className="shrink-0 whitespace-nowrap text-[16px] font-bold leading-[0.5] tracking-[-0.4145px] text-[#f3ff47]">
            {lang === 'ko'
              ? '소방관 52,802명이 심리적 불안을 겪고 있습니다.'
              : lang === 'ja'
                ? '消防士52,802名が心理的不安を抱えています。'
                : '52,802 Firefighters Face Ongoing Mental Health Risks'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function DeskResearchSection({ lang }: { lang: Language }) {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let timer: number
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setIsVisible(true), 800)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return (
    <section className="research-section w-full bg-fica-black pt-[310px] pb-[320px] page-gutter">
      <div className="mb-24 flex flex-col gap-7">
        <p className="font-[family-name:var(--font-clash)] text-[28px] font-semibold text-fica-yellow">
          Desk Research
        </p>
        <div className="flex flex-col gap-8 xl:flex-row xl:gap-[180px] ">
          <h2
            className={`shrink-0 font-semibold leading-[1.3] text-fica-text ${
              lang === 'ko'
                ? 'text-[50px] tracking-[-1.25px]'
                : 'text-4xl tracking-[-1px] md:text-[40px]'
            }`}
          >
            {lang === 'ko' ? (
              <>
                무엇이 소방관을 불안하게 만들고,
                <br />
                현장을 지체되게 할까요?
              </>
            ) : (
              <>
                {lang === 'ja' ? (
                  <>何が消防士を不安にさせ、<br />現場対応を遅らせるのか？</>
                ) : (
                  <>What's Standing Between<br />Firefighters and Faster Response?</>
                )}
              </>
            )}
          </h2>
          <p className="text-xl leading-[1.6] tracking-[-0.48px] text-fica-text/80 md-text[24px]">
            {lang === 'ko' ? (
              <>
                설문 결과, 소방공무원의 스트레스를 유발하는 주요 요인은 직무 자율성 결여로
                <br />
                나타났습니다. 이는 현장의 업무 부담과 심리적 압박을 심화시키는 핵심 원인입니다.
              </>
            ) : (
              lang === 'ja' ? (
                <>調査の結果、消防公務員のストレスを誘発する主な要因は職務自律性の欠如と<br />判明しました。これは、現場の業務負担と心理的圧迫を深める主要な要因です。</>
              ) : (
                'Survey results revealed that a lack of operational autonomy is one of the primary sources of stress among firefighters. This limitation increases both workload and psychological pressure, making emergency response more challenging and less efficient.'
              )
            )}
          </p>
        </div>
      </div>

      <div ref={containerRef} className="flex flex-col items-end gap-6">
        <div className="grid w-full gap-7 lg:grid-cols-2">
          <div className="rounded-[30px] bg-[#141414] p-12 lg:p-16">
            <p className="mb-11 text-2xl tracking-[-0.48px] text-[#c5c5c5]">
              {lang === 'ko'
                ? '소방공무원 직무 스트레스 요인 심층 분석'
                : lang === 'ja'
                  ? '消防職員の職務ストレス要因の深層分析'
                  : <>Key Sources of Occupational Stress <br />Among Firefighters</>}
            </p>
            <div className="flex flex-col gap-5">
              {stressFactors.map((item) => (
                <div key={item.label} className="flex items-center gap-8">
                  <div
                    className={`flex items-center justify-between rounded-br-[30px] rounded-tr-[30px] px-4 py-3 transition-all duration-1000 ease-out ${
                      item.highlight ? 'relative overflow-hidden' : 'bg-[#212121] text-[#999]'
                    }`}
                    style={{
                      width: '100%',
                      background: item.highlight ? undefined : `linear-gradient(to right, #212121 ${isVisible ? parseFloat(item.percent) / 44.5 * 100 : 0}%, transparent 0)`,
                    }}
                  >
                    {item.highlight && (
                      <img src={imgBar} alt="" className="absolute inset-0 size-full object-cover" />
                    )}
                    <span className={`relative text-xl font-bold ${item.highlight ? 'text-[#121212]' : ''}`}>
                      {lang === 'ko' ? item.labelKo : lang === 'ja' ? item.labelJa : item.label}
                    </span>
                    <span className={`relative font-[family-name:var(--font-clash)] text-xl font-semibold ${item.highlight ? 'text-[#121212]' : ''}`}>
                      {item.percent}
                    </span>
                  </div>
                  <span className="shrink-0 text-base text-[#666]">{item.count}{lang === 'ko' ? '명' : lang === 'ja' ? '名' : ''}</span>
                </div>
              ))}
            </div>
          </div>

          <MentalHealthGraph isVisible={isVisible} lang={lang} />
        </div>
        <p className="text-lg tracking-[-0.36px] text-[#666]">
          {lang === 'ko'
            ? '자료: 2023년 소방공무원 마음건강 설문 주요 결과'
            : lang === 'ja'
              ? '資料：2023年消防公務員メンタルヘルス調査主要結果'
              : 'Source: Key Results of the 2023 Firefighter Mental Health Survey'}
        </p>
      </div>
    </section>
  )
}
