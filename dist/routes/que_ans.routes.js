"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../config/db");
const router = (0, express_1.Router)();
router.get("/tbl_q_a", (req, res) => {
    db_1.db.query("SELECT * FROM tbl_q_a", (err, results) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json(results);
    });
});
// POST: Insert user
router.post("/tbl_q_a", (req, res) => {
    const { scenario_id, evaluation_id, title, option_1, option_2, option_3, option_4, status } = req.body;
    db_1.db.query("INSERT INTO tbl_q_a (scenario_id, evaluation_id, title, option_1, option_2, option_3, option_4, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [scenario_id, evaluation_id, title, option_1, option_2, option_3, option_4, status], (err, result) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json({
            message: "Question and option added successfully",
            id: result.insertId,
        });
    });
});
exports.default = router;
