import * as LucideIcons from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import styles from './SubjectCard.module.css'

export default function SubjectCard({ subject }) {
  const navigate = useNavigate()
  const IconComponent = LucideIcons[subject.icon] || LucideIcons.BookOpen

  return (
    <div
      className={styles.card}
      style={{ '--subject-color': subject.color }}
      onClick={() => navigate(`/subjects/${subject.id}`)}
    >
      <div className={styles.iconWrapper}>
        <IconComponent size={28} />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{subject.name}</h3>
        <p className={styles.description}>{subject.description}</p>
        <div className={styles.progress}>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${subject.progress}%` }}
            />
          </div>
          <span className={styles.progressText}>{subject.progress}%</span>
        </div>
      </div>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{subject.completedHours}</span>
          <span className={styles.statLabel}>已完成小时</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{subject.totalHours}</span>
          <span className={styles.statLabel}>总小时数</span>
        </div>
      </div>
    </div>
  )
}
