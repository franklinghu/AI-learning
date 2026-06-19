import * as LucideIcons from 'lucide-react'
import { Lock } from 'lucide-react'
import styles from './AchievementBadge.module.css'

export default function AchievementBadge({ achievement, size = 'md' }) {
  const IconComponent = LucideIcons[achievement.icon] || LucideIcons.Award
  const isUnlocked = achievement.unlocked

  return (
    <div
      className={`${styles.badge} ${styles[size]} ${isUnlocked ? styles.unlocked : styles.locked}`}
      title={`${achievement.name}: ${achievement.description}`}
    >
      <div className={styles.iconWrapper}>
        {isUnlocked ? (
          <IconComponent size={size === 'sm' ? 20 : size === 'lg' ? 32 : 24} />
        ) : (
          <Lock size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />
        )}
      </div>
      <span className={styles.name}>{achievement.name}</span>
      {achievement.unlockedAt && (
        <span className={styles.date}>{achievement.unlockedAt}</span>
      )}
    </div>
  )
}
