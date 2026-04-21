import express from "express";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/student.routes.js";
import studentViewRoutes from "./routes/student.view.routes.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/api/students", studentRoutes);
app.use("/view/students", studentViewRoutes);

// Home
app.get("/", (req, res) => {
  res.redirect("/view/students");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});