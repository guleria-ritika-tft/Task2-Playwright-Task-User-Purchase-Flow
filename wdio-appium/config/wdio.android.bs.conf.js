require("dotenv").config();
const { config } = require("./wdio.shared.conf");

// brwoserstack credentials
config.user = process.env.BROWSERSTACK_USER;
config.key = process.env.BROWSERSTACK_KEY;

// specs
// config.specs = ["../test/specs/ch1_android-findElements.spec.js"];
config.specs = ["../test/specs/ch2_android-native.spec.js"];

// config.specs = ["../test/specs/ch6_webview.spec.js"]; //to run web view on android

// ============
// Capabilities
// ============
config.capabilities = [
  {
    platformName: "Android",

    // BrowserStack specific caps
    "appium:deviceName": "Google Pixel 7",
    "appium:platformVersion": "13.0",

    // VERY IMPORTANT 👇
    "appium:automationName": "UiAutomator2",
    "appium:app": "bs://a2e31b479378a86a70c2075a4ddfc1ff6a01792d",

    // BrowserStack options
    "bstack:options": {
      projectName: "WDIO Appium Demo",
      buildName: "android build",
      sessionName: "first test",
      debug: true,
      networkLogs: true,
      appiumVersion: "2.0.1",
    },
  },
];
// config.capabilities = [
//   {
//     // capabilities for local Appium web tests on an Android Emulator
//     platformName: "Android",
//     //   browserName: "Chrome",
//     "appium:deviceName": "Pixel 6 API 34",
//     "appium:platformVersion": "14",
//     "appium:automationName": "UiAutomator2",
//     "appium:app": "bs://a2e31b479378a86a70c2075a4ddfc1ff6a01792d",
//     "appium:autoGrantPermissions": true,
//     "appium:chromedriverAutodownload": true,
//   },
// ];

config.services = ["browserstack"];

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
