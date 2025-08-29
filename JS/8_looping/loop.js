

let arr= ['html','css','js','react','node','express','mongodb']

//! for in loop
// it wil give index

for(let i in arr)
{
    console.log(i, arr[i]);
    
}

//! for of loop
// it will give all the elements

for(let ele of arr)
{
    console.log(ele);
    
}


let ob={
    ob_name:"pen",
    price:20,
    color:"red"
}

//! for in loop in object ✔️
// it will give key

for(let key in ob)
{
    console.log(key,":",ob[key]);
    
}

//! for of loop is not possible in object ❌
/*for(let ele of ob)
{
    console.log(ele);
    
}*/

//! array of object traversing

const users = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35 }
];

users.map((ele)=>{
    console.log(ele.name.toUpperCase());
    console.log(ele.age);
    console.log("-------------");
    
})

//! alert 
// it will pop up in screen 

alert("hiiiiiiii");

let addnum= () =>{
    let a= parseInt(prompt("Enter first number"))   // by default prompt will take in string to covert strint to int we use parseInt
    let b= parseInt(prompt("Enter second number"))
    alert(a+b)
}
addnum()