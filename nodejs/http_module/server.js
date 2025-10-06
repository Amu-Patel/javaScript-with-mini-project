const http=require("http");


const server=http.createServer((req,res)=>{
    if(req.url==="/"){
        res.write("hello world");
        res.end();
    }

    if(req.url==="/source-code"){
        res.write("Source page");
        res.end();
    }

    if(req.url==="/contact"){
        res.write("contact us");
        res.end();
    }
});


const PORT=3000;
server.lister(PORT,()=>{
    console.log(` Listening on PORT ${PORT}`);
});