//var a =122; // variable ki values change  ho skti h
//var b=13;
//b=34;// this is possible 
//const c=45;// these constant values cannot be chnage
//console.log("hey"); //
// console.log() print krne ke liye,console.warn() warn krne ke liye and concole.error() to give error
// alert bhi print hi krta hai
//prompt alert ka bahi hai jo ki alert se ek kadam aage ha
//prompt("hello")  // control j

// js language english word use krte hai aur computers english ko smjhte h 0 and 1 jisko current flow aur current
//  bypass bhi khe skte h and ham chahte hai hum english m likhe comp se baat krle to translator lagaayege jo ki 
// humara code english mai lega aur usse 0 or 1mai cinvert kr dega

//  compiler and interpreter translators hai jo ki english code ko convert kr rhe a machine code m

//complier convert the code direct on machine code
// interpreter convert the code first in byte code then in machine code

//js interpreter pr chalti hai aur java hmar complier pr chalti hai
//there are many faeture which are frequently used in js and , they are not the part of js langauge but they
//  are available in user , when we use these so these are called the broser not in js

// console alert prompt are not part of js 

//window ek bucket smjh lo jismein saari vo cheeje available hai jo browser deta hai js mein use krne ke liye kyoki
//  vo saari cheejein js ka part nhi hai which is avialable to use in js all these features which are made available via 
// browser are put inside the window 
// short: vo saari cheje jo broswer offer kr rha hai use krne ke liye vo saari chejien window ke paas hai usme 
// rakhi use hai

//data types  1 -> primitive  2 -> reffrence
// [] {} () - refrence data types (dt)

// var arr=[12,3,4,5];
// var b=arr;
// b.pop()
// in this line  the variable b is refrence of arr if i change the values from b then automatically the
//  values of arr will change

// spread property
// var arr=[12,3,4,5];
// var b=[...arr];
//here i have created a copy of arr i and here the problem  is solved if i change the values from b so only b values will chnge

//conditionals = if else ,else if ternary operator ,switch case
// null ,undefined, NaN(not a number)," ",' ', document.all   ye sab by defalut false dengi

//if else
// if(12>13) console.log("hii")
// else   console.log("hlo");

// for loop syntax
// for(var i=0;i<6;i++){
// console.log("radha");
// }

//while loop syntax;
// var j=0;
// while(i<10){
//     i++;
// }

//functions
//es5 and es6
//es5 has three types of functions : functions statement ,functn expression, anonymous functn
//es6 has one type: fat arrow function and this FTF is divided into three : basic FA,fat arrow with one param, fat arrow with implict return
// js mai function bnate tym type nhi likhna huta hai only function body is needed
//indepth - js m functn first class functn ka darja diya gya hai : iska mtlb js mai functions ko value/variable ki trh treat krte h

// function ka syntax
// function abcd(param){
//     console.log("karan");
// }
// abcd();

//
// function print(val){ // yha ye val parameter hai jab hmne functn bnaya
//     console.log(val+12);
// }
// print(12); // yha 12 arguement h jab hmne function ki call kri
//  function abcd(){
//     //function statement;
//  }

//  var abcd=function(){
//     // function expression
//  }
  
// function(){
//     //anonymous function
// }

// //fat arrow functn //basic
// var a=()=>{};
// var b=()=>{};
// // fat arrow with one parameter
// var g=(ab)=>{}
// g(12)
// //implict return 
// var abcdn =()=>"yha kuch bhi likh do";
// return statement
// function abcd(){
//     return  2; 
// }
// console.log(abcd()) // this fntn will return 2 , agar return m kch return nhi krenge toh undefined error ayega

//undefined and null is value and not define is a error
//array items can be mixed
//var arr=['karan', 'raghav',function(){},[],3];
// var arr=[1,2,3,4,5];
// // how to loop an array
// arr.forEach(function(val){
//     console.log("radha");
//     //console.log(val+1);
// })

// objects ek tarika h jisse hm ek identity ki details ko ek sath rkh skte h
//bhut logo ka data = array
//ek bande ka kai sara data is = object;
// two methods of creating objects
// var obj ={}; 
// var obj2=new Object();
// var obj={
//     name:"karan",
//     age:20,
//     email: "kuch@kuch.com",
//     contact:1237906875617
// };
// obj.age  
//synchronous code line by line chalta hai
// asynchronous code line by line nhi chalta, sara code ek sath shuru huta hai aur jo phle complete hojaaye uska anser de diya jata h
// this ki  value ko change kr skte hai
// global,function,fnc inside method mai this ki value - window
//method, es6 functns mai this is value - object
//constructor m - new blank object
// 
// call apply bind // this ki value set krne ke liye ye teen method h
// ye 3 tareke hai kisi functn ko call krne ke , kisi object ko this maan kr
//
// 1-> call se hm this ki value ko apne according de sakte h
// const obj={name:"karan"}
// function abcd(){
//     console.log(this);
// }
// abcd.call("12");

