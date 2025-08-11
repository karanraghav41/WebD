////q1 create a html page with a button , when the button is clicked ,chaange the text of a paragraph element
// var btn =document.querySelector("button");
// var p=document.querySelector("p");
// btn.addEventListener("click",function(){
//     p.textContent="hey "
// })
////q2 createa web page with two images and a button is clicked, swap the source attribute of the image
// hint -> ~ isme sbse phle dono images ke source ko nikalemge aur dono images ke tag mai unki siurces ko swap krke daal denge quetn solve ho jayega
// var img1=document.querySelector("#one");
// var img2=document.querySelector("#two");
// document.querySelector("button")
// .addEventListener("click",function(){
//     var src1=img1.src;
//     var src2=img2.src;
//     img1.src=src2;
//     img2.src=src1;
// })
////q3 create a form with input fields and a submit button .use js to validate the form and display an error messgae if the input is invalid
// jab bhio froms ke sath deal kro yaad rkhna ki submit hune pr forms page ko reload krdete h aur hme page ko reload nhi hune deena hai, nhi to agr page reload hua toh js nhi chalegi, kyuki js chal paye usse phle hi page reload ho jayega
// form ko submit krne pr reload krne se rokne ke liye 
// var form =document.querySelector("form");
// var inp1=document.querySelector("#inp1");
// var inp2=document.querySelector("#inp2");
// var h4=document.querySelector("h4")
// // prevent from reload
// form.addEventListener("submit",function(ev){
//     ev.preventDefault();
//     if(inp1.value === '' || inp2.value=== ''){
//        h4.textContent="error, some field are blank ";
//        h4.style.color="red";
//     }else{
//         h4.textContent="";
//         h4.style.color="black";
//     }
// })
// second method :selecting all the inputs in one line
// var form=document.querySelector("form");
// var inps=document.querySelectorAll('input[type="text"]');
// var h4=document.querySelector("h4");

// form.addEventListener("submit",function(ev){
//     ev.preventDefault();
//     for(var i=0;i<inps.length;i++){
//         if(inps[i].value.trim() ===''){
//             h4.textContent="error";
//             h4.style.color='red';
//             break;
//         }
//     }
// })
////q4 -> ( need to understand again ) create a inordered list allow user to add and remove list items dynamically using buttons
// var add=document.querySelector("#add");
// var remove=document.querySelector("#remove");
// var inp=document.querySelector("input");
// var ul=document.querySelector('ul');

// var li;

// add.addEventListener("click", function(){
//     if(inp.value.trim()===''){}
//     else{
//          li=document.createElement('li');
//         li.textContent=inp.value;
//         ul.appendChild(li);
//         inp.value="";
//     }
// })
// remove.addEventListener("click",function(){
//     ul.removeChild(li);
// })
//// que 5-> buil a countdown timer that starts  when a button is clicked and update the display in the real time
// var start=document.querySelector("#start");
// var stop= document.querySelector("#stop");
// var h3= document.querySelector("h3");
// var int;
// start.addEventListener("click",function(){
//     var count=0;
//     int = setInterval(function(){
//         h3.textContent=count;
//         count++;
//     },1000)    //1000 in ms means 1 sec
// })

// stop.addEventListener("click",function(){
//     clearInterval(int );
// })
////que6  make a rectangle , when we move mouse on left the color should change red and on right it should change to blue
// var rect=document.querySelector("#center");

// rect.addEventListener("mousemove",function(details){
//     var rectanglelocation=rect.getBoundingClientRect();
//     var insiderectval=details.clientX-rectanglelocation.left;

//     if(insiderectval<rectanglelocation.width/2){
//         var redcolor=gsap.utils.mapRange(
//             0,
//             rectanglelocation.width/2,
//             255,0,insiderectval
//         );
//         gsap.to(rect,{
//             backgroundColor:`rgb(${redcolor},0,0)`,
//             ease:Power4,
//         });
//     }else{
//         var bluecolor=gsap.utils.mapRange(
//             rectanglelocation.width/2,
//             rectanglelocation.width,
//             0,
//             255,
//             insiderectval
//         );
//         gsap.to(rect,{
//             backgroundColor:`rgb(0,0,${bluecolor})`,
//             ease:Power4,
//         });
//     }
// });
// rect.addEventListener("mouseleave",function(){
//     gsap.to(rect,{
//         backgroundColor:"white",
//     })
// });
////q7 ek rectangle banao aur mouse center pr toh rect bhi center pr , 
// jab mouse left jaaye toh rect bhi left jaaye ,aur left mai jaate jaatespeed slow o jaaye same with right
window.addEventListener("mousemove", function(details) {
    var rect = document.querySelector("#rect");
    var xval = gsap.utils.mapRange(
        0,
        window.innerWidth,
        100 + rect.getBoundingClientRect().width / 2,
        window.innerWidth - (200 + rect.getBoundingClientRect().width / 2),
        details.clientX
    );
    
    gsap.to("#rect", {
        left: xval,
        ease: "power3.out"
    });
});
