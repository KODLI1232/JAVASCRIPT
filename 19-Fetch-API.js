// Fetch API - a modern way in javascript to get or post data between browser and server

// Frontend   <- Fetch API -> Server / Backend / Dtabase

// GET POST
// return promise
// use .then() .catch or async / await
//convert response to json

// fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => console.log(data));

// inorder to fetch a specific data or item we have make 1 change in the api
// i.e., https://fakestoreapi.com/products/1     // here 1 is the first product

// fetch('https://fakestoreapi.com/products/1')
//   .then(response => response.json())
//   .then(data => console.log(data));

// if we want any details of the product 
// we need to use .then(data => console.log(data.title));

// fetch('https://fakestoreapi.com/products/1')
//   .then(response => response.json())
//   .then(data => console.log(data.price));

// to catch error

// fetch('https://fakestoreapi.com/products/21')
//   .then(response => response.json())
//   .then(data => console.log(data.price))
//   .catch((err)=>console.log(err));


async function fetchAPI(){

    try {

        let response = await fetch('https://fakestoreapi.com/products/1');
        let data = await response.json();
        console.log(data);
        
        } catch (err) {
        console.log(err);
    }
}

fetchAPI();