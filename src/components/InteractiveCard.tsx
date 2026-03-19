'use client'
import { ReactNode, useState } from 'react'

export default function InteractiveCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`rounded-lg ${isHovered ? 'shadow-2xl bg-neutral-200' : 'shadow-lg bg-white'} ${className}`}
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      {children}
    </div>
  )
}
