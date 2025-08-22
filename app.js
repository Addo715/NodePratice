const fs = require('fs');

// fs.writeFileSync('example.txt', 'Hello, this is my file content!');
// console.log('Successful');

// const data=fs.readFileSync("output.txt", 'utf8')
// console.log(data)

// fs.mkdirSync("NewData")
// console.log("Successful")

// fs.mkdirSync("Data")
// console.log("Successful")

// const file = fs.readFileSync('./')
// console.log("NewData", "file")

// fs.rmdirSync("NewData")
// console.log("okay")

// fs.renameSync('Data', "newData")
// console.log("working")

const stats = fs.statSync('/')
console.log("Directory Status",stats)
