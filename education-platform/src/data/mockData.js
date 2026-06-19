export const subjects = [
  {
    id: 'chinese',
    name: '语文',
    icon: 'BookOpen',
    color: 'var(--chinese)',
    description: '阅读理解 · 古诗词 · 作文写作',
    progress: 68,
    totalHours: 120,
    completedHours: 81.6,
    grades: ['初一', '初二', '初三', '高一', '高二', '高三']
  },
  {
    id: 'english',
    name: '英语',
    icon: 'Globe',
    color: 'var(--english)',
    description: '词汇语法 · 阅读理解 · 写作训练',
    progress: 45,
    totalHours: 150,
    completedHours: 67.5,
    grades: ['初一', '初二', '初三', '高一', '高二', '高三']
  },
  {
    id: 'math',
    name: '数学',
    icon: 'Calculator',
    color: 'var(--math)',
    description: '代数几何 · 函数方程 · 压轴题突破',
    progress: 82,
    totalHours: 180,
    completedHours: 147.6,
    grades: ['初一', '初二', '初三', '高一', '高二', '高三']
  },
  {
    id: 'physics',
    name: '物理',
    icon: 'Atom',
    color: 'var(--physics)',
    description: '力学电磁 · 实验探究 · 难题解析',
    progress: 55,
    totalHours: 140,
    completedHours: 77,
    grades: ['初二', '初三', '高一', '高二', '高三']
  },
  {
    id: 'chemistry',
    name: '化学',
    icon: 'FlaskConical',
    color: 'var(--chemistry)',
    description: '元素化合物 · 反应原理 · 实验操作',
    progress: 38,
    totalHours: 120,
    completedHours: 45.6,
    grades: ['初三', '高一', '高二', '高三']
  },
  {
    id: 'politics',
    name: '政治',
    icon: 'Scale',
    color: 'var(--politics)',
    description: '时事政治 · 经济生活 · 哲学思辨',
    progress: 72,
    totalHours: 80,
    completedHours: 57.6,
    grades: ['高一', '高二', '高三']
  },
  {
    id: 'history',
    name: '历史',
    icon: 'Landmark',
    color: 'var(--history)',
    description: '中国古代史 · 世界历史 · 历史分析',
    progress: 61,
    totalHours: 100,
    completedHours: 61,
    grades: ['初一', '初二', '初三', '高一', '高二', '高三']
  }
]

export const learningModules = [
  {
    id: 'basics',
    name: '基础知识',
    icon: 'Lightbulb',
    description: '核心知识点精讲，即时练习巩固',
    color: '#38A169',
    totalCourses: 248,
    completedCourses: 156
  },
  {
    id: 'reading',
    name: '阅读理解',
    icon: 'FileText',
    description: '各类文体阅读技巧，题目精讲分析',
    color: '#3182CE',
    totalCourses: 186,
    completedCourses: 89
  },
  {
    id: 'challenge',
    name: '压轴题',
    icon: 'Target',
    description: '难题挑战突破，分步提示讲解',
    color: '#805AD5',
    totalCourses: 124,
    completedCourses: 34
  },
  {
    id: 'writing',
    name: '写作训练',
    icon: 'PenTool',
    description: '作文题库练习，范文赏析批改',
    color: '#DD6B20',
    totalCourses: 98,
    completedCourses: 52
  }
]

export const recentCourses = [
  {
    id: 1,
    title: '二次函数图像与性质',
    subject: 'math',
    grade: '初三',
    progress: 75,
    duration: '45分钟',
    lessons: 8,
    completedLessons: 6
  },
  {
    id: 2,
    title: '文言文阅读：出师表',
    subject: 'chinese',
    grade: '高一',
    progress: 100,
    duration: '60分钟',
    lessons: 6,
    completedLessons: 6
  },
  {
    id: 3,
    title: '完形填空技巧突破',
    subject: 'english',
    grade: '高二',
    progress: 30,
    duration: '40分钟',
    lessons: 5,
    completedLessons: 2
  },
  {
    id: 4,
    title: '电磁感应综合应用',
    subject: 'physics',
    grade: '高二',
    progress: 50,
    duration: '55分钟',
    lessons: 7,
    completedLessons: 4
  }
]

export const weeklyProgress = [
  { day: '周一', hours: 2.5, date: '06-13' },
  { day: '周二', hours: 1.8, date: '06-14' },
  { day: '周三', hours: 3.2, date: '06-15' },
  { day: '周四', hours: 2.0, date: '06-16' },
  { day: '周五', hours: 1.5, date: '06-17' },
  { day: '周六', hours: 4.5, date: '06-18' },
  { day: '周日', hours: 3.8, date: '06-19' }
]

