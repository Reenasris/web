

let getData = async(city)=>{

    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=59e830ab08ab0302f2cbb62e4f648b85&units=metric`)

    //console.log(res); 

    let data = await res.json()


    let location = document.querySelector(".location")
    location.innerText = data.name

    //document.querySelector(".minTemp").innerText = data.name.temp_min

    let temp = document.querySelector(".temp")
    temp.innerText = data.main.temp

     console.log(data);

    
}

getData("chennai");

let search = document.querySelector("button")

search.addEventListener("click",()=>{

    let cityname = document.querySelector("input").value

    getData(cityname);
})

