"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../config/db");
const router = (0, express_1.Router)();
router.get("/tbl_evaluation", (req, res) => {
    db_1.db.query("SELECT * FROM tbl_evaluation", (err, results) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json(results);
    });
});
// POST: Insert user
router.post("/tbl_evaluation", (req, res) => {
    const { scenario_id, title, description, status } = req.body;
    db_1.db.query("INSERT INTO tbl_evaluation (scenario_id, title, description, status) VALUES (?, ?, ?, ?)", [scenario_id, title, description, status], (err, result) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json({
            message: "Evaluation added successfully",
            id: result.insertId,
        });
    });
});
exports.default = router;
