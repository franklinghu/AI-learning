import { NavBar } from '../components/layout'
import { AchievementBadge } from '../components/features'
import { achievements, leaderboard, userStats } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { Trophy, Flame, Star, Medal, Target, Zap, Crown, TrendingUp } from 'lucide-react'
import styles from './Achievements.module.css'

export default function Achievements() {
  const { user } = useAuth()

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const totalCount = achievements.length

  const stats = [
    { icon: Trophy, label: '解锁徽章', value: unlockedCount, total: totalCount, color: 'var(--warning)' },
    { icon: Flame, label: '连续学习', value: `${userStats.streak}天`, color: 'var(--error)' },
    { icon: Star, label: '获得积分', value: userStats.points, color: 'var(--primary)' },
    { icon: Medal, label: '全站排名', value: `#${userStats.rank}`, color: 'var(--info)' }
  ]

  return (
    <div className={styles.page}>
      <NavBar />

      <main className={styles.main}>
        <h1 className={styles.pageTitle}>成就中心</h1>
        <p className={styles.pageSubtitle}>解锁成就，激励学习动力</p>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div className={styles.statIcon} style={{ '--icon-color': stat.color }}>
                <stat.icon size={24} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                {stat.total && (
                  <span className={styles.statTotal}>/ {stat.total}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Progress */}
        <div className={styles.progressSection}>
          <div className={styles.progressInfo}>
            <h2 className={styles.sectionTitle}>我的成就进度</h2>
            <span className={styles.progressText}>
              已解锁 {unlockedCount}/{totalCount}
            </span>
          </div>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>

        {/* Achievements Grid */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>全部成就</h2>
          <div className={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <AchievementBadge key={achievement.id} achievement={achievement} size="lg" />
            ))}
          </div>
        </section>

        {/* Leaderboard Preview */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>学习之星</h2>
          <div className={styles.leaderboardPreview}>
            <div className={styles.topThree}>
              {leaderboard.slice(0, 3).map((user, index) => (
                <div key={index} className={`${styles.topUser} ${styles[`rank${index + 1}`]}`}>
                  <div className={styles.crown}>
                    {index === 0 ? '👑' : index === 1 ? '🥈' : '🥉'}
                  </div>
                  <div className={styles.topAvatar}>{user.avatar}</div>
                  <span className={styles.topName}>{user.name}</span>
                  <span className={styles.topHours}>{user.hours}h</span>
                </div>
              ))}
            </div>
            <div className={styles.leaderboardList}>
              {leaderboard.slice(3).map((user, index) => (
                <div key={index} className={styles.leaderboardItem}>
                  <span className={styles.rank}>#{index + 4}</span>
                  <div className={styles.avatar}>{user.avatar}</div>
                  <div className={styles.userInfo}>
                    <span className={styles.userName}>{user.name}</span>
                    <span className={styles.userSchool}>{user.school}</span>
                  </div>
                  <span className={styles.userHours}>{user.hours}h</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
