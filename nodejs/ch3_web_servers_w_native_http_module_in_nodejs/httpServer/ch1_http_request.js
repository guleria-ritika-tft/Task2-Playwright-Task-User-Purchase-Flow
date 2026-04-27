const http = require("node:http");

const server = http.createServer(function (req, res) {
  console.log("I got an incoming request");
  // db operations etc
  res.writeHead(200);
  res.end("Thanks for visiting my server");
});

// Binding Server to a Port
server.listen(8000, function () {
  console.log("Http server is up and running on port 8000");
});

// SERVER, server runs multiple services in it
// HTTP METHOD(GET,POST,PUT,PATCH,DELETE)
// HTTP STATUS CODE (sent by server and it tells the type of reponse)
// PORT: server runs multiple services and these services runs on different different ports, no other service should be run on my port
// IP ADDRESS
// local machine: localhost

// 200: Ok                     1xx: Info Response
// 201: Ok and Created         2xx: Success
// 302: Redirect               3xx: Redirect
// 400: Bad Request            4xx: Client Error
// 404: Not Found              5xx: Server Error
// 500: Server Error
