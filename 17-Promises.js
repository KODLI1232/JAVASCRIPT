// Promise - JavaScript object that handles async operations

// it has 3 states  : 1.pending
//                    2.resolved
//                    3.rejected

// Syntax : new Promise((resolve,reject)=>{
//          async task
//          resolve(result)=if successful
//          reh=ject(error)- if failed    

//    });

// Methods :
//   .then()  -> success
//   .catch() -> error
//   .finally() ->always runs (after then or catch)

// Example flow:
// prepareFood()-> eatFood() -> goToSchool()

// Synchronous operations

/*

let a = 10;
    b=20;
    let result=a+b;
    console.log(result);
*/

// asynchronous operations

/*

setTimeout(()=>{
console.log('KSK');
},3000);

console.log("TSK");

*/

/*
function prepareFood(next){
    setTimeout(()=>{
        console.log("Food is Prepared");
        next();
    },3000);
}

function eatFood(next){
    setTimeout(()=>{
        console.log("Food is eaten");
        next();
    },2000);
}

function goToSchool(){
    setTimeout(()=>{
        console.log("Went to School");
    },1500);
}
// nested callback - used to execute function in synchrous wise.

prepareFood(()=>{
    eatFood(()=>{
        goToSchool();
    });
});

*/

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

prepareFood()
    .then((value)=>{
        console.log(value);
        return eatFood();

    })
        .then((value)=>{
            console.log(value);
            return goToSchool();

    })
        .then((value)=>{
        console.log(value);
        console.log('All promises resolved');

}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("All promises are resolved or rejected");
});