// //Synchronous:

// console.log("one");
// console.log("two");
// console.log("three")

// //async:

// // function hello(){  m-1
// //     console.log("hello");
// // }
// // setTimeout(hello,4000);

// setTimeout(()=>{ //m-2
//     console.log("hello");
// },4000); //timeout function here 2s=2000ms


// //callback:
// function sum(a,b){
//     console.log(a+b);
// }

// function calc(a,b,sumcallback){
//     sumcallback(a,b);
// }
// calc(1,2,sum);


//promise:
let promise =new Promise((resolve, reject)=>{
    console.log("I am a promise");
    resolve("working");
    // reject("some error occurred");
});


//promise chain:

function asyncFunc(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("some data1");
            resolve("solved");
        },2000);
    })
}

console.log("fetching data1");
let p1=asyncFunc();
p1.then((res)=>{
    console.log(res);
});


//async await:

// function api(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("weather update");
//             resolve(200);
//         },2000);
//     })
// }
// async function getWeatherUpdate() {
//     await api();
// }

// async-await>>promise>>callback
function getData(dataId){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("data", dataId);
            resolve("success");
        },2000);
    });
}

//Async-await
async function getAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
}

//promise chain
getData(1)
.then((res)=>{
    return getData(2);
})
.then((res)=>{
    return getData(3);
})
.then((res)=>{
    console.log(res);
});

//Callback hell
getData(1,()=>{
    console.log("getting data 2...");
    getData(2,()=>{
        console.log("getting data 3...");
        getData(3,()=>{
            console.log("getting data 4...");
            getData(4);
        });
    });
})