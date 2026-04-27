const express = require("express");
const router = express.Router();
const controller = require("../controllers/book.controller");

// Routes
router.get("/", controller.getAllBooks);

// route level middleware addded customMiddleware
router.get("/:id", controller.getBookById);

// POST ROUTE
router.post("/", controller.createBook);

// Delete route
router.delete("/:id", controller.deleteBook);

module.exports = router;

// MVC - MODEL VIEW CONTROLLER
