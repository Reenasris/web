//! check which number has no duplicate?
//output => 4

let arr=[1,2,3,3,1,4,2]
let c=0;
for(let i=0;i<arr.length-1;i++)
{
    c=0
    for(let j=0;j<arr.length;j++)
    {
        if(arr[i]==arr[j])
        {
            c++;
        }
    }
    if(c==1)
    {
        console.log(arr[i]);
    }
}
/*
XOR
 ________
| 0^0 =0 |
| 0^1 =1 |
| 1^0 =1 |
| 1^1 =0 |
|________|
*/

let ans=0
for(let i=0;i<arr.length;i++)
{
    ans=ans^arr[i]
}
console.log(ans);
