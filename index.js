import connectToMongo from "./db.js";
import express from "express";
import authRoutes from "./routes/auth.js";
import notesRoutes from "./routes/notes.js";
import contsctRoutes from "./routes/contact.js";
import cors from "cors";

connectToMongo();

const app = express();

// Use PORT provided by Render
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:5173", "https://quillstack-frontend.vercel.app"],
    credentials: true,
  }),
);

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/v1", contsctRoutes);
// Start server
app.listen(PORT, () => {
  console.log(`Quill Stack Backend running on port ${PORT}`);
});
