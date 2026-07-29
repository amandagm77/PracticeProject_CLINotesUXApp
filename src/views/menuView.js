const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Wraps readline's callback style in a Promise so we can use async/await elsewhere.
function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

function showMenu() {
  console.log('\n===== Notes Journal =====');
  console.log('1. View all notes');
  console.log('2. Add a new note');
  console.log('3. Delete a note');
  console.log('4. Exit');
  console.log('==========================');
}

async function promptMenuChoice() {
  const choice = await ask('Choose an option (1-4): ');
  return choice.trim();
}

async function promptNewNote() {
  const title = await ask('Note title: ');
  const content = await ask('Note content: ');
  return { title, content };
}

async function promptNoteIdToDelete() {
  const id = await ask('Enter the ID of the note to delete: ');
  return id.trim();
}

function displayNotes(notes) {
  if (notes.length === 0) {
    console.log('\n(No notes yet — add one from the menu!)');
    return;
  }

  console.log('\n--- Your Notes ---');
  notes.forEach((note) => {
    console.log(`\n[ID: ${note.id}] ${note.title}`);
    console.log(`  ${note.content}`);
    console.log(`  (created: ${note.createdAt})`);
  });
  console.log('------------------');
}

function showSuccess(message) {
  console.log(`\n✔ Success: ${message}`);
}

function showError(message) {
  console.log(`\n✖ Error: ${message}`);
}

function showGoodbye() {
  console.log('\nGoodbye! Your notes are saved.\n');
}

function closeView() {
  rl.close();
}

module.exports = {
  showMenu,
  promptMenuChoice,
  promptNewNote,
  promptNoteIdToDelete,
  displayNotes,
  showSuccess,
  showError,
  showGoodbye,
  closeView,
};