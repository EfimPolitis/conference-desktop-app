import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  //app
  getAppVersion: () => ipcRenderer.invoke('getAppVersion'),
  setTitle: (title: string) => ipcRenderer.send('setTitle', title),
  setWindowSize: (width: number, height: number, x: number, y: number) =>
    ipcRenderer.send('setWindowSize', width, height, x, y)
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
