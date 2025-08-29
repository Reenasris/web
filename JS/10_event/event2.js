//! Event Listener - is appled in js
//  addEventListener() method 
// e.target = show which element is particularly targetting

//! Event handler - in html part
 //when ever we are using this we cannot give same event in same tag name 
// <div class="card" id="card1" onclick="hello1() onclick="hello2"> not possible

let display =()=>{
    alert("button clicked")
}

let btn2 = document.querySelector(".btn2")
console.log(btn2);

btn2.addEventListener("click",()=>{
    alert("button clicked 2")
})

let hello1=()=>{
    console.log("Iam hello 1");
    
}

let hello2=()=>{
    console.log("Iam hello 2");
    
}

let cards = document.getElementsByClassName("card")
console.log(cards[1]);

cards[1].addEventListener("click",()=>{
    console.log("Ian hello 2");
    
})


cards[2].addEventListener("click",(e)=>{
    console.log(e.type);
    console.log(e.target);
    
    console.log("card 3 clicked");
    
})


//! here we are shifting datas from card 1 and card 2
// there are called mouse event

                                // call back function
cards[1].addEventListener("click",()=>{

    cards[1].innerHTML = cards[0].innerHTML
     cards[0].innerHTML =""

});

cards[0].addEventListener("click",()=>{

    cards[0].innerHTML = cards[1].innerHTML
     cards[1].innerHTML =""

});

let section =  document.querySelector("section")

section.addEventListener("mouseover",()=>{
    section.style.backgroundColor="grey"
})

section.addEventListener("mouseleave",()=>{
    section.style.backgroundColor="rgb(24, 46, 3)"
})


//! keyboard event

let  inp1= document.querySelector("#inp1")

inp1.addEventListener("keypress",()=>{
    console.log("key has press");
    
})


inp1.addEventListener("keyup",(e)=>{
    console.log(e.target.value);

    console.log("key up event occured");

    let output=document.querySelector(".output")
    output.innerHTML=e.target.value
        
})

