// $(window).mousemove(function(e) { 	  
//     $(".cursor").css({
//       left: e.pageX,
//       top: e.pageY
//     })	  
//   })
//   $(".cursor-link")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active")	  
//   })		
      
//   //Blog post 1:
//   $(".cursor-link-blog-post-1")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-1")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-1")	  
//   })	
//   //Blog post 2:
//   $(".cursor-link-blog-post-2")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-2")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-2")	  
//   })	
//   //Blog post 3:
//   $(".cursor-link-blog-post-3")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-3")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-3")	  
//   })		
//   //Blog post 4:
//   $(".cursor-link-blog-post-4")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-4")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-4")	  
//   })	
//   //Blog post 5:
//   $(".cursor-link-blog-post-5")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-5")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-5")	  
//   })		
//   //Blog post 6:
//   $(".cursor-link-blog-post-6")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-6")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-6")	  
//   })		
//   //Blog post 7:
//   $(".cursor-link-blog-post-7")
//   .on("mouseenter", function() {	 
//   $('.cursor').addClass("active-blog-post-7")	  
//   })
//   .on("mouseleave", function() {	  
//   $('.cursor').removeClass("active-blog-post-7")	  
//   })
  
  
  //Parallax & fade on scroll	
  
  function scrollBanner() {
    $(document).on('scroll', function(){
    var scrollPos = $(this).scrollTop();
    $('.parallax-fade-top').css({
      'top' : (scrollPos/2)+'px',
      'opacity' : 1-(scrollPos/240)
    });
    });    
  }
  scrollBanner();
  
  document.addEventListener("DOMContentLoaded", function () {
    // GSAP configuration
    gsap.registerPlugin(ScrollTrigger);

 

const intervalTime = 10;
function updateNumbers() {
    const startingValues = [0, 0, 0, 0];
    let currentValues = startingValues.slice();

    document.getElementById("number1").innerText = currentValues[0];
    document.getElementById("number2").innerText = currentValues[1];
    document.getElementById("number3").innerText = currentValues[2];
    document.getElementById("number4").innerText = currentValues[3];

    const intervalId = setInterval(() => {
        document.getElementById("number1").innerText = `${currentValues[0]}+`;
        document.getElementById("number2").innerText = `${currentValues[1]}+`;
        document.getElementById("number3").innerText = `${currentValues[2]}+`;
        document.getElementById("number4").innerText = `${currentValues[3]}+`;

        let allValuesReachedTarget = true;

        currentValues = currentValues.map((value, index) => {
            if (value < targetValues[index]) {
                allValuesReachedTarget = false;
                return value + 1;
            } else {
                return targetValues[index];
            }
        });

        if (allValuesReachedTarget) {
            clearInterval(intervalId);
        }
    }, intervalTime);
}


ScrollTrigger.create({
    trigger: ".section-4", 
    start: "top 65%", 
    once: true, 
    duration:1,
    onEnter: () => {
        updateNumbers();
    },
});

setTimeout(() => {
    targetValues = [10, 10, 150, 25]; // Adjust target values as needed
    updateNumbers();
}, 1900);
});





// gsap.registerPlugin(ScrollTrigger);
// gsap.from('.section-1', {
//     scale: 100,
//     x: 200,
//     y: 100,
//     opacity: 0,
//     duration: 2,
//     delay: 0,
//     ease: "power4.inOut",
//     onComplete: function () {
//         const hiddenSection = document.getElementById('hidden-sections');
//         hiddenSection.style.visibility = "visible";
//         // First ScrollTrigger animation
//         gsap.from('#hidden-sections', {
//             y: 130,
//             opacity: 0,
//             ease: "power4.inOut",
//             duration: 1,
//             scrollTrigger: {
//                 trigger: '#hidden-sections',
//                 start: 'top 80%', 
//                 end: 'top 10%',  
//                 scrub: true,
//             },
//         });
//     }
// });


document.addEventListener("DOMContentLoaded", function () {
    // ScrollTrigger configuration
    gsap.registerPlugin(ScrollTrigger);

    // Define your animations
    const animations = gsap.utils.toArray(".box");

    animations.forEach((animation) => {
        gsap.from(animation, {
            opacity: 0,
            y: 150,
            duration: 1,
            scrollTrigger: {
                trigger: animation,
                start: "top bottom-=100",
                end: "top center",
                scrub:true
            },
        });
    });
});


document.addEventListener("DOMContentLoaded", function () {
    // ScrollTrigger configuration
    gsap.registerPlugin(ScrollTrigger);

    // Define your animations
    const section4Elements = gsap.utils.toArray(".section-2");

    section4Elements.forEach((element, index) => {
        gsap.from(element, {
            opacity: 0,
            y: 50,
            scale: 0.8,
            duration: 0.5,
            scrollTrigger: {
                trigger: element,
                start: "top 100%", // Adjust the start position as needed
                end: "top center",
                scrub: 2,
            },
        });

        // Incrementally delay animations for a stagger effect
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 80%", // Adjust the start position as needed
                end: "top center",
                scrub: 3,
            },
            delay: index * 0.2,
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    // ScrollTrigger configuration
    gsap.registerPlugin(ScrollTrigger);

    // Define your animations
    const section4Elements = gsap.utils.toArray(".section-4");

    section4Elements.forEach((element, index) => {
        gsap.from(element, {
            opacity: 0,
            y: 50,
            scale: 0.8,
            duration: 1,
            scrollTrigger: {
                trigger: element,
                start: "top 80%", // Adjust the start position as needed
                end: "top center",
                scrub: 2,
            },
        });

        // Incrementally delay animations for a stagger effect
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 80%", // Adjust the start position as needed
                end: "top center",
                scrub: 5,
            },
            delay: index * 0.2,
        });
    });
});




document.addEventListener("DOMContentLoaded", function () {
    // ScrollTrigger configuration
    gsap.registerPlugin(ScrollTrigger);

    // Define your animations
    const animations = gsap.utils.toArray(".end-footer");

    animations.forEach((animation) => {
        gsap.from(animation, {
            opacity: 0,
            y: 150,
            duration: 1,
            scrollTrigger: {
                trigger: animation,
                start: "top bottom-=100",
                end: "top center",
                scrub: 1,
            },
        });
    });
});


document.addEventListener("DOMContentLoaded", function () {
    // Initialize SmoothScroll
    const scroll = new SmoothScroll('a[href*="#"]', {
        speed: 80,
        easing: 'easeInOutCubic', 
    });
});