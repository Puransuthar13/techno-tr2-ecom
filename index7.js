// console.log("Hello");

// alert("hay, who are you");

// console.log(prompt("enter your name"));

// console.log(confirm("Are you gay"));

// var firstname = "Puran";
// console.log(firstname);

// var _lastname = "Suthar";
// console.log(_lastname);

// const $pop = 108;
// console.log($pop);

// let a = 10;
// let b = 10;
// console.log(a + b);

// snake case -- first_name / FIRST_NAME
// camel case -- firstName
// pascle case -- FirstName

////////////////////////////// datatypes ////////////////////////////////////////
// primitive types = number , string , boolean , undefined , null , symbol
// ref types = array , object , date

// let aa=986;
// console.log(typeof aa);

// let bigNum = 10n;
// console.log(bigNum + 10n);

// let bigNum = 10n;
// let num = BigInt(10);
// console.log(typeof num);
// console.log(bigNum + num);

// let str = "hello";
// console.log(typeof str);

// let str2 = "puran";
// let str3 = "suthar";

// console.log(str2 + str3);

// console.log("hello, my name is",str2,str3);

// let str5 = `puran${str2} ${str3}`;
// console.log(str5);

// let first = true;
// console.log(typeof true);

// let firstvar = undefined;
// console.log(typeof firstvar);

// let secondvar = null;
// console.log(typeof secondvar);

// let thirdvar = Symbol("id1");
// let fourthvar = Symbol("id2");
// console.log(thirdvar == fourthvar);

// ref types = array , object , date

// let array = [10,20,"puran",30,true,false,null,[-15,52,[]]];
// console.log(array[array.length-1]);
// console.log(typeof array);
// console.log(Array.isArray(array))

// objects
// let person = {
//     firstname : "puran",
//     "lastname" : "suthar",
//     address : "pali",
//     age : 20
// }

// console.log(person["firstname"]);

// date

// let date = new Date();
// console.log(date)

///////////////////////////// operators /////////////////////////////////////
// =,-,*,/,%,**
// = , += , -= , *= , /= , %= , **=
// == , === , != , !== , < , > , <= , >=
// && , || , !
// & , | , ~ , << , >> , ^

// let x = 10;
// let y = 5;

// console.log("addition is :",x+y);
// console.log("subtraction is :",x-y);
// console.log("multiplication is :",x*y);
// console.log("division is :",x/y);
// console.log("reminder is :",x%y);
// console.log("x**y is :",x**y);

// let a = 100;
// a += 10;
// a *= 10;
// a /= 10;
// console.log(a);

// let x = 10;
// let y = 5;
// console.log(x == y);
// console.log(x === y);
// console.log(x != y);
// console.log(x !== y);
// console.log(x < y);
// console.log(x > y);
// console.log(x <= y);
// console.log(x >= y);

// console.log(10 || 0)

// console.log(-10 || "");

// let num1 = 10;
// let num2 = 0;
// let num3 = 20;
// console.log(num1 && num3);
// console.log(num2 || num3);
// console.log(num1 || num2);
// console.log(num2 && num3);

// let str1 = "hello";
// let str2 = "";
// let num1 = 42;

// console.log(str1 && num1);
// console.log(str2 || num1);
// console.log(str1 || str2);
// console.log(num1 && num1);

// let x = 1;
// let y = 2;
// console.log(x | y)

// let read = 1;
// let write = 2;
// let exexute = 3;

// let permission = read | write;
// console.log(permission & exexute)

// let x = 1;
// let y = 6;

// console.log(x ^ y);
// console.log(~x);
// console.log(x >> 1);

////////////////////////////////// control flow /////////////////////////////////
// if , else , switch case , for loop , while , do while

/*let number = 90;

if(number > 90)
{
    console.log("grade : A")
}
else if(number >= 75)
{
    console.log("grade : B")
}
else if(number > 50)
{
    console.log("grade : C")
}
else
{
    console.log("grade : F")
}*/

// let number = 55;
// number > 90 ? console.log("grade: A") : number > 75 ? console.log("grade : B") : number > 50 ? console.log("grade: C") : console.log("FAIL");

// let role = "admin";
// if (role === "admin") {
//     console.log("Hello boss, welcome back!")
// }

// role === "admin" &&  console.log("Hello boss, welcome back!")

// -----------switch case

// let day = 1;

