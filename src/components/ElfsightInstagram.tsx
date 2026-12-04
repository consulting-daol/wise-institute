'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'

const APP_CLASS = 'elfsight-app-2e86006e-ae57-4f36-a3a5-1d7a2a0b162f'

/**
 * Loads the Elfsight Instagram widget only when it approaches the viewport,
 * so its ~180 KB script and image requests stay off the initial page load.
 */
export default function ElfsightInstagram() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={ref} className="min-h-[320px]">
      {visible && (
        <>
          <div className={APP_CLASS} data-elfsight-app-lazy />
          <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
        </>
      )}
    </div>
  )
}
