import { Link } from '@tanstack/react-router'
import styles from './index.module.scss'
import { URL_PAGES } from '@shared/config/url.config'

export const CreateConferencePage = () => {
  return (
    <div className={styles.page}>
      <p>Join conference page</p>
      <Link to={URL_PAGES.ROOT}>Вернуться назад</Link>
    </div>
  )
}
