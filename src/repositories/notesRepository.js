import { mkdir, readFile, writeFile } from "node:fs/promises";

const DATA_DIR = new URL("../../data/", import.meta.url);
const NOTES_FILE = new URL("notes.json", DATA_DIR);

const readNotes = async () => {
    try {
        return JSON.parse(await readFile(NOTES_FILE, "utf-8"));
    } catch (err) {
        // the file doesn't exist until the first note is saved
        if (err.code === "ENOENT") return [];
        throw err;
    }
}

const saveNotes = async (notes) => {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(NOTES_FILE, JSON.stringify(notes, null, 2));
}

export { readNotes, saveNotes };
