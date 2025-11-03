import styles from './index.module.scss'
import electronLogo from '../../../assets/electron.svg'
import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { URL_PAGES } from '@shared/config/url.config'
import { ThemeLayout } from '@/components/layout'

export const RootPage = () => {
  const [version] = useState(window.api.getAppVersion())
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <ThemeLayout.ThemeToggler className={styles.theme_toggler} />
      <img alt="logo" className={styles.logo} src={electronLogo} />
      <div className={styles.text}>
        Приложение для <span className={styles.word_1}>общения</span>
        &nbsp;в режиме <span className={styles.word_2}>онлайн</span>
      </div>
      <div className={styles.actions}>
        <button
          onClick={() => navigate({ to: URL_PAGES.CREATE_CONFERENCE })}
          className={styles.action}
        >
          Создать конференцию
        </button>
        <button
          onClick={() => navigate({ to: URL_PAGES.JOIN_CONFERENCE })}
          className={styles.action}
        >
          Присоединиться к конференции
        </button>
      </div>
      <div className={styles.version}>
        <span>V {version}</span>
      </div>
    </div>
  )
}
