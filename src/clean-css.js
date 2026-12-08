import fs from 'fs';

const files = [
  'dist/assets/css/temp.css',
  'dist/assets/css/temp.css.map',
  'dist/assets/css/main.css.map'
];

files.forEach(file => {
  fs.rmSync(file, { force: true });
});