import { Router } from "express";
import { db } from "../config/db";
import { ResultSetHeader } from "mysql2";

const router = Router();

// -------------------------------------
// GET: Evaluations (optional scenario_id filter)
// -------------------------------------
router.get("/tbl_evaluation", (req, res) => {
  const { scenario_id } = req.query;

  let sql = "SELECT * FROM tbl_evaluation";
  const params: any[] = [];

  if (scenario_id) {
    sql += " WHERE scenario_id = ?";
    params.push(scenario_id);
  }

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// -------------------------------------
// POST: Insert evaluation
// -------------------------------------
router.post("/tbl_evaluation", (req, res) => {
  const { scenario_id, title, description, status } = req.body;

  const sql = `
    INSERT INTO tbl_evaluation (scenario_id, title, description, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query<ResultSetHeader>(
    sql,
    [scenario_id, title, description, status],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        message: "Evaluation added successfully",
        id: result.insertId,
      });
    }
  );
});

// -------------------------------------
// PUT: Update evaluation
// -------------------------------------
router.put("/tbl_evaluation/:id", (req, res) => {
  const { id } = req.params;
  const { scenario_id, title, description, status } = req.body;

  const sql = `
    UPDATE tbl_evaluation
    SET scenario_id=?, title=?, description=?, status=?
    WHERE id=?
  `;

  db.query<ResultSetHeader>(
    sql,
    [scenario_id, title, description, status, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Evaluation not found" });
      }

      res.json({ message: "Evaluation updated successfully" });
    }
  );
});

// -------------------------------------
// DELETE: Remove evaluation
// -------------------------------------
router.delete("/tbl_evaluation/:id", (req, res) => {
  const { id } = req.params;

  db.query<ResultSetHeader>(
    "DELETE FROM tbl_evaluation WHERE id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Evaluation not found" });
      }

      res.json({ message: "Evaluation deleted successfully" });
    }
  );
});

export default router;
