const http = require("node:http");

const server = http.createServer(function (req, res) {
  console.log(`Incoming Request: ${Date.now()}`);
  console.log(req.headers);
  console.log(req.method, req.url);

  switch (req.url) {
    case "/":
      res.writeHead(200);
      return res.end("Homepage");
    case "/contact-us":
      res.writeHead(200);
      return res.end("Contact us");
    case "/about":
      res.writeHead(200);
      return res.end("I am an engineer");
    default:
      res.writeHead(404);
      return res.end("oh no!! Not found");
  }
});

server.listen(2000, () => console.log("Server is running on PORT: 2000"));

// package.json- scripts - "start": "node --watch ch2_build_custom_server_w_nodejs.js"
// npm start
