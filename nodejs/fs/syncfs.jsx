const fs=require('fs');
const path = require("path");


const fileName="text.txt";
const filePath= path.join(__dirname, fileName);

// const filename="text.txt";

// const writeFile=fs.writeFileSync(
//     filename,
//     "Laern Node js",
//     "utf-8"
// );

// console.log(writeFile);
//console.log(__dirname);

const writeFile=fs.writeFileSync(
    filePath,
    "Learn Node js",
    "utf-8"
);

console.log(writeFile);             //.........Write in File



const readFile=fs.readFileSync(filePath,"utf-8" );
// console.log(readFile.toString());
console.log(readFile);


//*_____________________________________________________
//* fs.appendFileSync(): Appends data to a file. If the file does not exist, it creates the file.
//! syntax: fs.appendFileSync(FilePath, data, options);

//*_____________________________________________________

const appendFile=fs.appendFileSync(
    filePath,
    "\nThis is the updated Data",
    "utf-8"
);

console.log(appendFile);


//*_____________________________________________________
//*Delete File(fs.unlinkSync()): Deletes a file by its path.
//! syntax: fs.unlinkSync(filePath);
//*_____________________________________________________

{/*const fileDetete=fs.unlinkSync(filePath);
console.log(fileDetete);*/}

//*_____________________________________________________
//*Rename file(fs.renameSync): Renames a file from one name to another.
//! syntax: fs.renameSync(oldPath, newPath);
//*_____________________________________________________


const newUpdatedFileName="updatedTest.txt";
const newFilePath=path.join(__dirname,newUpdatedFileName);
const renameFile=fs.renameSync(filePath,newFilePath);
console.log(readFile);