//! right rotataion array by 1 position
let arr=[10,20,30,40,50,60]

let copy=arr[arr.length-1]
for(let i=arr.length-1;i>=0;i--)
{
    arr[i]=arr[i-1]
}
arr[0]=copy
console.log(arr);