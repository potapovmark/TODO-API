let todos = [];
let nextId = 1;

module.exports = {
  todos,
  nextId: () => nextId++,
  resetForTesting: () => {
    todos = [];
    nextId = 1;
  }
};
