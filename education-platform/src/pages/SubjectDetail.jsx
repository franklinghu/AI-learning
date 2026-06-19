import { useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NavBar } from '../components/layout'
import { SubjectCard, ModuleCard } from '../components/features'
import { subjects, learningModules } from '../data/mockData'
import { Badge, Button } from '../components/common'
import * as LucideIcons from 'lucide-react'
import styles from './Subjects.module.css'

export default function SubjectDetail() {
  const { subjectId } = useParams()
  const subject = subjects.find(s => s.id === subjectId)
  const IconComponent = LucideIcons[subject?.icon] || LucideIcons.BookOpen

  if (!subject) {
    return (
      <div className={styles.page}>
        <NavBar />
        <div className={styles.notFound}>
          <h2>学科未找到</h2>
          <Link to="/subjects">
            <Button>返回学科列表</Button>
          </Link>
        </div>
      </div>
    )
  }

  const courses = [
    { id: 1, title: '函数的基本概念', grade: '高一', lessons: 12, completed: 8, difficulty: '基础' },
    { id: 2, title: '二次函数的图像与性质', grade: '高一', lessons: 15, completed: 15, difficulty: '基础' },
    { id: 3, title: '函数与方程的关系', grade: '高一', lessons: 10, completed: 3, difficulty: '提升' },
    { id: 4, title: '函数综合应用', grade: '高一', lessons: 18, completed: 0, difficulty: '拓展' },
    { id: 5, title: '指数函数与对数函数', grade: '高二', lessons: 14, completed: 0, difficulty: '基础' },
    { id: 6, title: '三角函数', grade: '高二', lessons: 20, completed: 0, difficulty: '提升' }
  ]

  return (
    <div className={styles.page}>
      <NavBar />

      <main className={styles.main}>
        <Link to="/subjects" className={styles.backLink}>
          <ChevronLeft size={20} />
          返回学科列表
        </Link>

        {/* Subject Header */}
        <div className={styles.header} style={{ '--subject-color': subject.color }}>
          <div className={styles.headerContent}>
            <div className={styles.iconWrapper}>
              <IconComponent size={40} />
            </div>
            <div className={styles.headerInfo}>
              <h1 className={styles.title}>{subject.name}</h1>
              <p className={styles.description}>{subject.description}</p>
              <div className={styles.stats}>
                <span>总时长: {subject.totalHours}小时</span>
                <span>已完成: {subject.completedHours}小时</span>
                <Badge variant="primary">{subject.progress}% 完成</Badge>
              </div>
            </div>
          </div>
          <div className={styles.headerProgress}>
            <div className={styles.progressRing}>
              <svg viewBox="0 0 100 100">
                <circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                />
                <circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke="white"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${subject.progress * 2.83} 283`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <span className={styles.progressText}>{subject.progress}%</span>
            </div>
          </div>
        </div>

        {/* Grades */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>选择年级</h2>
          <div className={styles.grades}>
            {subject.grades.map((grade) => (
              <button key={grade} className={styles.gradeButton}>
                {grade}
              </button>
            ))}
          </div>
        </section>

        {/* Learning Modules */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>学习模块</h2>
          <div className={styles.modulesGrid}>
            {learningModules.slice(0, 4).map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        </section>

        {/* Course List */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>课程列表</h2>
          <div className={styles.courseList}>
            {courses.map((course) => (
              <div key={course.id} className={styles.courseItem}>
                <div className={styles.courseInfo}>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <div className={styles.courseMeta}>
                    <span className={styles.courseGrade}>{course.grade}</span>
                    <span>{course.lessons} 课时</span>
                    <Badge
                      variant={
                        course.difficulty === '基础' ? 'success' :
                        course.difficulty === '提升' ? 'warning' : 'error'
                      }
                      size="sm"
                    >
                      {course.difficulty}
                    </Badge>
                  </div>
                </div>
                <div className={styles.courseProgress}>
                  <div className={styles.courseProgressBar}>
                    <div
                      className={styles.courseProgressFill}
                      style={{ width: `${(course.completed / course.lessons) * 100}%` }}
                    />
                  </div>
                  <span className={styles.courseProgressText}>
                    {course.completed}/{course.lessons}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant={course.completed === 0 ? 'primary' : 'secondary'}
                >
                  {course.completed === 0 ? '开始学习' : course.completed === course.lessons ? '复习' : '继续'}
                </Button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
