const tl = gsap.timeline();
tl.from(".line h1", {
   y: 180,
   stagger: 0.25,
   duration: 0.6,
   delay: 0.5
});

tl.from(".lineNumbers, .line .later", {
   opacity:0,
   onStart: function () {
      let timer = document.querySelector(".lineNumbers p");
      let grow = 0;
      setInterval(function(){
         if (grow<100) {
            timer.innerHTML = grow++
         } else {
         timer.innerHTML = grow;
         }
      },20);
   },
});


tl.to("#loader", {
   opacity: 0,
   duration: 0.4,
   delay: 2.2
});

tl.from("#page1", {
   y: 1200,
   opacity: 0,
   duration: 1,
   delay: 0.2
});

tl.to("#loader", {
   display: "none",
});