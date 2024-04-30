const fs = require('fs');
const path = require('path');

const relativeFolderPath = path.join('Developers', 'Legacy');
const fullPath = path.join(__dirname, relativeFolderPath);

fs.readdir(fullPath, (err, files) => {

  if (err) {
    console.error('Error reading folder:', err);
    return;
  }

  console.log('Files in folder:');
  files.forEach(file => {
    const filePath = path.join('/', relativeFolderPath, file).replace(/\\/g, '/');

    let fileName = file.split('-').slice(2).join('-').replace(/-/g, ' ');
    fileName = fileName.replace(/\.md$/, ''); // remove .md extension if present
    console.log(`- [${fileName}](${filePath})`);
  });

});