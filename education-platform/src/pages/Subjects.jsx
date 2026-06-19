import { NavBar } from '../components/layout'
import { SubjectCard } from '../components/features'
import { subjects } from '../data/mockData'
import styles from './Subjects.module.css'

export default function Subjects() {
  return (
    <div className={styles.page}>
      <NavBar />

      <main className={styles.main}>
        <h1 className={styles.pageTitle}>学科天地</h1>
        <p className={styles.pageSubtitle}>选择您的学科，开启学习之旅</p>

        <div className={styles.subjectsGrid}>
          {subjects.map((subject, index) => (
            <div key={subject.id} className={`${styles.subjectItem} stagger-${index + 1}`}>
              <SubjectCard subject={subject} />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
