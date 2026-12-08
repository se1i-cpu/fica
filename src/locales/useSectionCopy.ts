import { useContext } from 'react'
import { LanguageContext } from './LanguageContext'
import { japaneseCopy } from './ja'
import { koreanCopy } from './ko'

export function useSectionCopy(section: string) {
  const language = useContext(LanguageContext)

  return (text: string): string => {
    const key = text.trim().replace(/\s+/g, ' ')
    const copy = language === 'ko'
      ? koreanCopy[section]
      : language === 'ja'
        ? japaneseCopy[section]
        : undefined
    return copy?.[key] ?? text
  }
}
