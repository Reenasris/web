


console.log("timing function");

console.log("start");


let display =()=>{
    console.log("Iam display function....");
    
}
//display()

//! setImeOut - will execute after some specific time
// will execute only ome time

setTimeout(display,5000) // will ececute after 5 sec

setTimeout(()=>{
    console.log("Happy Birthday 💗");
    
},4000) // will execte after 4 secs


//!  setInterval - will execte againd and again

/*setInterval(()=>{
    console.log("🐳😶🐳");
    
},1000)*/

//! claearInterval - how to stop above 
// create variable and clear

let x =setInterval(()=>{
    console.log("🐳😶🐳");
    
},1000)

clearInterval(x);

let sorry =()=>{
    console.log("Iam sorry ...🙏🙏🙏 ");
}

let interval = setInterval(sorry,2000)

clearInterval(interval)

console.log("end");


