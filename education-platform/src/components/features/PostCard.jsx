import { Heart, MessageCircle } from 'lucide-react'
import { subjects } from '../../data/mockData'
import styles from './PostCard.module.css'

export default function PostCard({ post }) {
  const subject = subjects.find(s => s.id === post.subject)

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>{post.user.avatar}</div>
        <div className={styles.meta}>
          <span className={styles.username}>{post.user.name}</span>
          <span className={styles.level}>Lv.{post.user.level}</span>
        </div>
        {subject && (
          <span
            className={styles.subjectBadge}
            style={{ '--subject-color': subject.color }}
          >
            {subject.name}
          </span>
        )}
      </div>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.preview}>{post.preview}</p>
      <div className={styles.tags}>
        {post.tags.map((tag, index) => (
          <span key={index} className={styles.tag}>#{tag}</span>
        ))}
      </div>
      <div className={styles.footer}>
        <div className={styles.stats}>
          <span className={styles.stat}>
            <Heart size={14} />
            {post.likes}
          </span>
          <span className={styles.stat}>
            <MessageCircle size={14} />
            {post.comments}
          </span>
        </div>
        <span className={styles.time}>{post.time}</span>
      </div>
    </div>
  )
}