// switch (day) {
//     case 1:
//         console.log("monday");
//         break;
//     case 2:
//         console.log("tuesday");
//         break;
//     case 3:
//         console.log("wednesday");
//         break;
//     case 4:
//         console.log("thursday");
//         break;
//     case 5:
//         console.log("friday");
//         break;
//     case 6:
//         console.log("saturday");
//         break;
//     case 7:
//         console.log("sunday");
//         break;
// }

//-----------------------------------------lopps

// for (let i = 0; i < 10; i++) {
//     console.log(i)
// }

// let arr = [10, 20, 30, 40, 50, true, false, "puran", [100, 200, 300]];

// console.log(arr[arr.length - 1][arr[arr.length - 1].length - 1][arr[arr.length - 1][arr[arr.length - 1].length - 1].length - 1])

// let arr = [10,20,30,40,50,60];
// arr[6]=70;
// console.log(arr)
// for(let i=0 ; i<arr.length ; i++)
// {
//     console.log(arr[i]**2)
// }


// for( let i=arr.length; i > 3; i--)
// {
//     arr[i]=arr[i-1];
// }

// arr[3]=70;
// console.log(arr)

/////////////////////functions

// function func1()
// {
//     console.log("func1 is called");
// }

// function sum(a,b){
//     console.log(a+b);
// }
// sum(100,200);

// function sqarr(arr){
//     let sqauredarr=[];
//     for(let i=0; i < arr.length ;i++)
//     {

//     }
// }

// let arr = [10, 20, 30, 40, 50, 60, 70]

// for(let i in arr){
//     console.log(arr[i]**2)
// }

// for(let element of arr){
//     console.log(element)
// }

// let obj = {
//     firstname : "Puran",
//     lastname : "Suthar",
//     address : "Pali",
//     gender : "Male"
// }
// let keys = Object.keys(obj);
// console.log(keys);
// for(let i = 0; i < keys.length; i++)
// {
//     console.log(obj[keys[i]])
// }

// for(let key in obj)
// {
//     console.log(obj[key]);
// }

// let number = 0;
// while(number<10)
// {
//     console.log(number);
//     number++;
// }

// let number = 0;
// do{
//     console.log(number)
//     number++;
// }while(number<5)

////////////////////////-----array mathods
//push, pop, shift, concat, unshift, map, filter, includes, indexOf, every,
//some, find, flat, sort, slice, reduce, join, reverse, lastIndexOf, forEach 

// let arr =[10,20,30,40,50,60,70];
//------- push
// let result = arr.push("puran");
// console.log(arr)
// console.log(result);

//-------pop
// let result = arr.pop();
// console.log(arr)
// console.log(result)

// -------shift, unshift
// arr.unshift("puran");
// console.log(arr)
// arr.shift();
// console.log(arr)

// let result = arr.slice(2,4);
// console.log(arr)
// console.log(result)


// let arr =[10,20,30,40,50,60,70];
// arr.splice(3,0,"puran","suthar");
// console.log(arr)

// let arr1 = [10,20,30]
// let arr2 = [40,50,60]

// let newarr = arr1.concat(arr2);
// console.log(newarr)

////////////////////////////////// function rs(str){
//////////////////////////////////     let r='';
//////////////////////////////////     for(let i=str.length-1;i>=0;i--){
//////////////////////////////////         r += str[i];
//////////////////////////////////     }
//////////////////////////////////     console.log(r);
////////////////////////////////// }
////////////////////////////////// rs("hello");

// let arr = [10,20,30,40,50];
// let r = arr.includes(200);
// console.log(r)

// let arr = [10,20,30,40,50];
// let r = arr.indexOf(40);
// console.log(r)

// let arr = [10,20.40,30,50,40];
// let r = arr.indexOf(40);
// console.log(r)

// let arr = [10,20,30,40,50];
// let r = arr.reverse();
// console.log(r)

// let arr = [10,20,30,40,50];

// let r = arr.join("-");
// console.log(r)

// let arr = [10,20,30,40,[true,false,"puran",[20,50,40,80,60,]]];
// let r = arr.flat(2);
// console.log(r)

// let date = "13-03-2005";

// let newarr = date.split("-");
// console.log(newarr)

// let newdate = date.join("/");
// console.log(newdate)

// function func1(){
//     console.log("function 1 is calling")
//     return 10;
// }
// function func2(callback){
//     callback();
//     console.log("function 2 is called")
// }

