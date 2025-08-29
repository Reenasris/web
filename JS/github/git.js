
let main = document.querySelector("main")
let getData = async()=>{

    try{
        let res=await fetch("https://api.github.com/users")
        let data=await res.json()

        console.log(data);

        data.map((ele)=>{
            let div=document.createElement("div")
            div.classList.add("card")
            console.log(ele);

            div.innerHTML= `<img src=${ele.avatar_url}>
                            <h3>${ele.login}</h3>
                            <h3 id="view">View Profile</h3>`

            main.append(div)
            
        })

    }
    catch(err){
        console.log(err);
        
    }
}
getData();



// to search

/*let get = async(given)=>{

    let res=await fetch("https://api.github.com/users")
    let data=await res.json()

    data.map((ele)=>{
            let div=document.createElement("div")
            div.classList.add("card")
            console.log(ele);

            div.innerHTML= `<img src=${ele.avatar_url}>
                            <h3>${ele.login}</h3>
                            <h3 id="view">View Profile</h3>`

            main.append(div)

            console.log(data);
            
        })
    
}
get();

let search = document.querySelector("input")

search.addEventListener("click",()=>{
    let name = document.querySelector("input").value

    getData(name);
})*/


let ol =  document.querySelector("ol")

let product = []

let display =(data)=>{
    data.map((ele)=>{
        let li = document.createElement("li")
        li.innerText= ele.title
    })
}

let fetchdata 

let search =  document.querySelector("button")

search.addEventListener("click",()=>{

    let value=document.querySelector("input").value.toLowerCase()
    console.log(value);

    let filterproduct = products.filter()
    
})