import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      //app
      getAppVersion: () => string
      setTitle: (title: string) => null
      setWindowSize: (width: number, height: number, x: number, y: number) => null
    }
  }
}
