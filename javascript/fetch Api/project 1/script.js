// let promise=fetch()
const url="https://f-api.ir/api/facts/category/technology";
const fact=document.querySelector(".fact");
const btn=document.querySelector(".btn");


const getFacts=async()=>{
    console.log("getting data...");
    let response=await fetch(url);
    console.log(response);
    let data=await response.json();
    fact.innerText=data.fact;
};


btn.addEventListener("click", getFacts);