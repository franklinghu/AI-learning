import * as LucideIcons from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import styles from './ModuleCard.module.css'

export default function ModuleCard({ module, variant = 'default' }) {
  const navigate = useNavigate()
  const IconComponent = LucideIcons[module.icon] || LucideIcons.BookOpen
  const progress = Math.round((module.completedCourses / module.totalCourses) * 100)

  return (
    <div
      className={`${styles.card} ${styles[variant]}`}
      style={{ '--module-color': module.color }}
      onClick={() => navigate(`/modules/${module.id}`)}
    >
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <IconComponent size={22} />
        </div>
        <div className={styles.progress}>
          <span className={styles.progressText}>{progress}%</span>
        </div>
      </div>
      <h3 className={styles.name}>{module.name}</h3>
      <p className={styles.description}>{module.description}</p>
      <div className={styles.footer}>
        <span className={styles.courses}>
          {module.completedCourses}/{module.totalCourses} 课程
        </span>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
