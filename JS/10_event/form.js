

let stuform = document.getElementById("stuform")
console.log(stuform);
//                         event name 
stuform.addEventListener("submit",(e)=>{

    e.preventDefault() // helps not to refresh automatically

    let username = document.getElementById("username").value

    let password = document.getElementById("userpass").value

    console.log(username,password); // print in single line

    console.log("submitted");

    document.getElementById("username").value=""
    document.getElementById("userpass").value=""
    
})


