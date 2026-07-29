const fs = require('fs');
const path = require('path');
const Note = require('../models/Note');

const DATA_PATH = path.join(__dirname, '..', 'data', 'notes.json');

// Load notes from the JSON file. If the file doesn't exist yet, start with an empty list.
function loadNotes() {
  try {
    if (!fs.existsSync(DATA_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return raw.trim() ? JSON.parse(raw) : [];
  } catch (err) {
    throw new Error(`Failed to load notes: ${err.message}`);
  }
}

// Save the full notes array back to the JSON file.
function saveNotes(notes) {
  try {
    fs.writeFileSync(DATA_PATH, JSON.stringify(notes, null, 2), 'utf-8');
  } catch (err) {
    throw new Error(`Failed to save notes: ${err.message}`);
  }
}

// Generate the next available ID based on existing notes.
function getNextId(notes) {
  if (notes.length === 0) return 1;
  const maxId = Math.max(...notes.map((n) => n.id));
  return maxId + 1;
}

function addNote(title, content) {
  if (!title || !title.trim()) {
    throw new Error('Note title cannot be empty.');
  }
  if (!content || !content.trim()) {
    throw new Error('Note content cannot be empty.');
  }

  const notes = loadNotes();
  const newNote = new Note(getNextId(notes), title.trim(), content.trim());
  notes.push(newNote);
  saveNotes(notes);
  return newNote;
}

function getAllNotes() {
  return loadNotes();
}

function deleteNote(id) {
  const notes = loadNotes();
  const noteExists = notes.some((n) => n.id === id);

  if (!noteExists) {
    throw new Error(`No note found with id ${id}.`);
  }

  const updatedNotes = notes.filter((n) => n.id !== id);
  saveNotes(updatedNotes);
  return true;
}

module.exports = {
  addNote,
  getAllNotes,
  deleteNote,
};