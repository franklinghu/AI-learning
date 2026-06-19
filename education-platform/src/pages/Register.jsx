import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Phone, Eye, EyeOff, GraduationCap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button, Input } from '../components/common'
import styles from './Auth.module.css'

const grades = ['初一', '初二', '初三', '高一', '高二', '高三']

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    grade: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('两次密码输入不一致')
      return
    }

    if (formData.password.length < 6) {
      setError('密码至少6位')
      return
    }

    setIsLoading(true)

    try {
      const result = register(formData)
      if (result.success) {
        navigate('/')
      }
    } catch (err) {
      setError('注册失败，请重试')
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

          <h1 className={styles.title}>创建账号</h1>
          <p className={styles.subtitle}>加入我们，开始您的学习之旅</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.error}>{error}</div>}

            <Input
              label="姓名"
              type="text"
              placeholder="请输入真实姓名"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              icon={User}
              fullWidth
              required
            />

            <Input
              label="邮箱"
              type="email"
              placeholder="请输入邮箱"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              icon={Mail}
              fullWidth
              required
            />

            <Input
              label="手机号"
              type="tel"
              placeholder="请输入手机号"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              icon={Phone}
              fullWidth
              required
            />

            <div className={styles.gradeSelect}>
              <label className={styles.selectLabel}>
                <GraduationCap size={16} />
                年级
              </label>
              <div className={styles.gradeOptions}>
                {grades.map(grade => (
                  <button
                    key={grade}
                    type="button"
                    className={`${styles.gradeOption} ${formData.grade === grade ? styles.selected : ''}`}
                    onClick={() => handleChange('grade', grade)}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.passwordWrapper}>
              <Input
                label="密码"
                type={showPassword ? 'text' : 'password'}
                placeholder="至少6位字符"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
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

            <Input
              label="确认密码"
              type={showPassword ? 'text' : 'password'}
              placeholder="再次输入密码"
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              icon={Lock}
              fullWidth
              required
            />

            <div className={styles.terms}>
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                我已阅读并同意
                <Link to="/terms" className={styles.link}>《用户协议》</Link>
                和
                <Link to="/privacy" className={styles.link}>《隐私政策》</Link>
              </label>
            </div>

            <Button type="submit" fullWidth isLoading={isLoading}>
              注册
            </Button>
          </form>

          <p className={styles.switchAuth}>
            已有账号？
            <Link to="/login" className={styles.link}>立即登录</Link>
          </p>
        </div>
      </div>

      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>加入智学未来</h2>
          <p className={styles.heroText}>
            与广州万千学子一起，享受智能化、个性化的学习体验
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureNumber}>7</span>
              <span className={styles.featureLabel}>主流科目</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureNumber}>AI</span>
              <span className={styles.featureLabel}>智能推荐</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureNumber}>24/7</span>
              <span className={styles.featureLabel}>随时学习</span>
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
