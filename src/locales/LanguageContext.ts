import { createContext } from 'react'
import type { Language } from '../App'

export const LanguageContext = createContext<Language>('ko')
