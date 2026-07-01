const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { exec } = require("child_process");

function createWindow() {
  const win = new BrowserWindow({
    width: 420,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"), // নিশ্চিত করুন preload.js মেইন ফোল্ডারে আছে
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
    },
  });

  win.loadFile(path.join(__dirname, "index.html")); // ফাইল পাথ চেক করুন
}

// IPC লিসেনার
// main.js-এর ipcMain.on লিসেনারটি এভাবে আপডেট করুন:

ipcMain.on("run-scrcpy", () => {
  const phoneIP = "192.168.0.101"; // কনসোল অনুযায়ী আপনার ফোনের আইপি
  const adbPath = "C:\\Users\\Fahim\\Downloads\\scrcpy-win64-v4.0\\adb.exe";
  const scrcpyPath =
    "C:\\Users\\Fahim\\Downloads\\scrcpy-win64-v4.0\\scrcpy.exe";

  // এখানে 'start "" ' যোগ করা হয়েছে যাতে Scrcpy আলাদা একটি উইন্ডো হিসেবে ওপেন হয়
  const command = `"${adbPath}" connect ${phoneIP}:5555 && start "" "${scrcpyPath}"`;

  exec(command, (err, stdout, stderr) => {
    if (err) {
      console.error("Execution Error:", err);
      return;
    }
    console.log("Stdout:", stdout);
  });
});

app.whenReady().then(createWindow);
