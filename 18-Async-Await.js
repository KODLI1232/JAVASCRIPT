// Async / Await - This are the key words used to write asynchronous code in a synchronous manner.

//         Async - makes a function to return a promise
//         Await - makes an async function to wait for a promise

// Allows you to write asynchronous code in a synchronous manner
// Async doesn't have resolve or reject parameters
// Everything after Await is placed in an event queue


function prepareFood(){
    let isFoodReady=true;

    return new Promise((resolve , reject)=>{
    setTimeout(()=>{
        if(isFoodReady){
            resolve("Food is Prepared");
        }else{
            reject('Failed to prepare food');
        }
     },3000);
    });
}

function eatFood(){
    let isFoodEaten=false;
    return new Promise((resolve,reject)=>{
        
        setTimeout(()=>{
            if(isFoodEaten){
            resolve("Food is eaten");
           }else{
            reject("Didn't eat the food");
           }
    },2000);
    });
}

function goToSchool(){
    let isSchoolOpen=true;

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(isSchoolOpen){
                resolve("Went to School");
            }else{
                reject("School isn't open");
            }
     },1500);
    });
}


async function asyncAwait() {
    try{

    const food = await prepareFood();
    console.log(food);

    const eat = await eatFood();
    console.log(eat);

    const school = await goToSchool();
    console.log(school);

    }catch(error){
        console.error(error);
    }
}
asyncAwait();