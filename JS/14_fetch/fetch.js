//!fetch -is used to fetch any api data
//it retunrs promise //we have to handle by original data
 //since we need data we need to convert it into json format

// let fetchedData= fetch("https://fakestoreapi.com/products")

// console.log(fetchedData);

// fetchedData
// .then((data)=>{
//     console.log(data); //promise
// })
// .catch((err)=>{
//     console.log(err);    
    
// })
// console.log(fetchedData);

  let fetchedData = fetch("https://fakestoreapi.com/products")

  console.log(fetchedData)   // promise

  fetchedData
  .then((data)=>{
        console.log(data)    // response


        // ! converting into json 

        let jsondata = data.json()

        console.log(jsondata)   // promise 


        jsondata.then((data)=>{
            console.log(data)   // original data 
        }).catch((err)=>{
            console.log(err)
        })
  })
  .catch((err)=>{
        console.log(err)
  })