// func2(func1);

// let arr = [10,20,30,40,50,60];

// let r = arr.map((item)=>{
//     return item>30;
// });

// console.log(r)

// let arr = [251,2165,846,59,7,32,5,46,65,624,646,23]
// let r = arr.filter((item)=>{
//     return item%2===0;
// })

// console.log(r)

// let arr = [10,20,30,40,50];

// let r = arr.reduce((acc,curr)=>{
//     return acc+curr;
// },1000);
// console.log(r)

// let arr = [202,65,546,21,30,0,12,547,87,6];

// let r = arr.sort((a,b)=>a-b);
// console.log(r)

// const sum = a=>a**2;

// let arr = [10,20,30,40,50];
// let r = arr.find((item=>item>30));
// let ri = arr.findIndex((item=>item>30));
// console.log(r)
// console.log(ri)

////////some, every, ForEach
// let arr = [10,20,30,40,50,61];
// let r = arr.some((item)=>item%2!==0)
// console.log(r)
// let r1 = arr.every((item)=>item%2===0)
// console.log(r1)

// let arr = [10,20,30,40,50];

// let r = arr.forEach((item)=>{
//     return item**2;
// })
// console.log(r)

/////////////////////////string method
/*charat , slice, split, indexof, lastindexof, touppercase, */

//////object method
//keys , values , entries , assign , freeze , seal , hasown

// let str = "puran suthar";

// console.log(str[4]);
// console.log(str.length);

// let r = str.charAt(5)
// console.log(r)

// //slice , split
// let str = "puran suthar";
// let r = str.slice(3 , 8);
// console.log(r)

// let r = str.split(" ");
// console.log(r)

// let r = str.indexOf("a");
// console.log(r)

// let r1 = str.lastIndexOf("a")
// console.log(r1)

//includes

// let r2 = str.includes("p");
// console.log(r2)

// let r3 = str.replaceAll("a","hello");
// console.log(r3)

// let str = "puran suthar";
// console.log(str.length);
// console.log(srt)

// let r4 = str.trim();
// console.log(r4.length);
// console.log(r4)

// let obj = {
//     firstname: "puran",
//     lastname: "suthar"
// }
// let keys = Object.keys(obj);
// let values = Object.values(obj);
// let entries = Object.entries(obj);
// console.log(keys)
// console.log(values)
// console.log(entries)

// Object.freeze(obj);
// Object.seal(obj)
// obj.firstname = "puran's"
// console.log(obj)

////////////////////////////////////////sqread oprators//////////////////////////////////////////
// let arr = [10,20,30];
// let arr1 = [40,50,60];
// let arr1 = arr;

// console.log(arr);
// console.log(arr1);
// console.log(arr === arr1)

// let data = [
//     {
//         productname: "iphone",
//         productprice: 150000,
//         description: "iphone 15 pro max",
//         category: "smartphone"
//     },
//     {
//         productname: "samsung",
//         productprice: 149000,
//         description: "samsung galaxy s25",
//         category: "smartphone"
//     },
//     {
//         productname: "samsung",
//         productprice: 14000,
//         description: "samsung galaxy a12",
//         category: "smartphone"
//     }
// ]

// let newdata = data.map((item,index)=>{
//     item.id = index+1;
//     return item;
// })
// console.log(newdata)
// console.log(data)

// let obj = {
//     firstname: "puran",
//     lastname: "suthar"
// }

// let copyobj = {...obj};

// copyobj.gender = "male";

// console.log(obj)
// console.log(copyobj)

// let arr = [10,20,30];
// let arr1 = [...arr];

// arr1.push(100);

// console.log(arr)
// console.log(arr1)

// let arr = [10,20,30];
// let arr1 = [40,50,60];

// let newarr = [...arr,1000,...arr1];
// console.log(newarr)

/////////////////////////////////   destructuring     ///////////

// let obj = {
//     fname:"puran",
//     lname: "suthar",
//     gender: "male",
//     addess: "pali",
//     age: 20
// }

// let fname = obj.fname;
// console.log(fname)

// let {fname="user", lname, ...rest} = obj;
// console.log(fname)
// console.log(lname)
// console.log(rest)

// let arr = [100,,200,300,400,500];

// let [,a=150,...rest] = arr;
// console.log(a)
// console.log(rest)