// 2-> apply 
// const obj={name:"karan"}
// function abcd(a,b,c){
//     console.log(this,a,b,c);
// }
// abcd.apply(obj,[1,2,3]);
// 3-> bind
// const obj={name:"karan"}
// function abcd(a,b,c){
//     console.log(this);
// }
// const baadmechalaanekeliyefnc=abcd.bind(obj);
// baadmechalaanekeliyefnc()
//
//prototypal inheritance
//ek func jo this ka use kr rha ho and new ke dwaara naye naye objects bna kr deta ho aise functn ko constructor function khte h
// function abcd(){
//     this.username="karan";
// }
// var ans=new abcd();
// // 
// function makeHuman(name ,age){
//     this.name=name;
//     this.age=age;
// }
// makeHuman.prototype.printMyName=function(){ //  this is prototype means here whatever we made will add to both human1 and human2
//     console.log(this.name);
// }
// let human1 = new makeHuman("karan", 20);
// let human2 = new makeHuman("raghav", 23);
//
//closures: A FUNCTION  THAT REMEMBER THE OUTER SCOPE ,EK FUNCTION JO RETURN KRE DUSRA FUNCTION  AUR USE KRE KOI PARENT FUNCTION KA VARIABLE
// function abcd(){
//     var a=123;
//     return function(){
//         console.log(a);
//     }
// }
//  var ans=abcd()
// event delegation : jab aap event listener se kai saare diffrent elements ke events ko handle kr ske
var parent =document.querySelector("#parent");
parent.addEventListener("click",function(details){
    if(details.target.id ==="play"){
        console.log("play song");
    }
    else if(details.target.id==="pause"){
        console.log("pause song");
    }
})
//HOFs : higher order functions : esa koi fncn jomki ek fncn ko parameter m accept krle ans/or ek fntn ko return krde
// function abcd(param){

// }
// abcd(function(){});
// // 2 example
// var arr=[1,2,3];
// arr.forEach(function(){})// here foreach is a HOFs
//
//error handling like pro
// function divide(a,b){
//     try{
//         if(b===0){
//             throw Error("kch gadbad hai");
//         }
//         console.log(a/b);
//     }
//     catch(err){
//         console.error(err);
//     }
// }
// divide(12,0);
//events ,click,dbclick,mouseover,input
//how: make event, attach element to some dom element ,dispatch that event from that dom element in which you attached the event

// const yourevent=new Event("ghrjaao");
// document.querySelector("button")
// .addEventListener("ghrjaao",function(){
//     alert("jaa rha hu")
// })

// document.querySelector("button").dispatchEvent(yourevent)
//
//DOM : website mai ya body mai kuch bhi change DOM se huta hai aur esi change ko DOM manipulation bolte h
//selection
//id
// var abcd=document.querySelector('#abcd');

// //class
// var classsabcd=document.querySelector('.abcd');

// //tag
// var h3=document.querySelector("h3");
// q1 : create two image in html and two h3 and select all of them this way
// var frstimg=document.querySelector("#abcd");
// var frstimg=document.querySelector(".abcd");
// // 
// var frsth3=document.querySelector("#defg");
// var frsth3=document.querySelector(".defg");
// 
// agr aapke pas bht saare h3 h aur app select krte ho to sirf pahla h3 select huga 
// saaare h3 select krne ke liye document.queryselectorAll("h3") use krna huta h
// ab change krna seekh rhe h 
// kisi ko bhi change krne se phle phlA step hai usko select krna
// var btn =document.querySelector("button");
// btn.textContent="starting...";