export const achievements = [
  { id: 1, name: '初次启航', description: '完成首次课程学习', icon: 'Rocket', unlocked: true, unlockedAt: '2024-06-01' },
  { id: 2, name: '学习达人', description: '连续学习7天', icon: 'Flame', unlocked: true, unlockedAt: '2024-06-08' },
  { id: 3, name: '数学高手', description: '数学课程完成100节', icon: 'Calculator', unlocked: true, unlockedAt: '2024-06-15' },
  { id: 4, name: '阅读之星', description: '完成50篇阅读理解', icon: 'Star', unlocked: false },
  { id: 5, name: '坚持不懈', description: '连续学习30天', icon: 'Trophy', unlocked: false },
  { id: 6, name: '全科达人', description: '完成所有科目基础课程', icon: 'Award', unlocked: false },
  { id: 7, name: '写作新星', description: '提交10篇作文', icon: 'Pen', unlocked: true, unlockedAt: '2024-06-10' },
  { id: 8, name: '错题克星', description: '错题本收录100题', icon: 'BookMarked', unlocked: false }
]

export const leaderboard = [
  { rank: 1, name: '李明轩', avatar: 'LMX', hours: 286, points: 15420, school: '华南师范大学附中' },
  { rank: 2, name: '王思琪', avatar: 'WSQ', hours: 265, points: 14280, school: '广州市执信中学' },
  { rank: 3, name: '张子涵', avatar: 'ZZH', hours: 248, points: 13850, school: '广东广雅中学' },
  { rank: 4, name: '陈雨萱', avatar: 'CYX', hours: 232, points: 12560, school: '广州市第二中学' },
  { rank: 5, name: '刘浩然', avatar: 'LHR', hours: 218, points: 11980, school: '广州市第六中学' }
]

export const communityPosts = [
  {
    id: 1,
    user: { name: '数学爱好者', avatar: 'SX', level: 12 },
    subject: 'math',
    title: '二次函数压轴题解题技巧分享',
    preview: '今天给大家分享一道经典的二次函数综合题...',
    likes: 328,
    comments: 56,
    time: '2小时前',
    tags: ['解题技巧', '压轴题', '函数']
  },
  {
    id: 2,
    user: { name: '英语达人Lisa', avatar: 'YL', level: 15 },
    subject: 'english',
    title: '高考英语阅读理解高频词汇总结',
    preview: '根据近五年高考真题，我整理了阅读理解中出现频率最高的词汇...',
    likes: 512,
    comments: 89,
    time: '5小时前',
    tags: ['词汇', '高考', '阅读']
  },
  {
    id: 3,
    user: { name: '物理小王子', avatar: 'WL', level: 10 },
    subject: 'physics',
    title: '电磁感应实验视频教程',
    preview: '实验室拍了一期电磁感应的实验视频，过程很详细...',
    likes: 245,
    comments: 34,
    time: '昨天',
    tags: ['实验', '电磁感应', '视频']
  },
  {
    id: 4,
    user: { name: '古文爱好者', avatar: 'GW', level: 18 },
    subject: 'chinese',
    title: '《滕王阁序》全文解析与背诵方法',
    preview: '这篇文章是高中语文必背篇目，我来分享下我的背诵技巧...',
    likes: 678,
    comments: 102,
    time: '2天前',
    tags: ['古文', '背诵', '滕王阁序']
  }
]

export const learningPath = {
  currentLevel: '能力提升',
  nextLevel: '冲刺突破',
  progress: 68,
  recommended: [
    {
      id: 1,
      title: '函数与方程综合',
      reason: '基于您最近的练习表现推荐',
      difficulty: '中等',
      duration: '2小时'
    },
    {
      id: 2,
      title: '几何证明专项训练',
      reason: '薄弱知识点强化',
      difficulty: '较难',
      duration: '1.5小时'
    },
    {
      id: 3,
      title: '压轴题解题策略',
      reason: '提升解题能力',
      difficulty: '困难',
      duration: '3小时'
    }
  ]
}

export const userStats = {
  totalLearningHours: 127.5,
  weeklyGoal: 15,
  weeklyProgress: 11.3,
  coursesCompleted: 89,
  totalCourses: 156,
  streak: 7,
  rank: 1568,
  totalUsers: 52340,
  points: 7840,
  level: 12
}
