import { Router } from "express";
import { db } from "../config/db";
import { ResultSetHeader } from "mysql2";

const router = Router();

// ------------------------------------------------------------
// POST /api/tbl_user_answers  -> save single answer
// ------------------------------------------------------------
router.post("/tbl_user_answers", (req, res) => {
  const {
    user_id,
    scenario_id,
    evaluation_id,
    question_id,
    selected_option,
    score,
  } = req.body;

  if (!user_id || !scenario_id || !evaluation_id || !question_id) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const sql = `
    INSERT INTO tbl_user_answers
    (user_id, scenario_id, evaluation_id, question_id, selected_option, score)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query<ResultSetHeader>(
    sql,
    [user_id, scenario_id, evaluation_id, question_id, selected_option, score],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        message: "Answer saved",
        id: result.insertId,
      });
    }
  );
});

// ------------------------------------------------------------
// GET /api/tbl_user_answers?user_id=XX  -> all answers for user
// ------------------------------------------------------------
router.get("/tbl_user_answers", (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({ message: "user_id missing" });
  }

  const sql = `
    SELECT ua.*, q.title AS question_title, e.title AS evaluation_title
    FROM tbl_user_answers ua
    LEFT JOIN tbl_q_a q ON q.id = ua.question_id
    LEFT JOIN tbl_evaluation e ON e.id = ua.evaluation_id
    WHERE ua.user_id = ?
    ORDER BY ua.created_at ASC
  `;

  db.query(sql, [user_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

export default router;
