const scrollers = document.querySelectorAll(".scroller");

// If a user hasn't opted in for recuded motion, then we add the animation
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    // add data-animated="true" to every `.scroller` on the page
    scroller.setAttribute("data-animated", true);
    const scrollerInner = scroller.querySelector(".scroller__inner");
    const scrollerContent = Array.from(scrollerInner.children);
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}


function StarColor() {
  const starIcon = document.getElementById('star-icon');
  starIcon.classList.toggle('highlight');
}

// $(window).mousemove(function(e) { 	  
// $(".cursor").css({
// left: e.pageX,
// top: e.pageY
// })	  
// })
// $(".cursor-link")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active")	  
// })		

// //Blog post 1:
// $(".cursor-link-blog-post-1")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-1")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-1")	  
// })	
// //Blog post 2:
// $(".cursor-link-blog-post-2")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-2")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-2")	  
// })	
// //Blog post 3:
// $(".cursor-link-blog-post-3")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-3")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-3")	  
// })		
// //Blog post 4:
// $(".cursor-link-blog-post-4")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-4")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-4")	  
// })	
// //Blog post 5:
// $(".cursor-link-blog-post-5")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-5")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-5")	  
// })		
// //Blog post 6:
// $(".cursor-link-blog-post-6")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-6")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-6")	  
// })		
// //Blog post 7:
// $(".cursor-link-blog-post-7")
// .on("mouseenter", function() {	 
// $('.cursor').addClass("active-blog-post-7")	  
// })
// .on("mouseleave", function() {	  
// $('.cursor').removeClass("active-blog-post-7")	  
// })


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

// -------------------------------


gsap.from('.training-para',{
    x:-200,
    duration:2,
    scrub:2,
    ease:"power4.inOut",
    opacity:0
})
gsap.from('.t-img',{
    x:200,
    duration:2,
    scrub:2,
    ease:"power4.inOut",
    opacity:0
})

gsap.from('.training-content',{
    duration:3,
    scrub:2,
    ease:"power4.inOut",
    opacity:0
})


document.addEventListener("DOMContentLoaded", function () {
// ScrollTrigger configuration
gsap.registerPlugin(ScrollTrigger);


gsap.from('.infinite-scrollbar',{
    scrollTrigger :{
        start:"top 50%",
        end:" top center",
        duration:2,
        scrub:2,
        opacity:0
    }
   
})

});

document.addEventListener("DOMContentLoaded", function () {
    // ScrollTrigger configuration
    gsap.registerPlugin(ScrollTrigger);
  
    // Define your animations
  
    const infinitescrollbaranimations = gsap.utils.toArray(".infinite-scrollbar");
  
    infinitescrollbaranimations.forEach((animation) => {
        gsap.from(animation, {
            opacity: 0,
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
    const animations = gsap.utils.toArray(".card-courses");

    animations.forEach((animation) => {
        gsap.from(animation, {
            opacity: 0,
            y: 100,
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
const section4Elements = gsap.utils.toArray(".feautured-course");

section4Elements.forEach((element, index) => {
    gsap.from(element, {
        opacity: 0,
        y: 50,
        scale: 0.8,
        duration: 1,
        scrollTrigger: {
            trigger: element,
            start: "top 60%", // Adjust the start position as needed
            end: "top center",
            scrub: true,
        },
    });

    // Incrementally delay animations for a stagger effect
    gsap.to(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 60%", // Adjust the start position as needed
            end: "top center",
            scrub: true,
        },
        delay: index * 0.2,
    });
});
});
