const express = require('express');
const app = express();
app.use(express.json());

const inventory = [
  { id: 1, product_name: 'prod1', qty: 12, price: 12 },
  { id: 2, product_name: 'prod2', qty: 1, price: 13 },
  { id: 3, product_name: 'prod3', qty: 10, price: 14 },
  { id: 4, product_name: 'prod4', qty: 19, price: 16 },
];

app.get('/api', (req, res) => res.json(inventory));

app.post('/api/add', (req, res) => {
  inventory.push(req.body);
  res.json(inventory);
});


const path = require('node:path');
const { buildSync } = require('esbuild');

// Serve the bundled React files from memory, without writing build files into the repo.
function addUI(app, folder) {
  const { outputFiles } = buildSync({
    entryPoints: [path.join(folder, 'src/index.js')],
    outfile: 'app.js', bundle: true, write: false,
    loader: { '.js': 'jsx' }, jsx: 'automatic'
  });
  for (const file of outputFiles) {
    const name = path.basename(file.path);
    app.get('/' + name, (req, res) => res.type(name.endsWith('.css') ? 'css' : 'js').send(file.text));
  }
  app.use(express.static(path.join(folder, 'public')));
}

addUI(app, path.join(__dirname, 'inventory-ui'));
app.listen(3006, '127.0.0.1', () => console.log('Inventory: http://127.0.0.1:3006/'));