//////////math - sqrt , pow , floor , ceil , round , random , min , max
//////////number - tofixed , parseInt , parsefloat , isNaN , isInterger
//////////date - getFullYear, getMonth , getDay , getDate , getHours , getMinuts , getSeconds

// console.log(Math.sqrt(1000));

// console.log(Math.pow(2,54))

// console.log(Math.floor(5.1545))

// console.log(Math.ceil(5.1269))

// console.log(Math.round(4.62))

// console.log(Math.min(10,50,24))
// console.log(Math.max(10,50,24))

// let random = Math.random();
// console.log(random);

// let otp = Math.ceil(Math.random()*90000+10000)

// console.log(otp)

//////number
// let num = 12.326142;
// console.log(num.toFixed(2))

// let num = 546.285;
// console.log(Number.parseInt(num))

// let num = "2.5d56s";
// console.log(Number.parseFloat(num))

// let str = "s43sf75fs534s64u53sa53we78A43p43k34";

// let newstr = str.split("");
// console.log(newstr)
// let sum = 0;
// let newvar = "";
// newstr.forEach((item)=>{
//     if(!Number.isNaN(+item))
//     {
//         sum+= +item;
//     }
//     else{
//         newvar += item;
//     }
// })
// console.log(sum)
// console.log(newvar)

///////date
// let date = new Date();

// console.log(date)
// console.log(date.getDate())
// console.log(date.getDay())
// console.log(date.getFullYear())
// console.log(date.getHours())
// console.log(date.getMilliseconds())
// console.log(date.getMinutes())
// console.log(date.getMonth())
// console.log(date.getSeconds())
// console.log(date.getTime())
// console.log(date.getTimezoneOffset())
//_______________________________________________________________________________________________________
//          type conversion(explixit conversion) and type coercion(implicit conversion)

// let firstvar = "553";
// console.log(Number(firstvar))

//type coercion

// console.log(typeof(5+"5"))

// console.log(5-"5")

// console.log(true + false)

// console.log(true + "0")

// console.log("puran" + [])

// console.log(!"puran")

// console.log({}+{})
// console.log([]+[])
// console.log([]+{})
//__________________________________________________________________________________________________________
//                                         scopes and hoisting
// global scope , functional scope / local scope
// block scope - ES6

// var            - global scope
// let , const    - block scope

// function sum(){
//     var a = 100;
//     console.log(a)
// }
// sum();
// console.log(a)

// var - global scope variable but in case of the function it defines local or functional scope variable
// let & const are block scope variable
//________________________________________________________________________________________________________
//                                        hoisting

// console.log(a)

// let a = 10;

// console.log(a)
// var supports hoising
// let & const doesn't support hoising

// function sum(){
//     console.log("sum function called")
// }
// sum();

// var sum = function(){
//     console.log("sum function called")
// }
// sum();

// var sum = ()=>{
//     console.log(a)
//     let a = "puran";
//     console.log(a)
// }
// sum();
//____________________________________________________________________
//                 DOM Manipulation (Document object model)

// this refers to global object
// in browser global object refers to window objects
// in node global object refers to blank object

// console.log(window.document)

// console.log(document.getElementById("container"))
// let mydiv = document.getElementById("container")
// console.log(mydiv.id)

// mydiv.id = "box";
// console.log(document.getElementById("container"))

// let mydiv = document.getElementById("container")

// console.log(mydiv.className)

// mydiv.className = "header"

// console.log(mydiv.classList)
// mydiv.classList.remove("box")
// mydiv.classList.add("header")
// mydiv.classList.toggle("dark")//word exist he to hta dega nhi to add kar dega

// let mydiv = document.getElementById("container");
// console.log(mydiv.getAttribute("id"));
// console.log(mydiv.getAttribute("class"));

// mydiv.setAttribute("id","header");

// let mydiv = document.getElementById("container");

// console.log(mydiv.innerHTML);
// mydiv.innerHTML = "<input type='text' placeholder='enter name' style='padding:20px'/>"

// console.log(mydiv.innerText)
// mydiv.innerText = "<input type='text' placeholder='enter name' style='padding:20px'/>"

// let mydivs = document.getElementsByClassName("container");
// console.log(mydivs);

// let newdivs = Array.from(mydivs);
// console.log(newdivs);

// let mydiv = document.querySelectorAll(".container");
// console.log(mydiv)

//_____________________________________________________________________________________________________________________________________
// DOM Manipulation
// Document object model

