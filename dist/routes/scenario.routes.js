"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../config/db");
const multer_1 = __importDefault(require("multer"));
// --- Multer storage ---
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});
const upload = (0, multer_1.default)({ storage });
const router = (0, express_1.Router)();
// GET all scenarios
router.get("/tbl_scenario", (req, res) => {
    db_1.db.query("SELECT * FROM tbl_scenario", (err, results) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json(results);
    });
});
// POST
router.post("/tbl_scenario", upload.single("image"), (req, res) => {
    const { title, description } = req.body;
    const image = req.file ? req.file.filename : null;
    db_1.db.query("INSERT INTO tbl_scenario (title, description, image, status) VALUES (?, ?, ?, 1)", [title, description, image], (err, result) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json({ message: "Scenario added successfully", id: result.insertId });
    });
});
// PUT
router.put("/tbl_scenario/:id", upload.single("image"), (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    const image = req.file ? req.file.filename : null;
    db_1.db.query("UPDATE tbl_scenario SET title = ?, description = ?, image = ? WHERE id = ?", [title, description, image, id], (err) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json({ message: "Scenario updated successfully" });
    });
});
// DELETE
router.delete("/tbl_scenario/:id", (req, res) => {
    const { id } = req.params;
    db_1.db.query("DELETE FROM tbl_scenario WHERE id = ?", [id], (err) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json({ message: "Scenario deleted successfully" });
    });
});
exports.default = router;
