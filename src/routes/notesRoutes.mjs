import { Router } from "express";
import { addNote, getNotes } from "../controllers/notesController.mjs";
const router = Router();

router.post ("/notes", addNote);

router.get("/notes", getNotes);

export default router;