//     console.log("Hello two in 2 seconds")

//   },2000)

//   console.log(promise)



//   let p1=new Promise ((resolve,reject) => {

//     console.log("promise is pending")
//     setTimeout(() => {
//         // console.log("i am a promise and i am resolve")
//         resolve(true)
//         // reject(new Error("i am a error"))
//     }, 5000);
//   })

// let p2 = new Promise((resolve, reject) => {

//     console.log("promise is pending")
//     setTimeout(() => {
//         // console.log("i am a promise and i am rejected")
//         // resolve(true)
//         reject(new Error("i am a error"))
//     }, 5000);
// })
// p1.then((value) =>{
//     console.log(value)
// })

// p2.catch((error)=> {
// console.log("Some error occured in p2")
// })
// console.log(p1);
// console.log(p2);


const mypromise= new Promise((resolve,reject) => {
  let success=false;
  if(success)
  {
    resolve("Data mil gaya");
  }
  else{
    reject("Error aa gaya");
  }
})

mypromise