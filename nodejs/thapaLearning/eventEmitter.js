// import eventEmitter class
const eventEmitter=require("events");
// create an instance of EventEmitter
const emitter = new eventEmitter();
emitter.on("greet",()=>{
    console.log(`hello Vinod Thapa`);
});

emitter.emit("great");


//You can also pass argument while emitting.

emitter.on("great",(username)=>{
    console.log(`hello ${username}`);
});

emitter.emit("greet","Vinod Thapa","Full Stack dev");

//!but it's best idea to take a single argument as an object.

emitter.on("greet",(arg)=>{
    console.log(`hello ${arg.username}, You are a ${arg.prof}, ri8`);
});

emitter.on("great",{username:"Vinod thapa",prof:"Full stack Dev"});

