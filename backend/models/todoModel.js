const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/todos.json");

function getTodos() {
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
}

function saveTodos(todos) {
    fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}

module.exports = {
    getTodos,
    saveTodos
};