
//DOM - Direct Object Model

/*1. how to target 
2.how to write inside Element
3.css : how to style
4.how to add class
*/

//! how to target elements ( 5 methods )

//! target by id :

let logo = document.getElementById("logo")
console.log(logo);


//! target by the class

let boxes = document.getElementsByClassName("box") 
console.log(boxes);

let secondBox = boxes[1] // using index number to target box 2
console.log(secondBox);


//! target bt tag name

let lists = document.getElementsByTagName("li")
console.log(lists);

let contact = lists[2]
console.log(contact);

let login = document.getElementsByClassName("btn")
console.log(login);
console.log(login[0]); // it will be in array format


//!  document.querySelector()
// by using this we can target only first element, if we want to target next element we need to use index

let logo2= document.querySelector("#logo")
console.log(logo2);

let li = document.querySelector("li")
console.log(li);

let firstbox = document.querySelector(".box")
console.log(firstbox);

let b = document.getElementsByClassName("box")
console.log(b[0]);


//!  

let bb = document.querySelector(".box")
console.log(bb);


//! innerText,  innerHTML

console.log(secondBox.innerText);

console.log(secondBox.innerHTML);

let thirdBox = boxes[2]
console.log(thirdBox);

thirdBox.innerText="Hello"

thirdBox.innerHTML="<h2>Hiiiii</h2>"


//! how to style / how to apply css

let loginbtn = document.querySelector(".btn")
console.log(loginbtn);

loginbtn.style.backgroundColor = "brown"
loginbtn.style.padding = "10px"
loginbtn.style.color = "white"

//! how to add / remove the class

//let section = document.getElementsByTagName("section")
//console.log(section)
//section[0].style.backgroundColor = "#82734dff" 

let section=document.querySelector("section")
console.log(section);

section.classList.add("con2")
console.log((section.classList));

// section.classList.remove("con2")

//! how to create element

let button = document.createElement("button")

button.innerText = "button from JS"

button.style.backgroundColor="rgba(22, 30, 3, 1)"
button.style.color = "white"

//section.after(button)
//section.before(button)
//section.append(button)  inside section but below other tgs
section.prepend(button)  //inside section but above other tgs


let footer = document.createElement("div") // div ia a tag 
footer.classList.add("footer") //footer is a class name ( div.footer)

footer.innerHTML = "<p> footer from JS <p>"
footer.style.backgroundColor="black"
footer.style.color = "white"

section.after(footer)


