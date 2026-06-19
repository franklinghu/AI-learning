import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button, Input } from '../components/common'
import styles from './Auth.module.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const result = login(email, password)
      if (result.success) {
        navigate('/')
      }
    } catch (err) {
      setError('邮箱或密码错误')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.formSection}>
        <div className={styles.formWrapper}>
          <Link to="/" className={styles.logo}>
            <div className={styles.logoIcon}>智</div>
            <span className={styles.logoText}>智学未来</span>
          </Link>

          <h1 className={styles.title}>欢迎回来</h1>
          <p className={styles.subtitle}>登录您的账号，继续学习之旅</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.error}>{error}</div>}

            <Input
              label="邮箱"
              type="email"
              placeholder="请输入邮箱"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              fullWidth
              required
            />

            <div className={styles.passwordWrapper}>
              <Input
                label="密码"
                type={showPassword ? 'text' : 'password'}
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                fullWidth
                required
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className={styles.options}>
              <label className={styles.remember}>
                <input type="checkbox" />
                <span>记住登录状态</span>
              </label>
              <Link to="/forgot-password" className={styles.forgotLink}>
                忘记密码？
              </Link>
            </div>

            <Button type="submit" fullWidth isLoading={isLoading}>
              登录
            </Button>
          </form>

          <div className={styles.divider}>
            <span>或</span>
          </div>

          <div className={styles.socialLogin}>
            <button className={styles.socialButton}>
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path fill="#EA4335" d="M5.26620003,9.76452941 C6.19878754,6.93863203 8.85444915,4.90909091 12,4.90909091 C13.6909091,4.90909091 15.2181818,5.50909091 16.4181818,6.49090909 L19.9090909,3 C17.7818182,1.14545455 15.0545455,0 12,0 C7.27006974,0 3.1977497,2.69829785 1.23999023,6.65002441 L5.26620003,9.76452941 Z"/>
                <path fill="#34A853" d="M16.0407269,18.0125889 C14.9509167,18.7163016 13.5660892,19.0909091 12,19.0909091 C8.86648613,19.0909091 6.21911939,17.076871 5.27698177,14.2678769 L1.23746264,17.3349879 C3.19279051,21.2936293 7.26500293,24 12,24 C14.9328362,24 17.7353462,22.9573905 19.834192,20.9995801 L16.0407269,18.0125889 Z"/>
                <path fill="#4A90E2" d="M19.834192,20.9995801 C22.0291676,18.9520994 23.4545455,15.903663 23.4545455,12 C23.4545455,11.2909091 23.3454545,10.5272727 23.1818182,9.81818182 L12,9.81818182 L12,14.4545455 L18.4363636,14.4545455 C18.1187732,16.013626 17.2662994,17.2212117 16.0407269,18.0125889 L19.834192,20.9995801 Z"/>
                <path fill="#FBBC05" d="M5.27698177,14.2678769 C5.03832634,13.556323 4.90909091,12.7937589 4.90909091,12 C4.90909091,11.2182781 5.03443647,10.4668121 5.26620003,9.76452941 L1.23999023,6.65002441 C0.43658717,8.26043162 0,10.0753848 0,12 C0,13.9195484 0.444780743,15.7 1.23746264,17.3349879 L5.27698177,14.2678769 Z"/>
              </svg>
              使用 Google 登录
            </button>
          </div>

          <p className={styles.switchAuth}>
            还没有账号？
            <Link to="/register" className={styles.link}>立即注册</Link>
          </p>
        </div>
      </div>

      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>开启您的智慧学习之旅</h2>
          <p className={styles.heroText}>
            智学未来汇聚优质教育资源，为广州中小学生提供个性化学习体验
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureNumber}>500+</span>
              <span className={styles.featureLabel}>精品课程</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureNumber}>50,000+</span>
              <span className={styles.featureLabel}>学生用户</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureNumber}>95%</span>
              <span className={styles.featureLabel}>满意度</span>
            </div>
          </div>
        </div>
        <div className={styles.heroDecoration}>
          <div className={styles.circle} />
          <div className={styles.circle} />
          <div className={styles.circle} />
        </div>
      </div>
    </div>
  )
}
