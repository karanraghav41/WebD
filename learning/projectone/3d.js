const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
// first page ka animation
function firstPageAnim(){
    var tl=gsap.timeline();

    tl.from("#nav",{
        y:'-10',
        opacity:0,
        duration: 1.5,
        ease:Expo.easeInOut
     })
     .to(".boundingelem",{
        y:0,
        ease:Expo.easeInOut,
        duration:2,
        delay:-1,
        stagger:.2
     })
     .from("#herofooter",{
        y:-10,
        opacity:0,
        duration:1.5,
        delay:-1,
        ease:Expo.easeInOut
     })


}
//jab mouse move ho toh hum log skew kr paaye auar maximum minimum skew define kr paaye
var timeout;
function circleChaptaKaro(){
    // deine the default scalae value
    var xscale=1;
    var yscale=1;

    var xprev=0;
    var yprev=0;
    window.addEventListener("mousemove",function(dets){
        clearTimeout(timeout);
        xscale= gsap.utils.clamp(.8,1.2, dets.clientX- xprev);
        yscale=gsap.utils.clamp(.8,1.2,  dets.clientY-yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;

        circleMouseFollower(xscale,yscale);

        timeout = setTimeout(function(){
            document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${1},${1})`;
         },100)
    });
}
// circleChaptaKaro();

function circleMouseFollower( xscale,yscale){
    window.addEventListener("mousemove",function(dets){
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale},${yscale})`;
    });
}

firstPageAnim();
circleChaptaKaro();
circleMouseFollower();


// 2 page pr images ka animation
document.querySelectorAll(".elem").forEach(function (elem) {
    let img = elem.querySelector("img");
    let rotate = 0;
    let prevX = 0;

    elem.addEventListener("mousemove", function (e) {
        img.style.display = "block";

        let diff = e.clientY - elem.getBoundingClientRect().top;
        let diffX = e.clientX - prevX;
        rotate = gsap.utils.clamp(-15, 15, diffX);
        prevX = e.clientX;

        gsap.to(img, {
            opacity: 1,
            ease: "power3.out",
            top: `${diff}px`,
            left: `${e.clientX}px`,
            rotate: rotate,
        });
    });

    elem.addEventListener("mouseleave", function () {
        gsap.to(img, {
            opacity: 0,
            duration: 0.5,
        });
        img.style.display = "none";
    });
});