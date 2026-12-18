import { Router } from "express";
import { addNote, getNotes, getNoteById, updateNoteById, deleteNote, deleteAllNotes } from "../controllers/notesController.mjs";
const router = Router();

router.post ("/notes", addNote);
router.get("/notes", getNotes);
router.get("/notes/:id", getNoteById);
router.put("/notes/:id", updateNoteById);
router.delete("/notes/:id", deleteNote);
router.delete("/notes", deleteAllNotes);

export default router;