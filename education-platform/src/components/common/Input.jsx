import { forwardRef } from 'react'
import styles from './Input.module.css'

const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  type = 'text',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}, ref) => {
  const wrapperClass = [
    styles.wrapper,
    fullWidth && styles.fullWidth,
    className
  ].filter(Boolean).join(' ')

  const inputClass = [
    styles.input,
    Icon && styles.hasIcon,
    error && styles.error,
    styles[size]
  ].filter(Boolean).join(' ')

  return (
    <div className={wrapperClass}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        {Icon && (
          <span className={styles.icon}>
            <Icon size={18} />
          </span>
        )}
        <input
          ref={ref}
          type={type}
          className={inputClass}
          {...props}
        />
      </div>
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  )
})

Input.displayName = 'Input'

export default Input
