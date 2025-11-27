// let num1=23
// let num2=165

// let str1="sumit"
// let str2="Amit"


// console.log(num1)
// console.log(num2)

// console.log(str1)
// console.log(str2)


// let name="sumit";//global variable

// function MyFunction()
// {
//     let num=23;//local variable



// console.log(name);

// console.log(num);

// }

// MyFunction();




// function func()
// {
//     let no=12;

// console.log(no)
// }

// func();

// let arr=["red",'green','blue0'];
// console.log(arr);


// let obj={

// //     Name:"sumit",
// //     age:"19"
// // };

// // console.log(obj)
// // // let a=19;
// // // console.log(a)


// // let age=12;
// // if(age<18)
// // {
// //     console.log("you can drive")
// // }


// // let i=20;

// // if(i==10)
// // {
// //     if(i<15)
// //     {
// //         console.log("i is smaller than 15")


// //         if (i<12)
// //         {
// //             console.log("i is smalller than 12")
// //         }
// //     }
// // }

// // else {
// //     console.log("i is greater than 15")
// // }


// // let day = 1;

// // let dayName;

// // switch (day) {
// //     case 1:
// //         dayName = "sunday";
// //         console.log(dayName)
// //         break

// //     case 2:
// //         dayName = "Monday";
// //         console.log(dayName)
// //         break;

// //     case 3:
// //         dayName = "wednesday";
// //         console.log(dayName)
// //         break;

// //     default:
// //         dayName = "invalid day";
// //         console.log(dayName)
// // }


// // function checkE(number) {
// //     if (number % 2 !== 0) {
// //         return false;
// //     }
// //     return true;

// // }
// // console.log(checkE(4));
// // console.log(checkE(9));

// // const car={
// //     make:"toyato",
// //     model:"coralla",
// //     year:"2020",

// // };

// // for (let key in car)
// // {
// //     console.log(car[key]);
// // }

// // const a=[1,2,3,5,5,6,7,7];
// // for (const i in a )
// // {
// //  console.log(a[i]);
// // }

// //  const str="sumit";
// //  for(const char of str)
// //  {
// //     console.log (char)
// //  }

// //  const m = new Map([
// //    ['name','sumit',
// //     'role','software developer',
// //     'age',19
// //    ]
// //  ])
// //  for (const [key,value] of m )
// //  {
// //     console.log(`${key}:${value}`);
// //  }

// //  try {
// //     console.log('try')
// //  }
// //  catch(e)
// //  {
// //     console.log('catch')
// //  }

// // finally{
// //     console.log('finally')
// // }

// // try {
// //    throw new Error('yeah ....sorry ')
// //    console.log("sumit laitbar")
// // }
// // catch(e)
// // {
// //     console.log(e);
// // }
// // finally{
// //     console.log("chalega ye")
// // }

// // let obj= {
// //     Name:"sumit",
// //     age:24
// // }
// // obj.age=12;
// // obj.color="red"
// // delete obj.color;
// // console.log(obj)
// // console.log(obj.Name)
// // console.log(obj["age"])


// // let obj1 ={
// //     Name:"sumit"
// // };

// // let obj2 ={
// //     age:23
// // };

// // obj3={
// //     ...obj1,...obj2
// // }
// // console.log(obj3);


// // console.log("Sumit");

// // let boxes = document.getElementsByClassName("box")
// // console.log(boxes)
// // boxes[2].style.backgroundColor="red";



// // inline css in javascript


// // document.getElementById("red").style.backgroundColor = "red";
// //  document.querySelector(".box").style.backgroundColor="green";cons.log(document.querySelectorAll(".box"))

// // console.log(querySelectorAll(".box")).
// // document.querySelectorAll(".box").forEach(b => {
// //     b.style.backgroundColor="green";
// // })



// // document.body.style.backgroundColor= "red";
// // document.body.firstElementChild
// // document.body.firstElementChild.childNodes
// // document.body.firstElementChild.children

// //       function
// // function add(a, b) {
// //     console.log(a + b);

// // }
// // add(2, 3);

// // const add = function (a, b) {
// //     console.log(a + b);
// // }
// // add(2, 3);


// // let add = (a, b) => a + b;
// // console.log(add(3, 2));

// // let sum = (a,n) =>a+n
// // console.log(sum(2,3))



// // function greetUser(username) {
// //     console.log(`Hello ${username}, welcome to GeeksforGeeks`);
// // }
// // greetUser('Admin');



// // ========================Array====================================

// let car = 12
// letcar = 123


// let arr = [];
// console.log(arr);


// let arr2 = [1, 2, 3, 4, 5, 6,];
// console.log(arr2);

// let a = new Array(10, 20, 30, 40);
// console.log(a)

// let ar = ["html", "css", "js"];
// console.log(ar);
// // accessing araay elemnet
// console.log(ar[0]);
// console.log(ar[1]);
// ar[1] = "php";
// console.log(ar);
// // first
// let fst = ar[0];
// console.log("first item:", fst)
// // lats 
// let lst = ar[ar.length - 1];
// console.log("last item:", lst)

// // endinig 
// ar.push("node.js");
// // start
// ar.unshift("web development");
// console.log(ar);

// // removing lats lememnt

// ar.pop();
// console.log(ar);

// // removin first element

// ar.shift();
// console.log(ar);

// let lenth = ar.length;
// console.log("arry length", lenth);

// for (let item of ar) {
//   console.log(item);
// }

// for (let i = 0; i < ar.length; i++) {
//   console.log(ar[i])
// }

// console.log(typeof ar);

// let str = ar.toString();
// console.log(str);

// console.log(ar.join('!'));

// console.log(delete ar.js);
// console.log(ar)
// ar.shift()
// console.log(ar);

// =================string======================

// let st = "sumit";
// console.log(st);

// let s = new String("sumit laitbar");
// console.log(s)

// let s1 = 'sumit'
// let s2 = ` hello ${s1}`;
// console.log(s2)

// let sr = `sumit
//   Amit 
//   raj`;
// console.log(sr);

// console.log(s1.length)

// let c = s1.concat(sr);
// console.log(c);

// let add = (a, b) => a + b;
// console.log(add(3, 2));

// let sum = (a,n) =>a+n
// console.log(sum(2,3))



// function greetUser(username) {
//     console.log(`Hello ${username}, welcome to GeeksforGeeks`);
// }
// greetUser('Admin');



// ========================Array====================================

// let car=12
// letcar=123


// let arr = [];
// console.log(arr);


// let arr2 = [1,2,3,4,5,6,];
// console.log(arr2);




// object and destructuring

const person = {
  Name: "sumit",
  Age: 18,
  city: "Dharashiv"
};


console.log(person.Name);


const { Name, Age, city } = person;
console.log(Name)
console.log(Age)
console.log(city)


// Spread operator


const arr1 = [1, 2, 3, 4, 5];
console.log(...arr1, 6, 7);


// rest operator

function multiply(a, b, ...others) {
  console.log(a, b);
  console.log(others)
}
multiply(1, 2, 3, 4, 5, 6, 87)


// Template Literals

const name = "Sumit";
const age = 18;
console.log(`My name is ${name} and my age is ${age}`)