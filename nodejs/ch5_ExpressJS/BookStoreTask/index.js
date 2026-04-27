const express = require("express");
const fs = require("node:fs");
const app = express();
const PORT = 9000;

function loggerMiddlewares(req, res, next) {
  const log = `\n[${Date.now()}] ${req.method} ${req.path}`;
  fs.appendFileSync("logs.txt", log, "utf-8");
  next();
}

function customMiddleware(req, res, next) {
  console.log("I am customer middleware");
  next();
}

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
// app.use(customMiddleware);

// path or route matching middleware, it will always run if request of GET,POST,DLEETE, ANY REQ matches this path /books
app.use("/books", (req, res, next) => {});

app.use(function (req, res, next) {
  console.log("I am Middleware A");
  next();
});

app.use(function (req, res, next) {
  console.log("I am Middleware B");
  next();
});

// In memory db
const books = [
  { id: 1, title: "Book1", author: "Author1" },
  { id: 2, title: "Book2", author: "Author2" },
];

// Routes
app.get("/books", (req, res) => {
  res.setHeader("x-ria", "riya");
  res.json(books); //json sends json response
});

// route level middleware addded customMiddleware
app.get("/books/:id", customMiddleware, (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id))
    return res.status(400).json({ error: `Id must be of number type only` }); //not a, b etc

  const book = books.find((e) => e.id === id); //select * from books where id = {id}

  if (!book) {
    return res
      .status(404)
      .json({ error: `Book with id: ${id} doesnot exist!` });
  }
  return res.json(book);
});

// POST ROUTE
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || title === "")
    return res.status(400).json({ error: "Title is required" });

  if (!author || author === "")
    return res.status(400).json({ error: "Author is required" });

  const id = books.length + 1;
  const book = { id, title, author };
  books.push(book);

  return res.status(201).json({ message: "Book created successfully" });
});

// Delete route
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) return res.status(400).json({ error: "Id must be a number" });

  const indexToDelete = books.findIndex((e) => e.id === id);

  if (indexToDelete < 0) {
    return res
      .status(404)
      .json({ error: `Book with id: ${id} does not exist!` });
  }
  books.splice(indexToDelete, 1);
  return res.status(200).json({ message: "Book Deleted" });
});

app.listen(PORT, () => console.log(`Http server is running on PORT ${PORT}`));
