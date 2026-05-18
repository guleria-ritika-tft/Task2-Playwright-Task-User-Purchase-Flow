const path = require("path");
const { config } = require("./wdio.shared.conf");

// ====================
// Runner Configuration
// ====================
config.port = 4723;

// specs
// config.specs = ["../test/specs/ch1_android-findElements.spec.js"];
config.specs = ["../test/specs/ch2_android-native.spec.js"];

// config.specs = ["../test/specs/ch6_webview.spec.js"]; //to run web view on android

// ============
// Capabilities
// ============
config.capabilities = [
  {
    // capabilities for local Appium web tests on an Android Emulator
    platformName: "Android",
    //   browserName: "Chrome",
    "appium:deviceName": "Pixel 6 API 34",
    "appium:platformVersion": "14",
    "appium:automationName": "UiAutomator2",
    "appium:app": path.join(process.cwd(), "app/android/ApiDemos-debug.apk"),
    // "appium:app": path.join(process.cwd(), "app/android/ColorNote+Notepad.apk"),
    "appium:autoGrantPermissions": true,
    "appium:chromedriverAutodownload": true,
  },
];

config.services = ["appium"];

// config.services = [
//   [
//     "appium",
//     {
//       args: {
//         address: "localhost",
//         port: 4723,
//         relaxedSecurity: true,
//       },
//       logPath: "./",
//     },
//   ],
// ];

exports.config = config;

// npx wdio run ./config/wdio.android.conf.js