// console.log(window);

// console.log(this);
// this referse to global object
// in browser global object refers to window objects
// in node global object refers to blank object

// console.log(document)

// console.log(document.getElementById("container"));
// let myDiv = document.getElementById("container");
// console.log(myDiv.id)
// myDiv.id = "box";
// console.log(document.getElementById("container"));

// let myDiv = document.getElementById("container");

// console.log(myDiv.className);

// myDiv.className = "item header";

// console.log(myDiv.classList);

// myDiv.classList.remove("box");
// myDiv.classList.add("header");
// myDiv.classList.toggle("dark");

// let link = document.getElementById("link");

// console.log(link.href);
// link.href = "https://facebook.com"

// let myDiv = document.getElementById("container");

// // console.log(myDiv.style)

// myDiv.style.backgroundColor = "red";
// myDiv.style.border = "3px solid black"
// myDiv.style.borderRadius = "50%";


// let myDiv = document.getElementById("container");

// console.log(myDiv.getAttribute("id"));
// console.log(myDiv.getAttribute("class"));

// myDiv.setAttribute("id","header");
// myDiv.setAttribute("style","background : red;width : 100px;height : 100px");

// innerHTML , innerText , textContent

// let myDiv = document.getElementById("container");

// console.log(myDiv.innerHTML);
// myDiv.innerHTML = "<input type='text' placeholder='Enter Name' style='padding:20px' /> "
// console.log(myDiv.innerText)
// console.log(myDiv.textContent)

// myDiv.innerHTML = "<input type='text' placeholder='Enter Name' style='padding:20px' /> "
// myDiv.innerText = "<input type='text' placeholder='Enter Name' style='padding:20px' /> "

// getElementByClassName
// getElementByTagName
// querySelector
// querySelectorAll

// let myDivs = document.getElementsByTagName("div");

// console.log(myDivs);

// let newDivs = Array.from(myDivs);
// console.log(newDivs)
// myDivs[0].style.background = "red";

// let colors = []
// for(let i = 0 ; i < myDivs.length ; i++){
//     if(i%2===0){
//         myDivs[i].style.background = "red";
//     }else{
//         myDivs[i].style.background = "yellow";
//     }
//     myDivs[i].style.padding = "10px";   
// }
// 
// newDivs.forEach((item)=>{
//     item.style.background = "red";
// })

// let arr = [10,20,30];
// console.log(arr);

// let myDiv = document.querySelector("#item");
// let myDiv = document.querySelectorAll(".container");

// console.log(myDiv);

// let myDiv = document.createElement("a");
// myDiv.href = "https://www.google.com";
// myDiv.innerHTML = "Google Link";

// document.body.appendChild(myDiv);
// document.body.insertBefore();
// console.log(myDiv);

// let myDiv = document.getElementById("item");
// document.body.removeChild(myDiv);

