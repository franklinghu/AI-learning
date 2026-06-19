import { useNavigate } from 'react-router-dom'
import { TrendingUp, Clock, Award, Star } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import styles from './LearningPathCard.module.css'

export default function LearningPathCard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const stats = [
    { icon: Clock, label: '总学习时长', value: `${user?.totalLearningHours || 0}h`, color: 'var(--info)' },
    { icon: Award, label: '完成课程', value: `${user?.coursesCompleted || 0}/${user?.totalCourses || 0}`, color: 'var(--success)' },
    { icon: Star, label: '学习积分', value: user?.points || 0, color: 'var(--warning)' },
    { icon: TrendingUp, label: '当前等级', value: `Lv.${user?.level || 1}`, color: 'var(--primary)' }
  ]

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>我的学习路径</h3>
          <p className={styles.subtitle}>当前阶段：能力提升</p>
        </div>
        <div className={styles.levelBadge}>
          <span className={styles.levelText}>Lv.{user?.level || 1}</span>
        </div>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressHeader}>
          <span>距离下一阶段</span>
          <span className={styles.progressPercent}>68%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '68%' }} />
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map((stat, index) => (
          <div key={index} className={styles.stat}>
            <div className={styles.statIcon} style={{ '--stat-color': stat.color }}>
              <stat.icon size={16} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <button
        className={styles.recommendButton}
        onClick={() => navigate('/learning-path')}
      >
        查看个性化推荐
      </button>
    </div>
  )
}
