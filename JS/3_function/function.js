//   cd .\3_function\
console.log("function in js");

//! how to create function
function dispaly(){
    console.log("I am displaying function");
    
}
dispaly()

//! function without parameter
function add()
{
    let a=10
    let b=20
    console.log(`the addition of ${a} and ${b} is ${a+b} `); 
}
add()

//! function with parameter
function addition(a,b)
{
    console.log(`the addition of ${a} and ${b} is ${a+b} `); 
}
addition(100,45)
addition(55,45)

//! function with return
function multiply(a,b)
{
    return a*b;
}
let res=multiply(10,3)
console.log(res);

console.log(multiply(100,45));

//! swaping of two numbers by using function
function swap(n1,n2)
{
    console.log("Before swaping");
    console.log(`${n1} ${n2}`);
    let temp=n1
    n1=n2;
    n2=temp
    console.log("After swaping");
    console.log(`${n1} ${n2}`);
}swap(10,20)

//! 2.Annonymous Function
//function that does not have any name

//todo ERROR
/*function()
{
    console.log("hello");   //no output becz of not calling
    
}*/


//! 3.function with expression

let hell=function()
{
    console.log("hello hiiiii!"); 
}
hell()


//! ODD or EVEN
let oe=function(a)
{
    if(a%2==1)
        console.log(`${a} is a odd`);
    else
        console.log(`${a} is a even`);
}
oe(9)
oe(56)

//! 4. Arrow function:
let sub =(a,b)=>
{
    return a-b
}
let res2=sub(10,20)
console.log(res2);


let pow=1;
let power=(b,e)=>
{ 
   for(let i=1;i<=e;i++)
    {
        pow = pow * b;
    } 
}
power(2,5)
console.log(pow);



//! 5.Nested function
// one function inside another function

let outer=()=>
{
    console.log("Iam outer function");
    let inner=()=>
    {
        console.log("Iam inner function");
        
    }
    inner() 
}
outer()


//! Lexical Scooping :
//in nested function, inner function can access all the properties of the outer function but the outer function can't access the properties if the inner function, it is calles lexical function.

let parent=()=>{
    let a=10
    let child=()=>{
        let b=20

        console.log(`the value of a is ${a}`);
        console.log(`the value of b is ${b}`);
        
    }
    ///console.log(b); //todo ERROR
    child()
}
parent()

//!6.  Higher order function:
//any function that takes another function as parameter is called higher order function
// the function is sent to  the higher-order function as parameter is called //! call-back function

//? higher order function
//----------------------------
let hi=()=>{   
    console.log("Iam hi function..."); 
     console.log(" ");
}

let hello=(a)=>{
    console.log("Iam hello function...");
    a()
    
}
hello(hi)

//?call back unction
//---------------------
hello( ()=>{
    console.log("Iam callback function");
});


//! 7. IIFE (immediate invoke function expression)
// ";" is mandatory for above code

( function(a,b)
    {
        console.log("IIFE")
        console.log(a+b);
    }
)(10,20)



let cal=(q,p)=>q*p
let amount=cal(10,20)
console.log(amount);