// let data = [
//   {
//     "id": 1,
//     "name": "Wireless Mouse",
//     "category": "Electronics",
//     "brand": "Logitech",
//     "price": 899,
//     "discount": 10,
//     "inStock": true,
//     "rating": 4.5,
//     "reviews": 120,
//     "createdAt": "2025-01-10"
//   },
//   {
//     "id": 2,
//     "name": "Gaming Keyboard",
//     "category": "Electronics",
//     "brand": "Razer",
//     "price": 2999,
//     "discount": 15,
//     "inStock": true,
//     "rating": 4.7,
//     "reviews": 340,
//     "createdAt": "2025-01-11"
//   },
//   {
//     "id": 3,
//     "name": "Bluetooth Headphones",
//     "category": "Electronics",
//     "brand": "Sony",
//     "price": 4999,
//     "discount": 20,
//     "inStock": true,
//     "rating": 4.6,
//     "reviews": 450,
//     "createdAt": "2025-01-12"
//   },
//   {
//     "id": 4,
//     "name": "Smartphone",
//     "category": "Mobiles",
//     "brand": "Samsung",
//     "price": 24999,
//     "discount": 10,
//     "inStock": true,
//     "rating": 4.8,
//     "reviews": 980,
//     "createdAt": "2025-01-15"
//   },
//   {
//     "id": 5,
//     "name": "Laptop",
//     "category": "Computers",
//     "brand": "Dell",
//     "price": 55999,
//     "discount": 5,
//     "inStock": true,
//     "rating": 4.4,
//     "reviews": 220,
//     "createdAt": "2025-01-18"
//   },
//   {
//     "id": 6,
//     "name": "Smart Watch",
//     "category": "Wearables",
//     "brand": "Apple",
//     "price": 32999,
//     "discount": 12,
//     "inStock": true,
//     "rating": 4.9,
//     "reviews": 500,
//     "createdAt": "2025-01-20"
//   },
//   {
//     "id": 7,
//     "name": "DSLR Camera",
//     "category": "Cameras",
//     "brand": "Canon",
//     "price": 45999,
//     "discount": 8,
//     "inStock": true,
//     "rating": 4.7,
//     "reviews": 300,
//     "createdAt": "2025-01-21"
//   },
//   {
//     "id": 8,
//     "name": "LED TV",
//     "category": "Home Appliances",
//     "brand": "Sony",
//     "price": 35999,
//     "discount": 10,
//     "inStock": true,
//     "rating": 4.5,
//     "reviews": 410,
//     "createdAt": "2025-01-22"
//   },
//   {
//     "id": 9,
//     "name": "Refrigerator",
//     "category": "Home Appliances",
//     "brand": "LG",
//     "price": 27999,
//     "discount": 6,
//     "inStock": true,
//     "rating": 4.4,
//     "reviews": 200,
//     "createdAt": "2025-01-23"
//   },
//   {
//     "id": 10,
//     "name": "Microwave Oven",
//     "category": "Home Appliances",
//     "brand": "Samsung",
//     "price": 9999,
//     "discount": 7,
//     "inStock": true,
//     "rating": 4.3,
//     "reviews": 120,
//     "createdAt": "2025-01-25"
//   },
//   {
//     "id": 11,
//     "name": "Air Conditioner",
//     "category": "Home Appliances",
//     "brand": "Voltas",
//     "price": 32999,
//     "discount": 10,
//     "inStock": true,
//     "rating": 4.6,
//     "reviews": 260,
//     "createdAt": "2025-01-26"
//   },
//   {
//     "id": 12,
//     "name": "Washing Machine",
//     "category": "Home Appliances",
//     "brand": "Whirlpool",
//     "price": 22999,
//     "discount": 9,
//     "inStock": true,
//     "rating": 4.4,
//     "reviews": 190,
//     "createdAt": "2025-01-27"
//   },
//   {
//     "id": 13,
//     "name": "Vacuum Cleaner",
//     "category": "Home Appliances",
//     "brand": "Philips",
//     "price": 6999,
//     "discount": 5,
//     "inStock": true,
//     "rating": 4.2,
//     "reviews": 80,
//     "createdAt": "2025-01-28"
//   },
//   {
//     "id": 14,
//     "name": "Coffee Maker",
//     "category": "Kitchen",
//     "brand": "Nescafe",
//     "price": 4999,
//     "discount": 15,
//     "inStock": true,
//     "rating": 4.1,
//     "reviews": 100,
//     "createdAt": "2025-01-29"
//   },
//   {
//     "id": 15,
//     "name": "Induction Cooktop",
//     "category": "Kitchen",
//     "brand": "Prestige",
//     "price": 3499,
//     "discount": 10,
//     "inStock": true,
//     "rating": 4.3,
//     "reviews": 140,
//     "createdAt": "2025-01-30"
//   },
//   {
//     "id": 16,
//     "name": "Mixer Grinder",
//     "category": "Kitchen",
//     "brand": "Bajaj",
//     "price": 3999,
//     "discount": 12,
//     "inStock": true,
//     "rating": 4.4,
//     "reviews": 160,
//     "createdAt": "2025-02-01"
//   },
//   {
//     "id": 17,
//     "name": "Air Fryer",
//     "category": "Kitchen",
//     "brand": "Philips",
//     "price": 7999,
//     "discount": 8,
//     "inStock": true,
//     "rating": 4.5,
//     "reviews": 170,
//     "createdAt": "2025-02-02"
//   },
//   {
//     "id": 18,
//     "name": "Water Purifier",
//     "category": "Home Appliances",
//     "brand": "Kent",
//     "price": 14999,
//     "discount": 7,
//     "inStock": true,
//     "rating": 4.6,
//     "reviews": 220,
//     "createdAt": "2025-02-03"
//   },
//   {
//     "id": 19,
//     "name": "Smart Speaker",
//     "category": "Electronics",
//     "brand": "Amazon Echo",
//     "price": 5999,
//     "discount": 10,
//     "inStock": true,
//     "rating": 4.7,
//     "reviews": 340,
//     "createdAt": "2025-02-04"
//   },
//   {
//     "id": 20,
//     "name": "Tablet",
//     "category": "Electronics",
//     "brand": "Apple iPad",
//     "price": 49999,
//     "discount": 5,
//     "inStock": true,
//     "rating": 4.8,
//     "reviews": 420,
//     "createdAt": "2025-02-05"
//   }
// ];

