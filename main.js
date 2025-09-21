const { app, BrowserWindow, ipcMain } = require("electron/main");
const path = require("path");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 480,
    height: 720,
    minWidth: 400,
    minHeight: 600,
    frame: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js")
    },
  });

  win.loadFile("index.html");

  // Show window when ready to prevent visual flash
  win.once("ready-to-show", () => {
    win.show();
  });
};

// close/minimize buttons
ipcMain.on("window-control", (event, action) => {
  // Get the window that sent the event
  const senderWindow = BrowserWindow.fromWebContents(event.sender);
  if (!senderWindow) return;

  if (action === "close") senderWindow.close();
  if (action === "minimize") senderWindow.minimize();
});

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
