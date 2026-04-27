// Middleware is a function that runs between request and response and can read, change modify, block,allow request to continue or pass the request to the next step.
// Middleware is a piece of code that runs in every request and which sits between app and router

// Implemented in Bookstore previous module
// Middleware are functions that PROCESS requests before they reach the route handler.
// Middleware are functions that run between the request and the final route handler.

// app.use() -> Used to register middleware that runs for every request (or for a path).
// app.use() is for middleware and runs for multiple routes and methods.
// Runs for all HTTP methods (GET, POST, PUT, DELETE).

// app.get()
// Used to create a GET route.
// Used when client wants to fetch data.

// app.post()
// Used to create a POST route.
// Used when client wants to send data to server.

// Packages created by other developers and published on npm.
// Third-party modules are packages installed from npm to avoid writing everything from scratch.
// How do we install them?
// FIRST WE INSTALL THEM USING
// 1/ npm install express
// 2. THEN IMPORT THEM USING REQUIRE('EXPRESS')

// dependencies: Packages required to run the app in production.
// devDependencies: Packages needed only during development.

// npm → installs packages 📦
// Used to download and save packages in your project.

// npx → runs packages ⚡ (without installing)
// Used to execute a package one-time.