// document.getElementById("button").addEventListener("click",function(){
//     let tBody =   document.getElementById("table-body");
//     data.forEach((item)=>{
//         let tRow = document.createElement("tr");
//         tRow.innerHTML = `<td>${item.id}</td><td>${item.name}</td><td>${item.category}</td><td>${item.brand}</td><td>${item.price}</td><td>${item.discount}</td><td>${item.inStock}</td><td>${item.rating}</td><td>${item.reviews}</td><td>${item.createdAt}</td>`;
//         tBody.appendChild(tRow);
//     })
// })

//                  EVENTS

// function sum(){

//     console.log("container click")
// }

// document.getElementById("container").onclick = function()
// {
//     console.log("ther is click on container")
// }

// document.getElementById("container").addEventListener('click',function(){
//     console.log("event trigger")
// })

// document.getElementById("container").addEventListener('mouseenter',function(){
//     document.getElementById("container").style.background = "red";
// })
// document.getElementById("container").addEventListener('mouseleave',function(){
//     document.getElementById("container").style.background = "blue";
// })




//_____________________________________________________________________________________________________
document.getElementById("red").addEventListener('mouseenter',function(){
    document.getElementById("red").style.background = "orange";
})
document.getElementById("white").addEventListener('mouseenter',function(){
    document.getElementById("white").style.background = "white";
    this.style.backgroundImage = "url('ac.jpg')";
    this.style.backgroundPosition = "center";
    this.style.backgroundRepeat = "no-repeat";
    this.style.backgroundSize = "50px";
    setTimeout(() => {
        this.classList.add("show-img");
      }, 500);
})
document.getElementById("green").addEventListener('mouseenter',function(){
    document.getElementById("green").style.background = "green";
})


//__________________________________________________________________________________________
// let obj = {
//     namae : "puran",
//     email : "suthar13@gmail.com",
//     password: "123456"
// }

// document.getElementById("form").addEventListener("submit",function(e){
//     e.preventDefault();
//     let name = document.getElementById("name").value;
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;
//     console.log({name , email , password})
// })

// document.getElementById("name").addEventListener("input",function(e){
//     console.log("e")
//     console.log("change event")
// })

//ASYNC JS

//timer function - setTimeOut , 

// setTimeout(()=>{
//     console.log("hello world")
// },2000);

// let interval = setInterval(() => {
//     console.log("hello")
// }, 2000);

// setTimeout(()=>{
//     clearInterval(interval)
// },10000)

// console.log("first step")

// console.log("second step")

// setTimeout(()=>{
//     console.log("third step")
// },2000)

// console.log("fourth step")

// setTimeout(()=>{
//     console.log("fifth step")
// },1000)

//promise--------------------------------------
// function fetchdata(){
//     let data = {
//         firstname : "puran",
//         lastname : "suthar",
//         gender : "male"
//     }
//     return new Promise((resolve,reject)=>{
//         let randomnumber = Math.floor(Math.random()*100);
//         setTimeout(()=>{
//             if(randomnumber%2===0)
//             {
//                 resolve(data);
//             }
//             else
//             {
//                 reject("ERROR!");
//             }

//         },2000);
//     });
// }
// let result;
// setTimeout(()=>{
//     result = fetchdata();
// },2000)

// setTimeout(()=>{
//     console.log(result);
// },2100)

// let result = fetchdata();
// console.log(result)

// fetchdata()
// .then((res)=>{
//     result = res;
//     console.log(result)
//     alert("data fetched");
// })
// .catch((error)=>{
//     console.log(error)
//     alert("error fetching data")
// })

