// const http = require("http");

// const server = http.createServer(function (req, res) {
//   console.log("Req recievered");
//   res.writeHead(200);
//   res.end("response receiver");
// });

// server.listen(8000, () => {
//   console.log("Server is runnning on PORT 8000 ");
// });

const http = require("http");

const server = http.createServer(function (req, res) {
  console.log("Incoming request");
  console.log(req, Headers, req.url, req.method);

  switch (req.url) {
    case "/":
      res.writeHead(200);
      return res.end("Home screen");
    case "/contact-us":
      res.writeHead(200);
      return res.end("contact us");
    default:
      res.writeHead(404);
      return res.end("Not found!");
  }
});

server.listen(8000, function () {
  console.log("Server is running on Port 8000");
});