// var h1=document.querySelector("h1");
// h1.textContent="hello mummy ji...";// yha = se toh text replace huga aur agr mai += likh do toh isme hm aur bhi text add kr skte h
// var h1=document.querySelector("h1");
// h1.innerHTML='<i>hello</i>'; // yha agr mai h1.textdocument kro toh ye simple prin huga lekin inner.html use krke ye text ko italic kr rha h mtlb ki ye tag ke according work rh rha h
// color change krna seekh rhe h 
// var h1=document.querySelector("h1");
// h1.style.color ='red';
// h1.style.fontFamily="gilroy";
// // h1.style.fontSize="16px";
// h1.classList.add('makeitred');
// // h1.classList.remove('makeitred');
//
//creating and deleting elements: createelemnts(),appendchild(),removechild();
// var img=document.createElement("img");
// img.src='https://tse3.mm.bing.net/th?id=OIP.nyLAzWYdvc-wb9ntq1cU7QHaHa&pid=Api&P=0&h=180';
// document.querySelector("body").appendChild(img);
// document.querySelector("body").removeChild(img);
// event handling: jab bhi aap kisi elemt pr kisis bhi praakar ka event krte ho  toh waha bydefault event raise huta h.agr koi event listner nhi bnaya toh event ignore kr diya jaata h  and viveversa mai listner chalega
// var btn =document.querySelector("button");
// btn.addEventListener('click',function(){ // just like click there are more like dblclick,mouseover,mouseleave,change,mousemove 
//     // alert();
//     btn.textContent='loadinggg...!'
//     btn.style.backgroundColor='red';
// })
//call back funcctn:koi code jo baad mai likha ho aur vo complete ho gy hai ye btane ka kaam callback function ka huta h
// setTimeout(function(){
//     console.log("2 second baad chalega ");
// },2000);
// aisa code jo baad mai chalta hai use ham ek function dedete h ki bhaiya jab complete ho jana toh ye functn chla dena ,aur vo funcn hme ek nrml fnc hi huta h aur use khte h callbck functn
//life=> immediately invoked function expression
//life se hmara function turant chlta hai, is tareke se ham koi private vaaribale bana paate h
// var ans=(function(){
//     var privateval =13;
//     return {
//         getter: function(){// to get the value this is 13 inside this scope 
//             console.log(privateval);
//         },
//         setter: function(val){ // to set the value whatever we want to set
//             privateval=val;
//         }
//     }
// })()
//here a is private variable we cannot acces them here 
//prototype and prototype inheritance
// prototype is the pre define property  which we are using in our code ,exp: arr.length
//prototype inheritance: parents ki property ke sath sath kch extra properties huna 
// var human={
//     canFly: false,
//     canTalk: true,
//     canWalk: true
// }
// var karansStudents={
//     canDoBachodi: true,
//     canMakeAwesomeWebsite: true
// }
// karansStudents.__proto__= human;  // yha mene karansstudents ki properties ke sath sath humans ki properties ko bhi inherit kar liya hai
//pure function: which give the same output on same input amnd does not change the value of global varibale; else impure function
// function mul(val){
//     return Math.random()*val;
// }
// var ans1=mul(2);
// var ans2=mul(2);// here the output will be diffrent on same input so this is impure function
// // pure function
// function mul2(a,b){
//     return a*b;
// }
// var ans1=mul(2,3);
// var ans2=mul(32,3);// this will same outpur on both ans1 and ans2
//async : (multithreading)ek sath ek se jyadda kaam krna ,and synch (single threading): ek baar mai ek kaam exp:interpreter reads the code line by line
//javascript is not asynchonous: async code hmari side stack mai jata aur aur synch code main stack mai 
//jab hmari ms khali ho jaati h toh ss se complted code ko ms mai laane ka kaam event loop krta hai
// callback : ye asynch huta h 
// fetch,axios,promises,settimeout,setinterval
// ye 5 hmari asynch request ko bhejte h aur jab ye comoplete ho jaaye toh
//(then catch, callbacks,async await) iska anser ye teeno krte h 
//promises: in this there are three states resolve ,reject,pending
// var ans=new Promise((res,rej)=>{
//     if(true){
//         return res();
//     }
//     else{
//         return rej();
//     }
// })
// ans
// .then(function(){
//     console.log("resolve ho gya");
// })
// .catch(function(){
//     console.log("reject ho gya");
// })
// q1 user will  ask for a number between 0 to 9 and if the number is below 5 resolve if not reject
// var ans=new Promise((res,rej)=>{
//     var n =Math.floor(Math.random()*10);
//     if(n<5){
//         return res();
//     }
//     else{
//         return rej();
//     }
// })
// ans.then(function(){
//     console.log("below");
// })   
//     .catch(function(){
//         console.log("above");
//     })
// to avoid then we use async await
// async function abcd() {
//     await fetch(``)
// }
// with using catch and then
// function abcd() {
//     fetch('https://randomuser.me/api/')
//         .then(function (raw) {
//             return raw.json();
//         })
//         .then(function (data) {
//             console.log(data);
//         })
//         .catch(function (err) {
//             console.error('Fetch error:', err);
//         });
// }

// abcd();
//now converting this fumction in async and await
//  async function abcd() {
//     let raw= await fetch('https://randomuser.me/api/'); // this is asyn code so it will wait for the ans
//     let ans= await raw.json();
//     console.log(ans);
//  }
//  abcd();
//es6: 
//backtick ``
// console.log(`hey ${2+2} is 4 and ${3+3} is 6`)
//spread and rest: dono hi ... se use hute h , spread ek copy bna dega aur rest ,rest of the values kp print kr dega
// function abcd( a,b,c,...d){  // rest of the values ko print krne ke liye hm use krte h rest
//     console.log(a,b,c,d);
// }
// abcd(1,2,3,4,5,6)
// // destructuring 
// var a=[1,2,3,4];
// var[q,w,e,r]=a;// sp here q=1,w=2....
// //exp 2 on objct of destrucrting
//  var obj={name:"karan", age:19};
//  var {age}=obj