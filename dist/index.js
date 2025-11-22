"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const scenario_routes_1 = __importDefault(require("./routes/scenario.routes"));
const evaluation_routes_1 = __importDefault(require("./routes/evaluation.routes"));
const que_ans_routes_1 = __importDefault(require("./routes/que_ans.routes"));
const app = (0, express_1.default)();
// --- CORS ---
app.use((0, cors_1.default)());
// --- Body parsers for JSON & URL encoded ---
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// --- Serve uploads folder publicly ---
app.use("/uploads", express_1.default.static(path_1.default.join(__dirname, "../uploads")));
// --- Routes ---
app.use("/api", user_routes_1.default);
app.use("/api", scenario_routes_1.default);
app.use("/api", evaluation_routes_1.default);
app.use("/api", que_ans_routes_1.default);
// --- Start server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
