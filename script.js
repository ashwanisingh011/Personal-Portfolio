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
                ease: "expo.inOut",
            })
            .to(".boundingelem", {
                y: 0,
                ease: "expo.inOut",
                delay: -1,
                duration: 2,
                stagger: 0.2,
            })
            .from("#herofooter", {
                y: -10,
                opacity: 0,
                duration: 1.5,
                delay: -1,
                ease: "expo.inOut",
            });
        }

        function circleMove() {
            if (window.innerWidth > 768) {
                window.addEventListener("mousemove", function (dets) {
                    document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)`;
                });
            }
        }

        document.querySelectorAll(".elem").forEach(function (elem) {
            var rotate = 0;
            var diffrotate = 0;
            
            elem.addEventListener("mouseleave", (dets) => {
                // Image hover effects removed for responsiveness
            });
            
            elem.addEventListener("mousemove", (dets) => {
                // Image hover effects removed for responsiveness
            });
        });

        // Initialize animations
        circleMove();
        firstPageAnime();

        // Handle resize events
        window.addEventListener('resize', function() {
            if (window.innerWidth <= 768) {
                document.querySelector("#minicircle").style.display = 'none';
            } else {
                document.querySelector("#minicircle").style.display = 'block';
            }
        });


        // let'talk link
        const mybtn = document.getElementById('btn').addEventListener('click',()=>{
            window.location.href = "https://mail.google.com/mail/?view=cm&fs=1&to=ashwanisingh9737@gmail.com&su=Let's%20Connect&body=Hi%20Ashwani%2C%0AI'd%20love%20to%20chat%20about...", "_blank";
        });