const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer(function (req, res) {
  const method = req.method;
  const path = req.url;
  const log = `\n$[${Date.now()}]: ${method} ${path}`;
  fs.appendFileSync("log.txt", log, "utf-8");

  switch (method) {
    case "GET":
      {
        switch (path) {
          case "/":
            return res.writeHead(200).end("Hello from server!!");
          case "/contact-us":
            return res.writeHead(200).end("guleria.ritika 9999999");
          case "/tweet":
            return res.writeHead(200).end("Get Tweet");
        }
      }
      break;
    case "POST": {
      switch (path) {
        case "/tweet":
          return res.writeHead(200).end("Tweet is created");
      }
    }
  }
  return res.writeHead(404).end("You are lost!!");
});

server.listen(3000, () => console.log("Server is running on PORT: 3000"));
