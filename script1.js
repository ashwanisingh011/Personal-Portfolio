const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function firstPageAnime() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      delay: -1,
      duration: 2,
      stagger: 0.2,
    })
    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    });
}

function circleMove() {
  window.addEventListener("mousemove", function (dets) {
    document.querySelector(
      "#minicircle"
    ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)`;
  });
}

document.querySelectorAll(".elem").forEach(function (elem) {
    var rotate = 0;
    var diffrotate = 0;
 
    elem.addEventListener("mouseleave", (dets) => {
    gsap.to(elem.querySelector('img'), {
      opacity: 0,
      ease: Power3,
      
    });
  });

    elem.addEventListener("mousemove", (dets) => {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrotate = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector('img'), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrotate*0.5)
    });
  });
});

circleMove();
firstPageAnime();



