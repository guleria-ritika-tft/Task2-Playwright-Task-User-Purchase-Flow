const path = require("path");
const { config } = require("./wdio.shared.conf");

// ====================
// Runner Configuration
// ====================
config.port = 4723;

// specs
config.specs = ["../test/specs/ch7_webview_ios_demo_app.spec.js"];
// ============
// Capabilities
// ============
config.capabilities = [
  // ios
  {
    platformName: "ios",
    "appium:platformVersion": "17.5",
    "appium:deviceName": "iPhone 15",
    "appium:automationName": "XCUITest",
    "appium:app": path.join(process.cwd(), "app/ios/wdiodemoapp.app"),
  },
];

config.services = ["appium"];

exports.config = config;
