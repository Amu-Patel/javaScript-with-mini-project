const fs=require("fs");


//--------------------{check cpu size in Node.js}------------------
const os=require("os");
console.log(os.cpus().length);

//--------------------{write file in Node.js}------------------
//sync...means blocking request
fs.writeFileSync("./test.txt","Hello World");

//Async...means non-blocking request
fs.writeFile("./test.txt","Hello World Async",(err)=>{});

//--------------------{read file in Node.js}------------------
//sync...
const result=fs.readFileSync("./contacts.txt","utf-8")
console.log(result);

//Async
fs.readFile("./contacts.txt","utf-8",(err,result)=>{
    if(err){
        console.log("error",err);
    }else{
        console.log(result);
    }
});


//--------------------{append file in Node.js}------------------

fs.appendFileSync("./test.txt",new Date().getDate().toLocaleString());


//--------------------{copy file in Node.js}---------------------
fs.cpSync(".test.txt","./copy.txt");

//--------------------{delete file in Node.js}------------------
fs.unlinkSync("./copy.txt");