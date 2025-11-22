import { Router } from "express";
import { db } from "../config/db";
import { ResultSetHeader } from "mysql2";

const router = Router();

// ------------------------------------------------------------
// POST /api/tbl_user_activity  -> save evaluation result
// ------------------------------------------------------------
router.post("/tbl_user_activity", (req, res) => {
  const { user_id, scenario_id, evaluation_id, score } = req.body;

  if (!user_id || !scenario_id || !evaluation_id) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO tbl_user_activity
    (user_id, scenario_id, evaluation_id, score)
    VALUES (?, ?, ?, ?)
  `;

  db.query<ResultSetHeader>(
    sql,
    [user_id, scenario_id, evaluation_id, score],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        message: "User activity saved",
        id: result.insertId,
      });
    }
  );
});

// ------------------------------------------------------------
// GET /api/tbl_user_activity?user_id=XX  -> get activities for user
// ------------------------------------------------------------
router.get("/tbl_user_activity", (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({ message: "user_id missing" });
  }

  const sql = `
    SELECT ua.*, s.title AS scenario_title, e.title AS evaluation_title
    FROM tbl_user_activity ua
    LEFT JOIN tbl_scenario s ON s.id = ua.scenario_id
    LEFT JOIN tbl_evaluation e ON e.id = ua.evaluation_id
    WHERE ua.user_id = ?
    ORDER BY ua.created_at DESC
  `;

  db.query(sql, [user_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

export default router;
