const fs = require('fs');

function countStudents(path) {
  let data;
  try {
    data = fs.readFileSync(path, 'utf8');
  } catch (error) {
    throw new Error('Cannot load the database');
  }

  const lines = data.split('\n').map((line) => line.trim()).filter((line) => line !== '');
  const students = lines.slice(1);
  console.log(`Number of students: ${students.length}`);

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
    console.log(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
  });
}

module.exports = countStudents;
