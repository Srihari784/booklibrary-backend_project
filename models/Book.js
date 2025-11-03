import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please add a book title"],
  },
  author: {
    type: String,
    required: [true, "Please add author name"],
  },
  publishedYear: {
    type: Number,
    default: new Date().getFullYear(),
  },
  genre: {
    type: String,
    default: "Unknown",
  },
});

const Book = mongoose.model("Book", bookSchema);
export default Book;
