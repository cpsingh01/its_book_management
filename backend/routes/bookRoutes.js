const express = require('express');
const router = express.Router();
const Library = require("../models/Library");
const Feedback = require("../models/Feeback");

// GET all books
router.get("/books", async (req, res) => {
  try {
    const bookDetails = await Library.find();
    res.json(bookDetails);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add new book
router.post("/books", async (req, res) => {
  try {
    const { book_name, book_author, book_edition, book_page_number, book_price, book_description } = req.body;

    if (!book_name || !book_author) {
      return res.status(400).json({ message: "Book Name & Author are required", success: false });
    }

    const book = new Library({
      book_name,
      book_author,
      book_edition,
      book_page_number,
      book_price,
      book_description
    });

    await book.save();
    return res.status(201).json({
      message: "Book inserted successfully!",
      success: true,
      book
    });

  } catch (err) {
    return res.status(400).json({ message: "Server error", success: false, error: err.message });
  }
});

// DELETE book by ID
router.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Library.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json({ message: "Book deleted successfully", deletedBook });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET book by ID
router.get("/books/:id", async (req, res) => {
  try {
    const bookDetails = await Library.findById(req.params.id);
    res.json(bookDetails);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE book by ID
router.put("/books/:id", async (req, res) => {
  try {
    const updatedBook = await Library.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found", success: false });
    }

    return res.status(200).json({
      message: "Book updated successfully!",
      success: true,
      updatedBook,
    });
  } catch (err) {
    return res.status(500).json({ message: "Something went wrong", error: err.message, success: false });
  }
});

// SEARCH books by name
router.get("/books/search/:name", async (req, res) => {
  try {
    const searchTerm = req.params.name;
    const matchedBooks = await Library.find({
      book_name: { $regex: searchTerm, $options: "i" },
    });

    if (matchedBooks.length === 0) {
      return res.status(404).json({ message: "No books found with that name", success: false });
    }

    return res.status(200).json({ message: "Books found", success: true, result: matchedBooks });
  } catch (err) {
    return res.status(500).json({ message: "Server error", success: false, error: err.message });
  }
});

// POST feedback
router.post("/feedback", async (req, res) => {
  try {
    const response = new Feedback(req.body);
    await response.save();
    return res.status(201).json({ message: "Feedback sent successfully!", success: true, response });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
