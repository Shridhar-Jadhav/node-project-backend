"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../config/db");
const router = (0, express_1.Router)();
// GET: Fetch all users
router.get("/tbl_user_sign_up", (req, res) => {
    db_1.db.query("SELECT * FROM tbl_user_sign_up", (err, results) => {
        if (err)
            return res.status(500).json({ error: err });
        res.json(results);
    });
});
// POST: Insert user
// router.post("/tbl_user_sign_up", (req, res) => {
//   const { full_name, phone, email, status } = req.body;
//   db.query<ResultSetHeader>(
//     "INSERT INTO tbl_user_sign_up (full_name, phone, email, status) VALUES (?, ?, ?, ?)",
//     [full_name, phone, email, status],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: err });
//       res.json({
//         message: "User signed up successfully",
//         id: result.insertId,
//       });
//     }
//   );
// });
// POST: Insert user OR increase status
router.post("/tbl_user_sign_up", (req, res) => {
    const { full_name, phone, email, status } = req.body;
    // Step 1: Check same user exists
    db_1.db.query("SELECT * FROM tbl_user_sign_up WHERE full_name = ? AND phone = ? AND email = ?", [full_name, phone, email], (err, results) => {
        if (err)
            return res.status(500).json({ error: err });
        if (results.length > 0) {
            const currentStatus = results[0].status;
            const newStatus = currentStatus + 1;
            // update status only
            db_1.db.query("UPDATE tbl_user_sign_up SET status = ? WHERE full_name = ? AND phone = ? AND email = ?", [newStatus, full_name, phone, email], (err) => {
                if (err)
                    return res.status(500).json({ error: err });
                return res.json({
                    message: "User already exists → Status increased",
                    previous_status: currentStatus,
                    new_status: newStatus
                });
            });
        }
        else {
            // Insert new user
            db_1.db.query("INSERT INTO tbl_user_sign_up (full_name, phone, email, status) VALUES (?, ?, ?, ?)", [full_name, phone, email, status], (err, result) => {
                if (err)
                    return res.status(500).json({ error: err });
                res.json({
                    message: "New user added successfully",
                    id: result.insertId
                });
            });
        }
    });
});
// PUT: Update user
// router.put("/tbl_user_sign_up/:id", (req, res) => {
//   const { id } = req.params;
//   const { full_name, phone, email, status } = req.body;
//   db.query<ResultSetHeader>(
//     "UPDATE tbl_user_sign_up SET full_name = ?, phone = ?, email = ?, status = ? WHERE id = ?",
//     [full_name, phone, email, status, id],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: err });
//       res.json({
//         message: "User updated successfully",
//         updatedRows: result.affectedRows,
//       });
//     }
//   );
// });
// DELETE: Remove user
// router.delete("/tbl_user_sign_up/:id", (req, res) => {
//   const { id } = req.params;
//   db.query<ResultSetHeader>(
//     "DELETE FROM tbl_user_sign_up WHERE id = ?",
//     [id],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: err });
//       res.json({
//         message: "User deleted successfully",
//         deletedRows: result.affectedRows
//       });
//     }
//   );
// });
exports.default = router;
