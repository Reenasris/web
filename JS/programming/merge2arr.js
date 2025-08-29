//! Merge two sorted array

let a=[10,2,31,4,5]
let b=[6,72,8]

let i=0
let j=0
let c=[]

while(i<a.length && j<b.length)
{
    if(a[i]<b[j])
    {
        c.push(a[i])
        i++
    }
    else{
        c.push(b[j])
        j++
    }
}
while(i<a.length)
{
    c.push(a[i])
    i++
}
while(j<b.length)
{
    c.push(b[j])
    j++
}
console.log(c);


