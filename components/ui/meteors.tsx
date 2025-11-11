"use client"

import React, { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface MeteorsProps {
  number?: number
  minDelay?: number
  maxDelay?: number
  minDuration?: number
  maxDuration?: number
  angle?: number
  className?: string
}

export const Meteors = ({
  number = 20,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 10,
  angle = 215,
  className,
}: MeteorsProps) => {
  const [meteorStyles, setMeteorStyles] = useState<
    Array<{ style: React.CSSProperties; color: string }>
  >([])

  const colors = [
    "#00FFFF", // cyan
    "#FF007F", // pink
    "#FFD700", // gold
    "#FF4500", // orange
    "#7B68EE", // violet
    "#00FF7F", // green
    "#1E90FF", // blue
  ]

  useEffect(() => {
    const styles = [...new Array(number)].map(() => {
      const color = colors[Math.floor(Math.random() * colors.length)]
      return {
        style: {
          "--angle": -angle + "deg",
          top: "-5%",
          left: `calc(0% + ${Math.floor(Math.random() * window.innerWidth)}px)`,
          animationDelay:
            Math.random() * (maxDelay - minDelay) + minDelay + "s",
          animationDuration:
            Math.floor(Math.random() * (maxDuration - minDuration) + minDuration) +
            "s",
        } as React.CSSProperties,
        color,
      }
    })
    setMeteorStyles(styles)
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle])

  return (
    <>
      {meteorStyles.map((meteor, idx) => (
        <span
          key={idx}
          style={{ ...meteor.style, backgroundColor: meteor.color }}
          className={cn(
            "animate-meteor pointer-events-none absolute size-0.5 rotate-(--angle) rounded-full shadow-[0_0_0_1px_#ffffff10]",
            className
          )}
        >
          <div
            className="pointer-events-none absolute top-1/2 -z-10 h-px w-[50px] -translate-y-1/2"
            style={{
              background: `linear-gradient(to right, ${meteor.color}, transparent)`,
            }}
          />
        </span>
      ))}
    </>
  )
}
