# Appium WebdriverIO Mobile Automation Framework

## Overview

This project demonstrates Android mobile application automation using **Appium** and **WebdriverIO** following the **Page Object Model (POM)** design pattern.

The automated test covers:

- Application Launch
- Navigation to Login Screen
- User Login with Valid Credentials
- Login Validation

## Tech Stack

- Appium
- WebdriverIO
- JavaScript
- Mocha Framework
- Android Emulator
- Node.js

## Project Structure

```text
project-root
│
├── app/
│   └── android/
│       └── Android-MyDemoAppRN.apk
│
├── page-objects/
│   ├── homePage.js
│   ├── loginPage.js
│   └── productsPage.js
│
├── test/
│   └── specs/
│       └── login.js
│
├── wdio.conf.js
├── package.json
├── package-lock.json
└── README.md
```

## Implemented POM Design

### Home Page

Responsible for:

- Opening navigation menu
- Navigating to Login screen

### Login Page

Responsible for:

- Entering username
- Entering password
- Clicking Login button

### Products Page

Responsible for:

- Validating successful login
- Verifying Products screen elements

## Test Scenario

1. Launch Android application
2. Open navigation menu
3. Navigate to Login page
4. Enter valid username and password
5. Click Login button
6. Verify successful login

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

## Run Tests

Execute all tests:

```bash
npx wdio run wdio.conf.js
```

## Sample Test Credentials

```text
Username: bob@example.com
Password: 10203040
```

## Key Features

- Mobile automation using Appium
- WebdriverIO test framework
- Page Object Model implementation
- Reusable page methods
- Maintainable and scalable test design
- Explicit waits for stable execution

## Author

Ritika Guleria
