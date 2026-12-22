const express = require('express');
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


function startRest() {
  const app = express();
  app.use(express.json());
  app.use('/employees', require('./rest-project/employee-api/server'));
  addUI(app, path.join(__dirname, 'rest-project/employee-client'));
  app.listen(3009, '127.0.0.1', () => console.log('REST app: http://127.0.0.1:3009/'));
}

function startGraphQL() {
  const app = express();
  app.use('/graphql', require('./graphql-project/gql-api/server'));
  addUI(app, path.join(__dirname, 'graphql-project/gql-client'));
  app.listen(3019, '127.0.0.1', () => console.log('GraphQL app: http://127.0.0.1:3019/'));
}

const mode = process.argv[2] || 'both';
if (mode === 'both' || mode === 'rest') startRest();
if (mode === 'both' || mode === 'graphql') startGraphQL();
