const fs=require("fs");
const path=require("path");

const fileName="fsPromises.txt";
const filePath=path.join(__dirname, fileName);

//why .then() and .catch()?
//? .then() ensures clear chaining of multiple asynchronous operations.
//? .catch() centralizes error handling, making it easy to debug and manage failures.

//write using promises.
fs.promises
  .writeFile(filePath,"This is the initial data", "utf-8")
  .then(console.log("File created successfully!"))
  .catch((err)=>console.log(err));

//read
fs.promises
  .readFile(filePath,"utf-8")
  .then((data)=>console.log(data))
  .catch((err)=>console.error("Error reading file:",err))