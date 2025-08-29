
console.log("hiiii");

let increment = document.getElementById("increment")
let decrement = document.getElementById("decrement")
let reset= document.getElementById("reset")

let count=0;

increment.addEventListener("click",()=>{
    count++;
    console.log("incremented");
    document.querySelector("h2").innerHTML=`count:${count}`
})

decrement.addEventListener("click",()=>{
    count--;
    console.log("decremented");
    document.querySelector("h2").innerHTML=`count:${count}`
})

reset.addEventListener("click",()=>{
    console.log("reseted");
    count=0;
    document.querySelector("h2").innerHTML=`count:${0}`
})

