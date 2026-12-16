import { readNotes, saveNotes } from "../repositories/notesRepository.mjs";

const addNote = async (request, response) => {
    const { title, content } = request.body;

    // validate if title and content fields are provided
    if (!title || !content){
        return response.status(400).json({msg: "Invalid request"});
    }

    try {
        // Generate a unique ID for the note using crypto.randomUUID()
        
        const id = () => {
                return crypto.randomUUID();
            }

        const notes = await readNotes();
        notes.push({ id: id(), title, content });
        await saveNotes(notes);
        return response.status(201).json({msg: "Your note has been created successfully"})
        
    } catch (err) {
        console.log("Error: ", err);
        return response.status(500).json({msg: "There was an error on this side, please try again later!"});
    }
}

const getNotes = async (request, response) => {
    try{
        const notes = await readNotes();
        return response.status(200).json(notes);

    } catch (err) {
        console.log("Error fetching notes: ", err);
        return response.status(500).json({msg: "There was an error getting all notes, please try again later!"});

    }
}

export { addNote, getNotes };