'use client'

import { useEffect } from 'react'

export function EasterEggs() {
  useEffect(() => {
    // Console message
    console.log(
      '%c🍖 Si vous lisez ça, venez goûter le couscous mouton. Vous nous remercierez.\n%cAux Brochettes — 82 Rue du Moulin Vert, Paris 14e',
      'font-size: 16px; font-weight: bold; color: #C4724E;',
      'font-size: 12px; color: #7A6858;'
    )

    // Dynamic title on tab return
    const originalTitle = document.title
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        document.title = 'Aux Brochettes — Vous nous manquiez déjà !'
        setTimeout(() => {
          document.title = originalTitle
        }, 2000)
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  return null
}
