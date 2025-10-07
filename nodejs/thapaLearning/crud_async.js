const fs=require("fs");
const path=require("path");

const fileName="fsAsync.txt";
const filePath=path.join(__dirname,fileName);

//fs.writeFile(): Writes data to a file, replacing the fike if it already exists.
//! syntax: fs.writeFile(path, data, options, callback);

fs.writeFile(filePath,"this is tge initial data", "utf-8",
    (err)=>{
        if(err) console.error(err);
        else console.log("File has been saved");
    }
);

//fs.readFile(): Reads the contents of a file asynchronously and returns the data as a buffer or string.
//!syntax: fs.readFile(path, options, callback);

fs.writeFile(filePath, "This is the initial data", "utf-8",(err)=>{
    if(err) console.error(err);
    else console.log("File has been saved");
});