const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const borrowRoutes = require("./routes/borrowRoutes"); // ← new borrow routes

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (use lowercase name consistently)
mongoose.connect("mongodb://127.0.0.1:27017/LibraryDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

// ✅ Mount routes
app.use("/books", bookRoutes);
app.use("/members", memberRoutes);
app.use("/borrow", borrowRoutes); // ← mount borrow routes

// ✅ Start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
