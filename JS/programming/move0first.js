//! move 0 first in an array without sorting

let arr=[1,1,0,1,0,0,1,0,1]

//let ar=[1,0,5,0,0,2,3]

//output=>> [0,0,0,0,1,1,1,1,1]

/*let c=0;
for(let i=0;i<arr.length;i++)
{
    if(arr[i]==0)
        c++;
}
// todo let ar=[]
for(let i=0;i<arr.length;i++)
{
    if(i<c)
    {
        arr[i]=0;
    }
    else{
        arr[i]=1;
    }
}
console.log(arr);
*/

// using swaping :

let i=0
let j=0

while(j<arr.length)
{
    if(arr[j] != 0)
        j++;
    else {
        let t=arr[j]
        arr[j]=arr[i]
        arr[i]=t

        i++;
        j++;
    }
    
}
console.log(arr);

//console.log(ar);


