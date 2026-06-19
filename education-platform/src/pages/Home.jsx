import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronRight,
  Flame,
  Calendar,
  Target,
  TrendingUp,
  ArrowRight,
  Play
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { NavBar } from '../components/layout'
import {
  SubjectCard,
  ModuleCard,
  CourseCard,
  AchievementBadge,
  PostCard,
  LearningPathCard
} from '../components/features'
import {
  subjects,
  learningModules,
  recentCourses,
  achievements,
  communityPosts,
  weeklyProgress,
  userStats
} from '../data/mockData'
import { Button, Badge, ProgressRing } from '../components/common'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import styles from './Home.module.css'

export default function Home() {
  const { user, isAuthenticated } = useAuth()
  const [activeModule, setActiveModule] = useState('basics')

  return (
    <div className={styles.page}>
      <NavBar />

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.welcome}>
              <Badge variant="primary" icon={Flame}>
                连续学习 {user?.streak || 7} 天
              </Badge>
              <h1 className={styles.heroTitle}>
                {isAuthenticated ? (
                  <>下午好，{user?.name || '同学'} 👋</>
                ) : (
                  <>智慧学习，引领未来</>
                )}
              </h1>
              <p className={styles.heroSubtitle}>
                {isAuthenticated
                  ? '今天的学习目标完成了吗？继续加油！'
                  : '为广州中小学生打造的在线教育平台，涵盖所有主流科目'
                }
              </p>
            </div>

            {isAuthenticated && (
              <div className={styles.quickStats}>
                <div className={styles.statCard}>
                  <Calendar size={20} className={styles.statIcon} />
                  <div>
                    <span className={styles.statValue}>{userStats.weeklyProgress}h</span>
                    <span className={styles.statLabel}>本周学习</span>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <Target size={20} className={styles.statIcon} />
                  <div>
                    <span className={styles.statValue}>{userStats.weeklyGoal - userStats.weeklyProgress}h</span>
                    <span className={styles.statLabel}>距目标</span>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <TrendingUp size={20} className={styles.statIcon} />
                  <div>
                    <span className={styles.statValue}>Top {Math.round((1 - userStats.rank / userStats.totalUsers) * 100)}%</span>
                    <span className={styles.statLabel}>排名</span>
                  </div>
                </div>
              </div>
            )}

            {!isAuthenticated && (
              <div className={styles.heroActions}>
                <Link to="/register">
                  <Button size="lg" icon={ArrowRight} iconPosition="right">
                    立即开始
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="lg">
                    已有账号
                  </Button>
                </Link>
              </div>
            )}
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <span className={styles.heroCardTitle}>学习进度</span>
                <span className={styles.heroCardPercent}>68%</span>
              </div>
              <div className={styles.heroCardProgress}>
                <div className={styles.heroCardProgressFill} style={{ width: '68%' }} />
              </div>
              <div className={styles.heroCardMeta}>
                <span>本周目标 15h</span>
                <span>已完成 11.3h</span>
              </div>
            </div>
            <div className={styles.floatingCard} style={{ '--delay': '0s' }}>
              <Play size={16} />
              继续学习
            </div>
            <div className={styles.floatingCard} style={{ '--delay': '0.5s' }}>
              <TrendingUp size={16} />
              +120积分
            </div>
          </div>
        </section>

        {/* Subjects Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>学科天地</h2>
              <p className={styles.sectionSubtitle}>选择您的学科，开启学习之旅</p>
            </div>
            <Link to="/subjects" className={styles.viewAll}>
              查看全部 <ChevronRight size={16} />
            </Link>
          </div>
          <div className={styles.subjectsGrid}>
            {subjects.map((subject, index) => (
              <div key={subject.id} className={`${styles.subjectItem} stagger-${index + 1}`}>
                <SubjectCard subject={subject} />
              </div>
            ))}
          </div>
        </section>

        {/* Learning Modules */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>互动学习模块</h2>
              <p className={styles.sectionSubtitle}>多样化的学习方式，全面提升能力</p>
            </div>
          </div>

          <div className={styles.moduleTabs}>
            {learningModules.map((module) => (
              <button
                key={module.id}
                className={`${styles.moduleTab} ${activeModule === module.id ? styles.active : ''}`}
                onClick={() => setActiveModule(module.id)}
                style={{ '--tab-color': module.color }}
              >
                <module.icon size={18} />
                {module.name}
              </button>
            ))}
          </div>

          <div className={styles.modulesGrid}>
            {learningModules.map((module) => (
              <div
                key={module.id}
                className={activeModule === module.id ? styles.activeModule : ''}
              >
                <ModuleCard module={module} />
              </div>
            ))}
          </div>
        </section>

        {/* Learning Path & Progress */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>学习概览</h2>
              <p className={styles.sectionSubtitle}>追踪您的学习进度与表现</p>
            </div>
          </div>

          <div className={styles.overviewGrid}>
            <LearningPathCard />

            <div className={styles.progressChart}>
              <h3 className={styles.chartTitle}>本周学习时长</h3>
              <div className={styles.chart}>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={weeklyProgress}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: 'var(--text-muted)' }}
                    />
                    <YAxis hide />
                    <Tooltip
                      cursor={{ fill: 'var(--bg-hover)' }}
                      contentStyle={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-light)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                      formatter={(value) => [`${value}小时`, '学习时长']}
                    />
                    <Bar
                      dataKey="hours"
                      fill="var(--primary)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Courses */}
        {isAuthenticated && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.sectionTitle}>最近学习</h2>
                <p className={styles.sectionSubtitle}>继续您未完成的课程</p>
              </div>
              <Link to="/my-courses" className={styles.viewAll}>
                查看全部 <ChevronRight size={16} />
              </Link>
            </div>
            <div className={styles.coursesGrid}>
              {recentCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>成就徽章</h2>
              <p className={styles.sectionSubtitle}>解锁更多成就，激励学习动力</p>
            </div>
            <Link to="/achievements" className={styles.viewAll}>
              查看全部 <ChevronRight size={16} />
            </Link>
          </div>
          <div className={styles.achievementsGrid}>
            {achievements.slice(0, 4).map((achievement) => (
              <AchievementBadge key={achievement.id} achievement={achievement} />
            ))}
          </div>
        </section>

        {/* Community */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>社区动态</h2>
              <p className={styles.sectionSubtitle}>与同学们一起交流学习</p>
            </div>
            <Link to="/community" className={styles.viewAll}>
              查看全部 <ChevronRight size={16} />
            </Link>
          </div>
          <div className={styles.postsGrid}>
            {communityPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <div className={styles.footerLogoIcon}>智</div>
              <span>智学未来</span>
            </div>
            <p className={styles.footerTagline}>
              智慧学习，引领未来。为广州中小学生打造优质在线教育平台。
            </p>
          </div>
          <div className={styles.footerLinks}>
            <div className={styles.footerColumn}>
              <h4>学科</h4>
              <Link to="/subjects/chinese">语文</Link>
              <Link to="/subjects/math">数学</Link>
              <Link to="/subjects/english">英语</Link>
              <Link to="/subjects/physics">物理</Link>
            </div>
            <div className={styles.footerColumn}>
              <h4>学习</h4>
              <Link to="/modules/basics">基础知识</Link>
              <Link to="/modules/reading">阅读理解</Link>
              <Link to="/modules/challenge">压轴题</Link>
              <Link to="/modules/writing">写作训练</Link>
            </div>
            <div className={styles.footerColumn}>
              <h4>关于</h4>
              <Link to="/about">关于我们</Link>
              <Link to="/contact">联系我们</Link>
              <Link to="/terms">用户协议</Link>
              <Link to="/privacy">隐私政策</Link>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2024 智学未来. 保留所有权利.</p>
        </div>
      </footer>
    </div>
  )
}
