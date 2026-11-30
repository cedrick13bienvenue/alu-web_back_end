import fs from 'fs';

const readDatabase = (path) => new Promise((resolve, reject) => {
  fs.readFile(path, 'utf8', (error, data) => {
    if (error) {
      reject(error);
      return;
    }

    const lines = data.split('\n').map((line) => line.trim()).filter((line) => line !== '');
    const fields = {};
    lines.slice(1).forEach((line) => {
      const values = line.split(',');
      const firstname = values[0];
      const field = values[values.length - 1];
      if (!fields[field]) {
        fields[field] = [];
      }
      fields[field].push(firstname);
    });

    resolve(fields);
  });
});

export default readDatabase;
