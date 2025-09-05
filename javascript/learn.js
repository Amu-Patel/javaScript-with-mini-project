// let fullname=prompt("Enter your Full Name");
// console.log(`@${fullname+fullname.length}`);

//practice ques:1
let marks=[85,97,44,37,76,60];
let sum=0;

for(let i=0; i<marks.length; i++){ ///for(let val of marks)
    sum+=marks[i];
}
let avg;
console.log("average marks of the class "+sum/marks.length);



//practice ques:2
let items=[250,645, 300, 900, 50]
let offer; 
for(let i=0;i<items.length; i++){
    offer=items[i]/10;
    items[i]=items[i]-offer;
    console.log(i+":"+items[i]);
}


///*____________________________________FUNCTION_________________________________*///
function vowels(string){
    let count=0;
    for(let char of string){
        if(char=='a' || char=='e' || char=='i'|| char=='o' || char=='u'){
            count++;
        }
    }
    return count;
}

// arrow function const countVow= (str)=>{ same as above}

let nums=[2,3,4,5,6]; //callback
nums.forEach((num)=>{ ///foreach used for return a number like normally
    console.log(num*num)
}); 


let arr=[67,76,54]

let newArr=arr.map((val)=>{ //map->return new arr or copy of array 
    return val*2;
});

console.log(newArr);

let a=[5,6,2,1,3];

console.log("REDUCE FUNCTION")
const output=a.reduce((prev,curr)=>{
    return prev>curr?prev:curr;
});

console.log(output);

// use of filter function through ques

let mark=[97,64,32,49,99,96,86];

let toppers=mark.filter((val)=>{
    return val>90;
})
console.log(toppers)


let n=prompt("Enter a number");
let ar=[];

for(let i=1; i<=n; i++){
    ar[i-1]=i;
}
console.log(ar);

let s=ar.reduce((res, cur)=>{
    return res+cur;
});
console.log("sum "+s);
let p=ar.reduce((res, cur)=>{
    return res*cur;
});
console.log("product "+p);

///*____________________________________FUNCTION_________________________________*///
//Oops concepts

let data="secret information";
class User{
    constructor(name, email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log("data ", data);
    }
}

let stu1=new User("amisha", "amisha@gmail.com"); ///same we can do for other AudioScheduledSourceNode;