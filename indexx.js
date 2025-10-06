// const http=require("http");
// const fs=require("fs");
// const url=require("url");

// const myServer=http.createServer((req,res)=>{
//     const log=`${Date.now()}: New Req Received\n`;
//     fs.appendFile("log.txt", log, (err,data)=>{
//         // res.end("Hello From server again");
//         const myUrl=url.parse(req.url,true);
//         console.log(myUrl);
//         fs.appendFile("log.txt", log, (err,data)=>{
//             switch(myUrl.pathname){
//             case '/': 
//                 res.end("HomePage");
//                 break
//             case '/about': 
//                 const username=myUrl.query.myname;
//                 res.end(`I ${username}`);
//                 break;

//             case "/search":
//                 const search=myUrl.query.search_query;
//                 res.end("Here are your results for "+search);
//             default:
//                 res.end("404 Not found");
//             }
//         })
        
//     });
// });

// myServer.listen(8000,()=> console.log("Server Started!"));

// using express

// const http=require("http");
const express=require("express");

const app=express();

app.get("/",(req,res)=>{
    return res.send("Hello from Home Page");
});

app.get("/about",(req,res)=>{
    return res.send("Hello From about page");
});

// const myServer=http.createServer(app);

app.listen(8000,()=>console.log("Server Started!"));