//! Array

//array is a linear datastucture where we can store multiple values in continuous manner.
//in javascript we can store b/h homogeneous and heterogeneous data in array.
//we can add or remove in the array
//any modification is mostly done in original array

//!heterogeneous type of array

let arr =[9,"hello",true,undefined,null,()=>{},[3,4,5]]
console.log(arr)

//!some methods in array:-

                                //?how to know the length of array
console.log(arr.length);

                                //?how to access the element from the array
console.log(arr[1])

//! Array Methods in js:
//1* push() --used to modify or used to add any element at the end of the array ,it will return the length of the modified array
//2*pop()   --used to remove the last element from the array and it will return the removed element not length
//3*unshift() --used to add the element at the starting of the array ,return the length of the array
//4*shift() --used to delete the element from the starting of the array ,return the removed element
//5*includes() --used to check whether the data is present or not ,return true or false
//6*indexOf() --returns the index of the eleemnt ,if no element is present then it will return -1
//7*concat() --used to combine two or more than two arrays and it will return one new array
//8*join()   --convert any array into string
//9*reverse() --used to reverse the array . and it will modify the original array and it will be in reverse order
//10*slice(start_ndex,end_index) --used to extract the array  ,it will not modify the original array
//11*splice(startng index,count to delete element)
//  splice(startng index,count to delete ,replace an element)--by using this method we can remove,add,modify the array element. it can take 3 parameters(statindex,deletecount,replacevalue) this method will modify the original array

let students=["rahul","gill","pant"]
//1.push()
students.push("bumrah")
console.log(students);
let a=students.push("bumrah")
console.log(a);

//2.pop()

let players = ["gambir","dhoni","sachin","yuvaraj"]
console.log(players);
players.pop()
let a1=players.pop()
console.log(players);
console.log(a1);

//3.unshift()

let serials =["vani rani","puvepuchudava","saravanan meenakshi"]
console.log(serials);

serials.unshift("chandralekha")
let a2=serials.unshift("chandralekha")

console.log(serials);
console.log(a2);

//4.shift()

let movies=['leo','goat','dj']
movies.shift()
console.log(movies);

//5.includes()

console.log(movies.includes("dj"));
console.log(movies.includes("leo"));

//6.indexOf()

let webSeries=['loki','dark','breaking bad','money heist']
console.log(webSeries.indexOf('dark'));

//7.concat()

let arr2=[10,20,30]
let arr3=[40,50,60]

let combineArr= arr2.concat(arr3)
let combine = arr2.concat(arr3,['hello','hi'])
console.log(combineArr);
console.log(combine);

//8.join()

let charArr=['h','e','l','l','o']

console.log(charArr.join(""));

console.log(charArr.join("&"));

//9.reverse()

let arr4=[1,2,3,4,5,6]
console.log(arr4.reverse());
console.log(arr4);

//10.slice()

let arr5=[10,20,30,40,50]
console.log(arr5.slice(1,2))




//11.splice()
let arr6=[10,20,30,40,50,60,70]
arr6.splice(1,3)
console.log(arr6);

let arr7=[10,20,30,40,50,60,70]
arr7.splice(1,2,100)
console.log(arr7);

let arr8=[10,20,30,40,50,60,70]
arr8.splice(2,0,25)
console.log(arr8);


//! HigherOrder Array method

//! 1.forEach()
//forEeach() is higher order array method, it is used for traversing the array.
//it will take one call back function where it can take 3 parameters(element,index,array)

let numbers=[10,20,30,40,50]
numbers.forEach((ele,index,array)=>{
    console.log(ele,index,array) 
});


let arr9=[]
numbers.forEach((ele)=>{
    //console.log(ele+100)
    arr9.push(ele+100);
    
})
console.log(arr9);


//! 2.map()
//same as forEach but it will also return values
// it is higherorder array method, it is used to traverse the array and we can perform any operation with all the elements
// it can take 3 parameters.
// it will return one new array

let maparr=numbers.map((ele,index,arr)=>{
    //console.log(ele,index,arr);
    return ele + 100
    
})
console.log(maparr);

let users=["virat","rohit","iyer"]
let USERS =users.map((ele)=>{
    return ele.toUpperCase()
})
console.log(USERS);


//! 3.filter()
// it is higher array method it is used to traverse and checkthe condition.
// if the condition is maching then it will return the element.
//it can take 3 parameters.
let nums=[5,10,15,20]

let greater=nums.filter((ele)=>{
    return ele > 10
})
console.log(greater)


//! add all the numbers of array

/*let sum=nums.map((ele)=>{
    sum=sum+ele
})
console.log(sum);*/


//! 4.reduce()
//it is higherorder array method, it is used to reducing the array into sigle  value.
//it can take 4 paaeters(accumulators, element, index, array)

let sum2=nums.reduce((acc,ele)=>{
    return acc+ele
},0)
console.log(sum2);

let multiply=nums.reduce((acc,ele)=>{
    return acc*ele
},1)
console.log(multiply);


//!5. sort()
// this method is used to arrange the array in ascending or descending order.
//it will take two parameters.
//firstpara- secondpara => ascending order
//secondpara - firstpara => descending order
let arr10=[5,1,4,8,2,40]

//? Ascending order
let asc=arr10.sort((x,y)=>{
    return x-y
})
console.log(asc);

//? Descending order
let dsc=arr10.sort((x,y) => y-x)
console.log(dsc);

//! find the elements which is greater than 30 then add 100 with them and then add thoes numbers.

let arr11=[10,20,30,40,50]
//output =>290

let f=arr11.filter((ele)=>{
    return ele>30
})
console.log(f);

let m=f.map((ele)=>{
    return ele+100
})
console.log(m);

let r=m.reduce((acc,ele)=>{
    return acc+ele
})
console.log(r);

// ~~~~~~~~~~~~~~~~~(or)~~~~~~~~~~~~~~~~

let result=arr11.filter((ele)=> ele>30).map((ele)=>ele+100).reduce((acc,ele)=>acc+ele)
console.log(result);








