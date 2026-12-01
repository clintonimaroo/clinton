// Created by Clinton Imaro on 30th November 2026.
'use client'

import { useEffect, useState } from 'react'

const LAYERS = [0.5, 1, 2, 4, 8]

export default function BottomBlur() {
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      setAtEnd(left < 24)
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="bottom-blur" data-hidden={atEnd || undefined} aria-hidden="true">
      {LAYERS.map((radius, index) => (
        <span key={radius} style={{ '--blur': `${radius}px`, '--from': `${index * 16}%`, '--to': `${index * 16 + 40}%` } as React.CSSProperties} />
      ))}
    </div>
  )
}
