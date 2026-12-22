const express = require('express');
const { getBooks, addBook, deleteBook, updateBook } = require('./booksRep');

const app = express();
const port = 3001;
app.use(express.json());


app.get('/', (req, res) => {
res.status(200).json(getBooks());
});


app.post('/', (req, res) => {
const { id, title, author } = req.body || {};
if (!Number.isInteger(Number(id)) || !title || !author) {
    return res.status(400).json({ message: 'Provide a numeric id, title and author' });
}
if (getBooks().some(book => book.id === Number(id))) {
    return res.status(409).json({ message: 'Book ID already exists' });
}
addBook(Number(id), title, author);
res.status(201).json({ message: 'Book added successfully' + JSON.stringify(getBooks()) });
});


app.delete('/:id', (req, res) => {
const id = parseInt(req.params.id);
deleteBook(id);
// Handle delete logic here
res.status(200).json(getBooks());
});


app.put('/:id', (req, res) => {
const id = parseInt(req.params.id);
const updatedBook = req.body;
updateBook(id, updatedBook);
// Handle update logic here
res.status(200).json(getBooks());
});


app.listen(port, '127.0.0.1', () => {
console.log(`Server is running on http://127.0.0.1:${port}`);
});
