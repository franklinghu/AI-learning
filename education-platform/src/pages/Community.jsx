import { useState } from 'react'
import { NavBar } from '../components/layout'
import { PostCard } from '../components/features'
import { Button, Input, Badge } from '../components/common'
import { subjects, communityPosts } from '../data/mockData'
import { Search, Plus, TrendingUp, Clock, MessageCircle } from 'lucide-react'
import styles from './Community.module.css'

export default function Community() {
  const [activeTab, setActiveTab] = useState('hot')
  const [selectedSubject, setSelectedSubject] = useState('all')

  const tabs = [
    { id: 'hot', label: '热门', icon: TrendingUp },
    { id: 'latest', label: '最新', icon: Clock },
    { id: '互动', label: '互动问答', icon: MessageCircle }
  ]

  const filteredPosts = communityPosts.filter(post =>
    selectedSubject === 'all' || post.subject === selectedSubject
  )

  return (
    <div className={styles.page}>
      <NavBar />

      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>学习社区</h1>
            <p className={styles.pageSubtitle}>与同学们一起交流学习，分享经验</p>
          </div>
          <Button icon={Plus}>发布帖子</Button>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.content}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.searchBox}>
              <Input
                placeholder="搜索帖子..."
                icon={Search}
                fullWidth
              />
            </div>

            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>学科分类</h3>
              <div className={styles.filterList}>
                <button
                  className={`${styles.filterButton} ${selectedSubject === 'all' ? styles.active : ''}`}
                  onClick={() => setSelectedSubject('all')}
                >
                  全部学科
                </button>
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    className={`${styles.filterButton} ${selectedSubject === subject.id ? styles.active : ''}`}
                    onClick={() => setSelectedSubject(subject.id)}
                    style={{ '--filter-color': subject.color }}
                  >
                    <span className={styles.filterDot} style={{ background: subject.color }} />
                    {subject.name}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.hotTopics}>
              <h3 className={styles.filterTitle}>热门话题</h3>
              {['#高考复习', '#数学压轴题', '#英语语法', '#学习方法'].map((topic) => (
                <button key={topic} className={styles.topicButton}>
                  {topic}
                </button>
              ))}
            </div>
          </aside>

          {/* Posts */}
          <div className={styles.posts}>
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
