import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import styles from './index.module.scss'
import clsx from 'clsx'
import type { ButtonHTMLAttributes } from 'react'

export const ThemeToggler = ({ ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => {
  const { theme, setTheme } = useTheme()
  const { className, ...otherProps } = { ...props }

  return (
    <button
      className={clsx(styles.themeBtn, props.className)}
      title={theme === 'dark' ? 'Поменять на светлую тему' : 'Поменять на тёмную тему'}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      {...otherProps}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  )
}
