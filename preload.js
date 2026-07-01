console.log("Preload script loaded!");
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  runScrcpy: () => ipcRenderer.send("run-scrcpy"),
});
