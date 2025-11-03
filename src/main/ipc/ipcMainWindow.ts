import { app, BrowserWindow, ipcMain } from 'electron'

export const ipcMainWidnow = (mainWindow: BrowserWindow) => {
  ipcMain.handle('getAppVersion', () => app.getVersion())

  ipcMain.on('setTitle', (_, title) => {
    mainWindow.setTitle(title)
  })

  ipcMain.on('setWindowSize', (_, width, height, x, y) => {
    mainWindow.setMinimumSize(width, height)
    mainWindow.setContentSize(width, height)
    mainWindow.setPosition(x, y)
  })
}
