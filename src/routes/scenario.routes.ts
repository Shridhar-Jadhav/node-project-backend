import { Router, Request, Response } from "express";
import { db } from "../config/db";
import { ResultSetHeader } from "mysql2";
import multer from "multer";

// --- Multer storage ---
const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb: any) => {
    cb(null, "uploads/");
  },
  filename: (req: Request, file: Express.Multer.File, cb: any) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

const router = Router();

// GET all scenarios
router.get("/tbl_scenario", (req: Request, res: Response) => {
  db.query("SELECT * FROM tbl_scenario", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// POST
router.post("/tbl_scenario", upload.single("image"), (req: Request, res: Response) => {
  const { title, description } = req.body;
  const image = req.file ? req.file.filename : null;

  db.query<ResultSetHeader>(
    "INSERT INTO tbl_scenario (title, description, image, status) VALUES (?, ?, ?, 1)",
    [title, description, image],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Scenario added successfully", id: result.insertId });
    }
  );
});

// PUT
router.put("/tbl_scenario/:id", upload.single("image"), (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const image = req.file ? req.file.filename : null;

  db.query<ResultSetHeader>(
    "UPDATE tbl_scenario SET title = ?, description = ?, image = ? WHERE id = ?",
    [title, description, image, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Scenario updated successfully" });
    }
  );
});

// DELETE
router.delete("/tbl_scenario/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  db.query<ResultSetHeader>(
    "DELETE FROM tbl_scenario WHERE id = ?",
    [id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Scenario deleted successfully" });
    }
  );
});

export default router;
