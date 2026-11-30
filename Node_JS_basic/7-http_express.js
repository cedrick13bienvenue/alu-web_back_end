const express = require('express');
const fs = require('fs');

function countStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (error, data) => {
      if (error) {
        reject(new Error('Cannot load the database'));
        return;
      }

      const lines = data.split('\n').map((line) => line.trim()).filter((line) => line !== '');
      const students = lines.slice(1);
      const output = [`Number of students: ${students.length}`];

      const fields = {};
      students.forEach((line) => {
        const values = line.split(',');
        const firstname = values[0];
        const field = values[values.length - 1];
        if (!fields[field]) {
          fields[field] = [];
        }
        fields[field].push(firstname);
      });

      Object.keys(fields).forEach((field) => {
        const names = fields[field];
        output.push(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
      });

      resolve(output.join('\n'));
    });
  });
}

const app = express();

app.get('/', (req, res) => {
  res.type('text/plain');
  res.send('Hello Holberton School!');
});

app.get('/students', (req, res) => {
  const header = 'This is the list of our students';
  res.type('text/plain');
  countStudents(process.argv[2])
    .then((report) => {
      res.send(`${header}\n${report}`);
    })
    .catch((error) => {
      res.send(`${header}\n${error.message}`);
    });
});

app.listen(1245);

module.exports = app;
