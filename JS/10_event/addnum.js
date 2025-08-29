let form = document.querySelector("form")

//console.log(form);

form.addEventListener("submit",(e)=>{

     e.preventDefault() // helps not to refresh automatically

    let num1 = parseInt(document.getElementById("num1").value)
    let num2 = parseInt(document.getElementById("num2").value)

    console.log(num1+num2)

    let output = document.querySelector(".outer")
    output.innerHTML=`<h2>The addition of ${num1} and ${num2} is ${num1+num2}</h2>`

    console.log("Added");

    
})


let select = document.querySelector("select")
//console.log(select);

select.addEventListener("change",(e)=>{

    let color = e.target.value
    console.log(color);

    let outer= document.querySelector(".outer")

    outer.style.backgroundColor = color
    
})
