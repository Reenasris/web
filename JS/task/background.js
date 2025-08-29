

let outer = document.querySelector(".outer")

let changeB = (color) =>{
    //alert(color)
    outer.style.backgroundColor = color
}

let changeT = () =>{
    // here if colore is present it will chane to next color else it will not chane color
    outer.classList.toggle("dark")
    //outer.style.backgroundColor="white"
}

/*
todo but in this , if we first changed any colors and then try to change the theme it will not change because of ~~~ inline css ~~~ because in changeT functon we are adding one class ("dark")  
*/

