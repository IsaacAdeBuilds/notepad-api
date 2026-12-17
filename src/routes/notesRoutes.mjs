import { Router } from "express";
import { addNote, getNotes, getNoteById } from "../controllers/notesController.mjs";
const router = Router();

router.post ("/notes", addNote);

router.get("/notes", getNotes);

router.get("/notes/:id", getNoteById);

export default router;