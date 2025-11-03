import React, { useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'

import { StorageKey, ThemeContext, type Themes, getTheme, supportedThemes } from './theme.helper'
import { ThemeToggler } from '@/components/ui/buttons/theme-toggle'
import styles from './index.module.scss'
import clsx from 'clsx'

export const ThemeLayout = (props: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Themes>(getTheme)

  useEffect(() => {
    localStorage.setItem(StorageKey, theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        supportedThemes
      }}
    >
      {props.children}
      <Toaster
        toastOptions={{
          style: {
            backgroundColor: theme === 'dark' ? '#303030' : '#ffffff',
            color: theme === 'dark' ? '#d7d7d7' : '000'
          }
        }}
      />
      <div
        className={clsx(styles.background, {
          [styles.background_dark]: theme === 'dark',
          [styles.background_light]: theme === 'light'
        })}
      ></div>
    </ThemeContext.Provider>
  )
}

ThemeLayout.ThemeToggler = ThemeToggler
