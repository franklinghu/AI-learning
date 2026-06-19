import { useEffect, useState } from 'react'
import styles from './ProgressRing.module.css'

export default function ProgressRing({
  progress,
  size = 80,
  strokeWidth = 6,
  color = 'var(--primary)',
  bgColor = 'var(--border-light)',
  showValue = true,
  children
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress)
    }, 100)
    return () => clearTimeout(timer)
  }, [progress])

  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (animatedProgress / 100) * circumference

  return (
    <div className={styles.ring} style={{ width: size, height: size }}>
      <svg width={size} height={size} className={styles.svg}>
        <circle
          className={styles.bg}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={bgColor}
        />
        <circle
          className={styles.progress}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      {showValue ? (
        <span className={styles.value} style={{ fontSize: size * 0.22 }}>
          {Math.round(progress)}%
        </span>
      ) : (
        children
      )}
    </div>
  )
}
