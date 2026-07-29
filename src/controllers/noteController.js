const noteService = require('../services/noteService');
const view = require('../views/menuView');
const { handleError } = require('../utils/errorHandler');

async function handleViewAllNotes() {
  try {
    const notes = noteService.getAllNotes();
    view.displayNotes(notes);
  } catch (error) {
    handleError(error, view);
  }
}

async function handleAddNote() {
  try {
    const { title, content } = await view.promptNewNote();
    const newNote = noteService.addNote(title, content);
    view.showSuccess(`Note "${newNote.title}" added with ID ${newNote.id}.`);
  } catch (error) {
    handleError(error, view);
  }
}

async function handleDeleteNote() {
  try {
    const idInput = await view.promptNoteIdToDelete();
    const id = Number(idInput);

    if (Number.isNaN(id)) {
      throw new Error('Please enter a valid numeric ID.');
    }

    noteService.deleteNote(id);
    view.showSuccess(`Note with ID ${id} deleted.`);
  } catch (error) {
    handleError(error, view);
  }
}

module.exports = {
  handleViewAllNotes,
  handleAddNote,
  handleDeleteNote,
};