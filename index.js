const view = require('./src/views/menuView');
const controller = require('./src/controllers/noteController');

async function main() {
  let running = true;

  while (running) {
    view.showMenu();
    const choice = await view.promptMenuChoice();

    switch (choice) {
      case '1':
        await controller.handleViewAllNotes();
        break;
      case '2':
        await controller.handleAddNote();
        break;
      case '3':
        await controller.handleDeleteNote();
        break;
      case '4':
        running = false;
        break;
      default:
        view.showError('Invalid option. Please choose 1-4.');
    }
  }

  view.showGoodbye();
  view.closeView();
}

main();