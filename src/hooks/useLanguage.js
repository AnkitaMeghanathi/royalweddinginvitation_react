import { useState } from 'react'
import { translations } from '../data/weddingData'

export function useLanguage() {
  const [language, setLanguage] = useState('en')
  return { language, setLanguage, t: translations[language] }
}
