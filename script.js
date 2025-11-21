function loading(params) {
    var tl = gsap.timeline();

    tl.to(".yellow1", {
        top: "-100%",
        delay: 0.2,
        duration: 0.7,
        ease: "expo.out"
    });

    tl.from(".yellow2", {
        top: "100%",
        delay: 0.3,
        duration: 0.7,
        ease: "expo.out"
    }, "anm");

    tl.to(".loader h1", {
        delay: 0.6,
        color: "black"
    }, "anm")
    tl.to(".loader", {
        opacity: 0
    })
    tl.to(".loader", {
        display: "none"
    })
}

loading()



function loco(params) {
    
const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});

scroll.on("click", function (params) {
    console.log("hello moto")
})


document.querySelector(".footer h2").addEventListener("click", function (params) {
    scroll.scrollTo(0)
})




let elemes = document.querySelectorAll(".elem");
let page2 = document.querySelector(".page2")

elemes.forEach(function (ele) {
    ele.addEventListener("mouseenter", function (params) {
        let bgimg = ele.getAttribute("data-img")
        page2.style.backgroundImage = `url(${bgimg})`
        console.log(page2)
    })
})
};

loco()