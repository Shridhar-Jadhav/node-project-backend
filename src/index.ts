import express from "express";
import cors from "cors";
import path from "path";

import userRoutes from "./routes/user.routes";
import scenarioRoutes from "./routes/scenario.routes";
import evaluationRoutes from "./routes/evaluation.routes";
import que_ansRoutes from "./routes/que_ans.routes";
import userActivityRoutes from "./routes/userActivity.routes";
import userAnswersRoutes from "./routes/userAnswers.routes";

const app = express();

// --- CORS ---
app.use(cors());

// --- Body parsers for JSON & URL encoded ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Serve uploads folder publicly ---
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// --- Routes ---
app.use("/api", userRoutes);
app.use("/api", scenarioRoutes);
app.use("/api", evaluationRoutes);
app.use("/api", que_ansRoutes);

app.use("/api", userActivityRoutes);
app.use("/api", userAnswersRoutes);

// --- Start server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