// const fetchdata = ()=>{
//     return fetch("https://fakestoreapi.com/products");
// }
// fetchdata()
// .then((res)=>{
//     console.log(res.json())
// })
// .then((data)=>{
//     let tBody = document.getElementById("tbody");
//     data.forEach((item)=>{
//         let tr = document.createElement("tr");
//         tr.innerHTML = `<td>${item.id}</td><td>${item.title}</td><td>${item.price}</td><td>${item.category}</td><td>${item.tating.rate}</td>`;
//         tBody.appendChild(tr);
//     });
// })
// .catch((error)=>{
//     console.log(error);
// });

//event loop
// --------------------------------------------------------------------------
// constructor and classes

// This Keyword

// console.log(this)

// let obj = {
//     firstname: "puran",
//     lastname: "suthar",
//     greet : function(){
//         console.log(this);
//         console.log(`hello ${this.firstname} good morning`)
//     }
// }
// obj.greet();

// function sum(){
//     console.log(this); // browser - global object (window) nodejs - global object (global)
// }
// sum();

// const sum = ()=>{
//     console.log(this); // browser - window nodejs - blank object {}
// }
// sum();

//constructors - functions that return object

//class

// function Person(firstname , lastname){
//     let obj = {};
//     obj.firstname = firstname;
//     obj.lastname = lastname;
//     obj.greet = function(){
//         console.log(`hello, good morning`)
//     }
//     return obj;
// }

// const p1 = Person("puran","suthar");
// const p2 = Person("john","wick");
// console.log(p1);
// console.log(p2);
// p1.greet();
// p2.greet();

// console.log(p1.greet === p2.greet)

// function Person(firstName, lastName)
// {
//     this.firstName = firstName;
//     this.lastName = lastName;
    // this.greet = function(){
    //     console.log("hello")
    // }
// }
// Person.prototype.greet = function(){
//     console.log(this)
//     console.log("hello")
// }

// const p1 = new Person("puran","suthar");
// const p2 = new Person("tlcx","bardox");
// console.log(p1)
// console.log(p2)

// console.log(p1.greet === p2.greet)

// console.log(p1.__proto__)
// console.log(p2.__proto__)
// console.log(Person.prototype)

// console.log(p1.__proto__=== Person.prototype)
// console.log(p2.__proto__=== Person.prototype)

// console.log(p1.__proto__==p2.__proto__)

// p1.__proto__.gender = "male";
// console.log(p2.gender)

// let arr = [10,20,30];

// Array.prototype.sum = function(){
//     console.log("sum function called")
// }
// arr.sum();
// console.log(arr)

// class Person{
//     constructor(firstname, lastname){
//         this.firstname = firstname;
//         this.lastname = lastname;
//     }
//     greet(){
//         console.log(`hello ${this.firstname} good morning`)
//     }
// }
// const p1 = new Person("puran","suthar");
// console.log(p1)

// class Animal{
//     constructor(name){
//         this.name = name;
//     }
//     speak(){
//         console.log(`${this.name} bhow bhow`)
//     }
// }
// const a1 = new Animal("dog");
// class Dog extends Animal{
//     constructor(name,voice){
//         super(name);
//         this.voice = voice;
//     }
//     speak(){
//         super.speak();
//         console.log("bhow bhow")
//     }
// }
// const d1 = new Dog("tom","bhow bhow");
// console.log(d1);
// d1.speak();

// class Account{
//     #balance=0;
//     constructor(name, initialBalance){
//         this.name = name;
//         this.#balance = initialBalance;
//     }

//     showBalance(){
//         console.log(this.#balance);
//     }
//     updateBalance(amount){
//         this.#balance += amount;
//     }
//     get Balance(){
//         return this.#balance;
//     }
//     setBalance(amount,type){
//         if(type === "deposit"){
//             this.#balance += amount;
//         }else{
//             this.#balance -= amount;
//         }
//     }
// }

// const a1 = new Account("puran",1000);
// console.log(a1);
// a1.showBalance();
// a1.updateBalance(500);
// a1.showBalance();
// console.log(a1.getBalance());
// a1.setBalance(2000,"deposit");
// a1.showBalance();

// class Person{
//     constructor(firstname , lastname){
//         this.firstname = firstname;
//         this.lastname = lastname
//     }

//     static greet(){
//         console.log("hello , good morning")
//     }
// }

// const p1 = new Person("puran","suthar");

// Person.greet()
// p1.greet()

//-----------------------------GIT / GITHUB--------------------------------------------------

//vsc - version control system
//cvcs - centralized version control system
//dvcs - distributed version control system

