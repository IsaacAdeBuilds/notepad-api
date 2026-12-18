import { randomUUID } from "node:crypto"
import { readNotes, saveNotes } from "../repositories/notesRepository.mjs";

const addNote = async (request, response) => {
    try {
        const { title, content } = request.body;
        // validate if title and content fields are provided
        if (!title || !content){
            return response.status(400).json({msg: "Invalid request"});
        }
        if (typeof title !== "string" || typeof content !== "string") {
            return response.status(400).json({msg: "Invalid request!"});
        }
        if (title.trim() === "" || content.trim() === "") {
            return response.status(400).json({msg: "Invalid request!, pleade provide a valid title and content for your note!"});
        }
        // Generate a unique ID for the note using crypto.randomUUID()
        const id = randomUUID();
        const notes = await readNotes();
        const note = { id: id, title, content };
        notes.push(note);
        await saveNotes(notes);
        return response.status(201).json({note, msg: "Your note has been created successfully"})
        
    } catch (err) {
        console.log("Error: ", err);
        return response.status(500).json({msg: "There was an error on this side, please try again later :("
        });
    }
}

const getNoteById = async (request, response) => {
    const { id } = request.params;
    // Implementation of getting a note by its ID
    try {
        const notes = await readNotes();
        const note = notes.find((item) => item.id === id);
        if (!note) {
            return response.status(404).json({msg: "The note you were looking for was not found in the directory!"})
        } else{
            return response.status(200).json(note)
        }

    } catch (err){
        console.log("Error: ", err);
        return response.status(500).json({msg: "There was an error retrieving your note, please try again later :("})
    }
}

const updateNoteById = async (request, response) => {
    try {
        const { id } = request.params
        const { title, content } = request.body
        if (!id || id.length !== 36){
            return response.status(400).json({msg: "Invalid request"});
        }
        if (!title || !content){
            return response.status(400).json({msg: "Invalid request"});
        }
        if (typeof title !== "string" || typeof content !== "string") {
            return response.status(400).json({msg: "Invalid request!"});
        }
        if (title.trim() === "" || content.trim() === "") {
            return response.status(400).json({msg: "Invalid request!, pleade provide a valid title and content for your note!"});
        }
        const notes = await readNotes();
        const noteIndex = notes.findIndex((item) => item.id === id);
        if(noteIndex === -1) {
            return response.status(404).json({msg: "The note you were trying to update was not found in the directory!"})
        }
        const note = { id: id, title: title, content: content }
        notes[noteIndex] = note;
        await saveNotes(notes);
        return response.status(200).json({note, msg: "Your note has been updated successfully"})

    } catch (err){
        console.log("Error: ", err);
        return response.status(500).json({msg: "There was an error updating your note, please try again later :("
        })
    }

}

const getNotes = async (request, response) => {
    try{
        const notes = await readNotes();
        return response.status(200).json(notes);

    } catch (err) {
        console.log("Error fetching notes: ", err);
        return response.status(500).json({msg: "There was an error getting all notes, please try again later :("});

    }
}

const deleteNote = async (request, response) => {
    try {
        const { id } = request.params;
        if (!id || id.length !== 36){
            return response.status(400).json({msg: "Invalid request"});
        }
        const notes = await readNotes();
        const noteIndex = notes.findIndex((item) => item.id === id);
        if(noteIndex === -1) {
            return response.status(404).json({msg: "The note you were trying to delete was not found in the directory!"})
        }
        notes.splice(noteIndex, 1);
        await saveNotes(notes);
        return response.status(200).json({msg: "Your note has been deleted successfully"})

    } catch (err){
        console.log("Error: ", err);
        return response.status(500).json({msg: "There was an error deleting your note, please try again later :("
        })
    }

}

const deleteAllNotes = async (request, response) => {
    try {
        const notes = await readNotes();
        if (notes.length === 0){
            return response.status(200).json({msg: "There are no notes to delete!"});
        }
        notes.length = 0;
        await saveNotes(notes);
        return response.status(200).json({msg: "Your notes have been deleted successfully"})

    } catch (err){
        console.log("Error: ", err);
        return response.status(500).json({msg: "There was an error deleting all notes, please try again later :("
        })
    }

}


export { addNote, getNotes, getNoteById, updateNoteById, deleteNote, deleteAllNotes };