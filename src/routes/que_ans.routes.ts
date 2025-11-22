import { Router } from "express";
import { db } from "../config/db";
import { ResultSetHeader } from "mysql2";

const router = Router();

// -------------------------------------
// GET: All Q&A
// -------------------------------------
router.get("/tbl_q_a", (req, res) => {
  db.query("SELECT * FROM tbl_q_a", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// -------------------------------------
// POST: Insert Q&A
// -------------------------------------
router.post("/tbl_q_a", (req, res) => {
  const {
    scenario_id,
    evaluation_id,
    title,
    option_1,
    option_2,
    option_3,
    option_4,
    status,
  } = req.body;

  const sql = `
    INSERT INTO tbl_q_a 
    (scenario_id, evaluation_id, title, option_1, option_2, option_3, option_4, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query<ResultSetHeader>(
    sql,
    [
      scenario_id,
      evaluation_id,
      title,
      option_1,
      option_2,
      option_3,
      option_4,
      status,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        message: "Q&A added successfully",
        id: result.insertId,
      });
    }
  );
});

// -------------------------------------
// PUT: Update Q&A
// -------------------------------------
router.put("/tbl_q_a/:id", (req, res) => {
  const { id } = req.params;

  const {
    scenario_id,
    evaluation_id,
    title,
    option_1,
    option_2,
    option_3,
    option_4,
    status,
  } = req.body;

  const sql = `
    UPDATE tbl_q_a 
    SET scenario_id=?, evaluation_id=?, title=?, option_1=?, option_2=?, option_3=?, option_4=?, status=?
    WHERE id=?
  `;

  db.query<ResultSetHeader>(
    sql,
    [
      scenario_id,
      evaluation_id,
      title,
      option_1,
      option_2,
      option_3,
      option_4,
      status,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Q&A not found" });
      }

      res.json({ message: "Q&A updated successfully" });
    }
  );
});

// -------------------------------------
// DELETE: Remove Q&A
// -------------------------------------
router.delete("/tbl_q_a/:id", (req, res) => {
  const { id } = req.params;

  db.query<ResultSetHeader>(
    "DELETE FROM tbl_q_a WHERE id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Q&A not found" });
      }

      res.json({ message: "Q&A deleted successfully" });
    }
  );
});

export default router;
