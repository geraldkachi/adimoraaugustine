import { useEffect, useState } from 'react'

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-[1240px] px-[max(5vw,18px)] ${className}`}>{children}</div>
)

export const Label = ({ children, className = '' }) => (
  <p className={`mb-3.5 text-sm font-semibold text-accent dark:text-accent-dark ${className}`}>{children}</p>
)

export const H2 = ({ children, className = '' }) => (
  <h2 className={`text-balance text-[clamp(32px,4.4vw,52px)] font-extrabold leading-[1.05] tracking-tight ${className}`}>
    {children}
  </h2>
)

const btnBase =
  'inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] px-[22px] font-bold no-underline transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent'

export const Button = ({ variant = 'solid', className = '', as: Tag = 'a', ...props }) => {
  const look =
    variant === 'solid'
      ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink'
      : 'border-ink text-ink dark:border-white dark:text-white'
  return <Tag className={`${btnBase} ${look} ${className}`} {...props} />
}

export const External = (props) => <a target="_blank" rel="noopener noreferrer" {...props} />

// Live local time, e.g. "09:50"
export function useClock(timeZone) {
  const fmt = () =>
    new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone })
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000)
    return () => clearInterval(id)
  }, [])
  return time
}
