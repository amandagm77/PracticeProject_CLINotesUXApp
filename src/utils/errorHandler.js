function handleError(error, view) {
  view.showError(error.message || 'An unexpected error occurred.');
}

module.exports = { handleError };