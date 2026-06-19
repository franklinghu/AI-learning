# 智学未来 - 广州中小学在线教育平台

## 1. Concept & Vision

打造一个沉浸式的"数字书院"学习体验，融合岭南文化底蕴与现代科技感。平台以温暖的琥珀色调为主，搭配学科专属色彩，营造既学术严谨又亲切友好的学习氛围。界面如同一座虚拟知识殿堂，让学生在探索中感受学习的乐趣。

## 2. Design Language

### Aesthetic Direction
"新中式数字书院" - 结合传统书院韵味与现代数字界面，书法意境与科技感并存。

### Color Palette
- **Primary**: #D4A574 (暖琥珀 - 书卷气息)
- **Secondary**: #2D3748 (墨色 - 沉稳底色)
- **Accent Colors by Subject**:
  - 语文: #C53030 (朱砂红)
  - 英语: #2B6CB0 (学院蓝)
  - 数学: #2F855A (翠竹绿)
  - 物理: #6B46C1 (星空紫)
  - 化学: #DD6B20 (橙焰橙)
  - 政治: #C05621 (庄严棕)
  - 历史: #744210 (青铜金)
- **Background**: #FAFAF8 (宣纸白)
- **Surface**: #FFFFFF
- **Text Primary**: #1A202C
- **Text Secondary**: #718096

### Typography
- **Display/Headings**: "Noto Serif SC" (衬线体，学术感)
- **Body**: "Noto Sans SC" (无衬线，清晰易读)
- **Accent/Numbers**: "JetBrains Mono" (等宽，用于数据展示)

### Spatial System
- Base unit: 8px
- Section padding: 64px vertical, 32px horizontal
- Card padding: 24px
- Border radius: 12px (cards), 8px (buttons), 24px (large containers)

### Motion Philosophy
- Page transitions: fade + slide-up, 400ms ease-out
- Cards: subtle lift on hover (translateY -4px, shadow increase)
- Progress bars: smooth fill animation with spring easing
- Staggered reveals: 100ms delay between items
- Micro-interactions: button press scale(0.98), icon rotations

### Visual Assets
- Icons: Lucide React (consistent stroke width)
- Decorative: subtle grid pattern background, floating geometric accents
- Avatar: gradient backgrounds with initials

## 3. Layout & Structure

### Main Sections
1. **导航栏** - Logo, 主导航, 搜索, 通知, 用户头像
2. **Hero区域** - 个性化欢迎、学习路径进度总览、快速入口
3. **学科天地** - 七大学科卡片，学科专属配色
4. **学习模块** - 四个互动学习模块Tab切换
5. **学习进度** - 个人学习数据可视化
6. **社区动态** - 最新讨论、热门帖子
7. **成就激励** - 解锁徽章、学习之星排行榜

### Responsive Strategy
- Desktop: 3-column grid for subjects, full sidebar
- Tablet: 2-column, collapsible sidebar
- Mobile: Single column, bottom navigation

## 4. Features & Interactions

### 认证系统
- 注册: 手机号/邮箱 + 验证码 + 密码设置
- 登录: 账号密码登录，支持记住登录状态
- 个人信息: 头像、昵称、年级、科目偏好

### 分级课程体系
- 按年级分: 初一至高三 (7-12年级)
- 按难度分: 基础巩固 → 能力提升 → 冲刺突破
- 学科内按单元/章节组织

### 互动学习模块
1. **基础知识** - 知识点微课 + 即时练习 + 错题本
2. **阅读理解** - 文章阅读 + 题目练习 + 答案解析
3. **压轴题** - 难题挑战 + 分步提示 + 名师讲解视频
4. **写作** - 作文题库 + 范文赏析 + AI辅助批改

### 学习进度追踪
- 今日学习时长
- 本周学习目标进度
- 各科目完成度百分比
- 学习热力图 (周/月)
- 错题统计与复习提醒

### 个性化学习路径
- 基于年级和水平推荐课程
- 学习数据分析薄弱点
- 智能推送练习题
- 学习计划制定

### 社区交流
- 话题广场: 按学科/年级分类
- 发帖/回复/点赞
- 学习小组功能
- 名师答疑区

### 成就激励系统
- 徽章系统: 解锁条件多样化
  - 初学者徽章 (首次登录)
  - 好学徽章 (完成首个课程)
  - 连续学习3/7/30天
  - 各学科达人徽章
- 学习积分: 完成任务获得
- 排行榜: 周/月学习时长、积分排名

## 5. Component Inventory

### NavBar
- States: default, scrolled (shadow), mobile-expanded
- Logo with subtle hover glow
- Nav links with underline animation
- User avatar dropdown menu

### SubjectCard
- Gradient background matching subject color
- Icon, title, progress indicator
- Hover: lift + border glow
- Click: navigate to subject detail

### ModuleTab
- Active state: filled background, bold text
- Inactive: subtle text, hover reveals background
- Transition: smooth color/background change

### LearningModuleCard
- Thumbnail preview
- Title, description, duration
- Progress bar if started
- Hover: scale 1.02, shadow increase

### ProgressRing
- Circular SVG progress indicator
- Animated fill on mount
- Center: percentage or icon

### AchievementBadge
- Locked state: grayscale, lock icon overlay
- Unlocked: full color, glow effect
- Hover: tooltip with badge description

### PostCard
- User avatar, username, timestamp
- Post title, preview content
- Like count, comment count
- Hover: subtle background change

### Button
- Primary: filled with primary color
- Secondary: outlined
- Ghost: text only
- States: default, hover, active, disabled, loading

### Input
- Default: subtle border
- Focus: border color change + subtle glow
- Error: red border + error message
- Success: green border + checkmark

### Modal
- Centered overlay with backdrop blur
- Slide-up + fade entrance
- Close button top-right
- Click outside to close

## 6. Technical Approach

### Framework
- React 18 + Vite
- React Router for navigation
- Context API for state management (auth, theme)

### Styling
- CSS Modules or styled-components
- CSS Variables for theming
- Tailwind CSS for utility classes

### Data
- Mock data for demo (JSON)
- LocalStorage for persistence
- Simulated API structure

### Key Dependencies
- react-router-dom
- lucide-react (icons)
- recharts (charts)
- framer-motion (animations)

### File Structure
```
/src
  /components
    /common (Button, Input, Modal, etc.)
    /layout (NavBar, Sidebar, Footer)
    /features (SubjectCard, ModuleCard, etc.)
  /pages
    Home, Login, Register, Subject, Learning, Community, Profile
  /context
    AuthContext, ThemeContext
  /data
    mockData.js
  /styles
    variables.css, global.css
  App.jsx
  main.jsx
```
