# NodeJS Basics

## Description
Running JavaScript with Node.js: modules, reading `stdin`, reading a CSV
file synchronously and asynchronously, small HTTP servers with the `http`
module and with Express, and a structured Express app (`full_server`)
written in ES6 and run through `babel-node`.

## Resources
- [Node JS getting started](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
- [Process API doc](https://nodejs.org/api/process.html)
- [Child process](https://nodejs.org/api/child_process.html)
- [Express getting started](https://expressjs.com/en/starter/installing.html)
- [Nodemon documentation](https://github.com/remy/nodemon#nodemon)

## Learning Objectives
By the end of this project, you should be able to explain, without Google:
- How to run JavaScript using Node.js and use its modules
- How to read files with Node.js
- How to use `process` to access command line arguments and the environment
- How to create a small HTTP server with Node.js and with Express
- How to create advanced routes with Express
- How to use ES6 with Node.js through `babel-node`
- How to use Nodemon to develop faster

## Requirements
- All files interpreted on Ubuntu 18.04 LTS using node 12.x.x
- All files end with a new line
- Code uses the `.js` extension
- Tested with Jest (`npm run test`), linted with ESLint
- Numbered task files export with `module.exports`

## Setup
```
npm install
```

## Tasks
| File | Description |
| --- | --- |
| `0-console.js` | `displayMessage` - prints a string to stdout |
| `1-stdin.js` | Asks for a name on stdin, echoes it, prints a closing message on exit |
| `2-read_file.js` | `countStudents` - reads `database.csv` synchronously and reports per field |
| `3-read_file_async.js` | `countStudents` - same report, read asynchronously, returns a Promise |
| `4-http.js` | `http` server on port 1245 answering `Hello Holberton School!` |
| `5-http.js` | `http` server with `/` and `/students` (database passed as an argument) |
| `6-http_express.js` | Express server answering `/` |
| `7-http_express.js` | Express server with `/` and `/students` |
| `full_server/` | Express app split into `utils`, controllers, routes, and `server.js` |

## Usage
```
node 5-http.js database.csv
node 7-http_express.js database.csv
npm run dev
curl localhost:1245/students/CS
```
