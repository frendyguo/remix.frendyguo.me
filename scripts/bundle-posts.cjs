const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const postsDirectory = join(__dirname, '../app/posts');
const posts = Object.fromEntries(readdirSync(postsDirectory)
  .filter(filename => filename.endsWith('.md'))
  .map(filename => [filename.slice(0, -3), readFileSync(join(postsDirectory, filename), 'utf8')]));

writeFileSync(join(__dirname, '../app/helpers/posts.generated.json'), JSON.stringify(posts));
