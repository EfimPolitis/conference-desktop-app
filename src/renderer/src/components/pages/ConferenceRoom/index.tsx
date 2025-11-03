import { LogOut } from 'lucide-react'
import styles from './index.module.scss'
import { useNavigate } from '@tanstack/react-router'
import { URL_PAGES } from '@shared/config/url.config'

export const ConferenceRoomPage = () => {
  const navigate = useNavigate()
  // const localStream = navigator.mediaDevices.getUserMedia({ audio: true, video: true })
  // const localScreen = navigator.mediaDevices.getDisplayMedia()
  // const connection = new RTCPeerConnection()

  const onExitConference = () => {
    //endStream()
    navigate({ to: URL_PAGES.ROOT })
  }

  return (
    <div className={styles.page}>
      <p>Conference room page</p>
      <button title="Выйти из конференции" onClick={onExitConference}>
        <LogOut />
      </button>
    </div>
  )
}
