import { Router } from "express";
import { db } from "../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";

const router = Router();

// -------------------------------------
// GET: Fetch all users
// -------------------------------------
router.get("/tbl_user_sign_up", (req, res) => {
  db.query("SELECT * FROM tbl_user_sign_up", (err, results) => {
    if (err) return res.status(500).json({ error: err });

    res.json(results);
  });
});

// -------------------------------------
// POST: Insert user OR increase status
// -------------------------------------
router.post("/tbl_user_sign_up", (req, res) => {
  const { full_name, phone, email, status } = req.body;

  // 1) Check if same user already exists
  db.query<RowDataPacket[]>(
    "SELECT * FROM tbl_user_sign_up WHERE full_name = ? AND phone = ? AND email = ?",
    [full_name, phone, email],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });

      if (results.length > 0) {
        const existing = results[0];
        const currentStatus = existing.status as number;
        const newStatus = currentStatus + 1;

        // 2) Update status for existing user
        db.query<ResultSetHeader>(
          "UPDATE tbl_user_sign_up SET status = ? WHERE id = ?",
          [newStatus, existing.id],
          (err2) => {
            if (err2) return res.status(500).json({ error: err2 });

            return res.json({
              message: "User already exists → status increased",
              id: existing.id,            // ⭐ always return id
              previous_status: currentStatus,
              new_status: newStatus,
            });
          }
        );
      } else {
        // 3) Insert new user
        db.query<ResultSetHeader>(
          "INSERT INTO tbl_user_sign_up (full_name, phone, email, status) VALUES (?, ?, ?, ?)",
          [full_name, phone, email, status],
          (err3, result) => {
            if (err3) return res.status(500).json({ error: err3 });

            return res.json({
              message: "New user added successfully",
              id: result.insertId,        // ⭐ new user id
            });
          }
        );
      }
    }
  );
});

export default router;
