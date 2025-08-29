//! check whether the given array is sorted and rotated ?

/*
[5,6,1,2,3,4] sorted & rotated  ✔️
[13,10,11,12] sorted & rotated  ✔️
[5,6,7,8]     sorted            ❌
[1,4,6,5,7]                     ❌
*/


let isSortedRotated = (arr)=>{
let c=0;
for(let i=1;i<arr.length;i++)
{
    if(arr[i-1]>arr[i])
        c++
}

if(arr[arr.length-1]>arr[0])
    c++

if(c==1)
    console.log("✔️");
else
    console.log("❌");
} 

let a=[5,6,1,2,3,4]
let b=[13,10,11,12]
let c=[5,6,7,8] 

isSortedRotated(a)
isSortedRotated(b)
isSortedRotated(c)


