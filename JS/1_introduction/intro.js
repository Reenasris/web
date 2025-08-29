/**mymethod
* ? hai
* ! hai
* * hai
* todo hai
* @param hai
*/

console.log("I am external javascript");

// How many ways we can declare variable?

/*3 keywords to declare variable 
    *let    - re-declaration not possible , others possible
    *var    - re-declaration is possible
    *const  - declaration and initailization should be done in sme line otherwise show error
*/

// ! 1.let 

let myname          // variable declared
myname="virat"      // variable initialized

let myage=35        // both

console.log(myname);
console.log(myage);

// ! 2.vzr 

var phno=9999999999
var city="chennai"

console.log(phno);
console.log(city);

// ! 3.const

const aadharno=123456789
console.log(aadharno);

//! DataTypes (primitive)
// we find dadatype by usting typeof operator
/*
1.number
2. String
3.boolean (t/f)
4. undefined - any variable that is declared but not initialized . type of undefined is also undefined
5. null - type of null is object
6. bigint - prefixed with n
*/

//?number
let eid=2112
let salaray=10000.502

//todo typeof operator is used to know the datatypes of the variable.

console.log(eid);
console.log(typeof eid);

//? String - 3 ways

let emp1="reena"
let emp2='swetha'
let emp3=`divya`  //todo backtick

console.log(typeof emp1);
console.log(typeof emp2);
console.log(typeof emp3);


//?3.boolean

let ismarried=false
console.log(typeof ismarried);


//?4. undefined

let empphno
console.log(empphno);
console.log(typeof empphno);


//? 5.null

let empsal=null
console.log(empsal);
console.log(typeof empsal);


//? 6.bigint

let count=123n
console.log(count);
console.log(typeof count);

// ! non-primitive datatypes
/*
    *array
    *function
    *object

~> in javascript we can give both homogeous and heterogeneous data
~> 
todo->  let has local scope, but var has global scope
*/

//? Array

let arr=[10,"ree",true,undefined,[10,20]]
console.log(arr);
console.log(typeof arr); 


//? 2.function

function display(){
    console.log(" I am display function");
    
}
display()


//? 3.object

let student={
    sname:"Reena",
    age:20,
    address:"Chennai"
}

console.log(student);


//! variable hoisting

// if we are accessing any variable before its declaration, and the variable has declared by var keyword then this declaration part will be moving to the top and it will give output as undefined. it is called variable hoisting.
// variable hoisting is possible for only var keyword for let and const.

//eg:
console.log(a);
var a=30;   //output=> undefined


if(true)
{
    let b=20
    const c=30
    var d=40
    console.log("insife if block");
    console.log(a);
    console.log(c);
    console.log(d);  
}

console.log("outside if block");
//console.log(a);
//console.log(c);
//console.log(d); 

