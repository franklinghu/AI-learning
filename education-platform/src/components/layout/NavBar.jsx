import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Search,
  Bell,
  Menu,
  X,
  Home,
  BookOpen,
  BarChart2,
  Users,
  Award,
  User,
  LogOut,
  Settings
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import styles from './NavBar.module.css'

const navLinks = [
  { path: '/', label: '首页', icon: Home },
  { path: '/subjects', label: '学科', icon: BookOpen },
  { path: '/progress', label: '进度', icon: BarChart2 },
  { path: '/community', label: '社区', icon: Users },
  { path: '/achievements', label: '成就', icon: Award }
]

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsUserMenuOpen(false)
  }

  const getInitial = (name) => {
    if (!name) return 'U'
    return name.slice(0, 2).split('').map(c => c.charCodeAt(0) % 26 + 65).map(c => String.fromCharCode(c)).join('')
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>智</div>
          <span className={styles.logoText}>智学未来</span>
        </Link>

        <div className={`${styles.navLinks} ${isMenuOpen ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <link.icon size={18} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <div className={styles.actions}>
          <div className={styles.searchWrapper}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="搜索课程、题目..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          {isAuthenticated ? (
            <>
              <button className={styles.iconButton}>
                <Bell size={20} />
                <span className={styles.notificationDot} />
              </button>

              <div className={styles.userMenu}>
                <button
                  className={styles.avatarButton}
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  <div className={styles.avatar}>{getInitial(user?.name)}</div>
                </button>

                {isUserMenuOpen && (
                  <div className={styles.dropdown}>
                    <div className={styles.dropdownHeader}>
                      <div className={styles.dropdownAvatar}>{getInitial(user?.name)}</div>
                      <div>
                        <div className={styles.dropdownName}>{user?.name}</div>
                        <div className={styles.dropdownMeta}>Lv.{user?.level || 1} · {user?.points || 0}积分</div>
                      </div>
                    </div>
                    <div className={styles.dropdownDivider} />
                    <Link to="/profile" className={styles.dropdownItem} onClick={() => setIsUserMenuOpen(false)}>
                      <User size={16} />
                      <span>个人中心</span>
                    </Link>
                    <Link to="/settings" className={styles.dropdownItem} onClick={() => setIsUserMenuOpen(false)}>
                      <Settings size={16} />
                      <span>设置</span>
                    </Link>
                    <div className={styles.dropdownDivider} />
                    <button className={styles.dropdownItem} onClick={handleLogout}>
                      <LogOut size={16} />
                      <span>退出登录</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className={styles.authButtons}>
              <Link to="/login" className={styles.loginButton}>登录</Link>
              <Link to="/register" className={styles.registerButton}>注册</Link>
            </div>
          )}

          <button
            className={styles.menuButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
