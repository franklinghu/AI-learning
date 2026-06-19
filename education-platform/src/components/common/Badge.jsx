import styles from './Badge.module.css'

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  color,
  icon: Icon,
  className = ''
}) {
  const classNames = [
    styles.badge,
    styles[variant],
    styles[size],
    className
  ].filter(Boolean).join(' ')

  const style = color ? { '--badge-color': color, backgroundColor: `${color}15`, color } : {}

  return (
    <span className={classNames} style={style}>
      {Icon && <Icon size={size === 'sm' ? 10 : 12} />}
      {children}
    </span>
  )
}
