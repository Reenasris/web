


let now = new Date() //Fri Aug 01 2025 13:01:09 GMT+0530 (India Standard Time)

console.log(now);

console.log("Hour: ",now.getHours());
console.log("Minutes: ",now.getMinutes());
console.log("second: :",now.getSeconds());
console.log(now.getDate());
console.log(now.getFullYear());
console.log(now.getMonth());

let days = ['sun','mon','tue','wed','thu','fri','sat']

console.log(days[now.getDay()]);

let months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

console.log(months[now.getMonth()]);

console.log(now.toDateString());
console.log(now.toLocaleTimeString());
console.log(now.toLocaleString());

/*let x =setInterval(()=>{

let time = document.querySelector(".inner")
console.log(time);

    let t=now.toLocaleTimeString()
    time.innerHTML=`<h1> ${t}</h1>`

}*/



//! Math object

console.log(Math.sqrt(16));

console.log(Math.pow(5,2));

console.log(Math.ceil(9.6));
console.log(Math.ceil(9.2));

console.log(Math.floor(9.6));
console.log(Math.floor(9.3));

console.log(Math.round(9.6));
console.log(Math.round(9.3));

console.log(Math.min(2,3));
console.log(Math.max(1,2,8));

console.log(Math.floor(Math.random() * 10));

















