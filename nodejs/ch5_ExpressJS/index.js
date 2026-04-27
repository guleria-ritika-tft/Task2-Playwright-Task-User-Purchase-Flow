// npm init
// npm install @types/node
// package.json -> script -> write -> node --watch index.js
// npm i express //download the Express package //i or install
// npm install @types/express -> to get suggestions for express
// At the end do : npm start

// Express simplifies server creation by providing routing, middleware, and access to a large ecosystem.
const express = require("express");
const app = express(); //i can structure my server using this app

app.get("/", function (req, res) {
  res.end("Homepage"); //end sends text response
});

app.get("/contact-us", function (req, res) {
  res.end("You can contact me at email address");
});

app.get("/tweets", function (req, res) {
  res.end("Here are your Tweets");
});

app.post("/tweets", (req, res) => {
  res.status(201).end("Tweet Created Success");
});

app.listen(1000, () => console.log("Server is runnning on PORT 1000"));
