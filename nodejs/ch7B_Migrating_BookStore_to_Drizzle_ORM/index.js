require("dotenv/config");
const express = require("express");
const { loggerMiddlewares } = require("./middlewares/logger");

const bookRouter = require("./routes/book.routes");

const app = express();
const PORT = 9000;

//Middleware (Plugins)

app.use(express.json());
// Express does NOT read JSON automatically.
// We must enable a middleware called JSON parser.
// HTTP sends request body as raw stream.
// express.json() middleware:
// reads incoming request body
// converts JSON → JS object
// attaches it to req.body

// customer middlewares execute in sequence and in the end if no middleware pass to the appropriate route
app.use(loggerMiddlewares);

// Routes
app.use("/books", bookRouter);

app.listen(PORT, () => console.log(`Http server is running on PORT ${PORT}`));
