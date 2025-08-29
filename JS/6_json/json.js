
//todo JSON --> Javascript Object Notation
//it is one formt used to store data in key value pair.


let ob={
    sname:"Reena",
    age:21,
    phno:9999999999
}
console.log(ob);

//! 1. json.stringify()
// it is used to convert any js object into json
// type os json object is string

let jsonData=JSON.stringify(ob)
console.log(jsonData);
console.log(typeof jsonData);


//! 2. json.parse()
//it is used to convert any json into javascript  object

let jsonData1=JSON.parse(jsonData)

console.log(jsonData1);
console.log(typeof jsonData1);

//!NOTES--------------------------------------------------------------
//JSON (Javascrpt Object Notation) is a lightweight dat-interchange format that is easy for humans to read and write , and easy for machines to parse and generate.

a//!dvantages of json:-
/*===================
1.Human-Readable:
JSON 's structure is easy developers to understand and write.*/

//!2.Lightweight:
/*===================
JSON is a minimal format that reduce the size of the data being transmitted */

//!3.Language-Independent :
/*========================
JSON can be used with many programming languages,includng JavaScript,Python,Java,etc.*/

