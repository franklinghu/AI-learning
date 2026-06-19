import { useNavigate } from 'react-router-dom'
import { Clock, BookOpen, TrendingUp } from 'lucide-react'
import { subjects } from '../../data/mockData'
import styles from './CourseCard.module.css'

export default function CourseCard({ course }) {
  const navigate = useNavigate()
  const subject = subjects.find(s => s.id === course.subject)

  return (
    <div
      className={styles.card}
      onClick={() => navigate(`/course/${course.id}`)}
    >
      <div
        className={styles.thumbnail}
        style={{ '--subject-color': subject?.color || 'var(--primary)' }}
      >
        <span className={styles.subjectBadge}>{subject?.name}</span>
        <span className={styles.gradeBadge}>{course.grade}</span>
      </div>
      <div className={styles.content}>
        <h4 className={styles.title}>{course.title}</h4>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Clock size={12} />
            {course.duration}
          </span>
          <span className={styles.metaItem}>
            <BookOpen size={12} />
            {course.completedLessons}/{course.lessons} 课时
          </span>
        </div>
        {course.progress > 0 && (
          <div className={styles.progressWrapper}>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <span className={styles.progressText}>
              {course.progress === 100 ? (
                <TrendingUp size={12} />
              ) : (
                `${course.progress}%`
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
