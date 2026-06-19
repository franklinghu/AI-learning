import { useParams } from 'react-router-dom'
import { NavBar } from '../components/layout'
import { ProgressRing } from '../components/common'
import { AchievementBadge, PostCard, CourseCard } from '../components/features'
import { subjects, achievements, communityPosts, recentCourses, userStats, weeklyProgress, leaderboard } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { Flame, Clock, Target, Award, TrendingUp, MessageCircle, ThumbsUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import styles from './Progress.module.css'

export default function Progress() {
  const { user } = useAuth()

  return (
    <div className={styles.page}>
      <NavBar />

      <main className={styles.main}>
        <h1 className={styles.pageTitle}>学习中心</h1>
        <p className={styles.pageSubtitle}>全面了解您的学习进度与表现</p>

        {/* Stats Overview */}
        <section className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ '--icon-color': 'var(--primary)' }}>
              <Clock size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{userStats.totalLearningHours}h</span>
              <span className={styles.statLabel}>总学习时长</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ '--icon-color': 'var(--success)' }}>
              <Target size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{userStats.coursesCompleted}</span>
              <span className={styles.statLabel}>完成课程</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ '--icon-color': 'var(--warning)' }}>
              <Flame size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{userStats.streak}天</span>
              <span className={styles.statLabel}>连续学习</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ '--icon-color': 'var(--info)' }}>
              <Award size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{userStats.points}</span>
              <span className={styles.statLabel}>学习积分</span>
            </div>
          </div>
        </section>

        {/* Weekly Progress */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>本周学习趋势</h2>
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div className={styles.weeklyGoal}>
                <span className={styles.goalLabel}>本周目标</span>
                <span className={styles.goalValue}>{userStats.weeklyGoal}h</span>
              </div>
              <div className={styles.weeklyCurrent}>
                <span className={styles.currentLabel}>已完成</span>
                <span className={styles.currentValue}>{userStats.weeklyProgress}h</span>
              </div>
            </div>
            <div className={styles.chart}>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={weeklyProgress}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: 'var(--text-muted)' }}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                    formatter={(value) => [`${value}小时`, '学习时长']}
                  />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    fill="url(#colorHours)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Subject Progress */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>学科进度</h2>
          <div className={styles.subjectProgressGrid}>
            {subjects.map((subject) => (
              <div key={subject.id} className={styles.subjectProgressCard}>
                <div className={styles.subjectHeader} style={{ '--subject-color': subject.color }}>
                  <span className={styles.subjectName}>{subject.name}</span>
                  <span className={styles.subjectHours}>{subject.completedHours}/{subject.totalHours}h</span>
                </div>
                <div className={styles.subjectProgressBar}>
                  <div
                    className={styles.subjectProgressFill}
                    style={{
                      width: `${subject.progress}%`,
                      '--fill-color': subject.color
                    }}
                  />
                </div>
                <span className={styles.subjectPercent}>{subject.progress}%</span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>最近活动</h2>
          <div className={styles.activityList}>
            {[
              { type: 'course', icon: Target, text: '完成课程「二次函数图像与性质」', time: '2小时前', color: 'var(--success)' },
              { type: 'practice', icon: ThumbsUp, text: '完成阅读理解练习，获得98分', time: '5小时前', color: 'var(--info)' },
              { type: 'community', icon: MessageCircle, text: '在社区回复了关于函数的问题', time: '昨天', color: 'var(--primary)' },
              { type: 'achievement', icon: Award, text: '解锁新成就「数学高手」', time: '3天前', color: 'var(--warning)' }
            ].map((activity, index) => (
              <div key={index} className={styles.activityItem}>
                <div className={styles.activityIcon} style={{ '--icon-color': activity.color }}>
                  <activity.icon size={16} />
                </div>
                <span className={styles.activityText}>{activity.text}</span>
                <span className={styles.activityTime}>{activity.time}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Rankings */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>排行榜</h2>
          <div className={styles.leaderboard}>
            {leaderboard.map((user, index) => (
              <div key={index} className={`${styles.leaderboardItem} ${user.name === '张小明' ? styles.highlight : ''}`}>
                <span className={styles.rank}>
                  {index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${index + 1}`}
                </span>
                <div className={styles.avatar}>{user.avatar}</div>
                <div className={styles.userInfo}>
                  <span className={styles.userName}>{user.name}</span>
                  <span className={styles.userSchool}>{user.school}</span>
                </div>
                <div className={styles.userStats}>
                  <span className={styles.userHours}>{user.hours}h</span>
                  <span className={styles.userPoints}>{user.points}分</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
