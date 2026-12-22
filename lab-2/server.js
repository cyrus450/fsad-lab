const express = require('express');
const path = require('path');
const app = express();
const port = 3002;


app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

function escapeHtml(value) {
    return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
app.use(express.urlencoded({ extended: true }));


app.get('/submit-get', (req, res) => {
    const name = req.query.name;
    const branch = req.query.branch;
    const semester = req.query.semester;
    const htmlResponse = `
        <h2>Student Information (GET)</h2>
        <p>Name: <b>${escapeHtml(name)}</b></p>
        <p>Branch: <u>${escapeHtml(branch)}</u></p>
        <p>Semester: ${escapeHtml(semester)}</p>
        <br>
        <a href="/">Go Back</a>
    `;
    res.send(htmlResponse);
});


app.post('/submit-post', (req, res) => {
    // Data is in req.body for POST requests
    const name = req.body.name;
    const branch = req.body.branch;
    const semester = req.body.semester;
    const htmlResponse = `   <h2>Student Information (POST)</h2>
        <p>Name: <b>${escapeHtml(name)}</b></p>
        <p>Branch: <u>${escapeHtml(branch)}</u></p>
        <p>Semester: ${escapeHtml(semester)}</p>    <br>
        <a href="/">Go Back</a> `;
    res.send(htmlResponse);
});


app.listen(port, '127.0.0.1', () => {
    console.log(`Server is listening at http://127.0.0.1:${port}`);
});
