	//Page cursors
	
	// $(window).mousemove(function(e) { 	  
	// 	$(".cursor").css({
	// 		left: e.pageX,
	// 		top: e.pageY
	// 	})	  
	// })
	// $(".cursor-link")
	// .on("mouseenter", function() {	 
	// $('.cursor').addClass("active")	  
	// })
	// .on("mouseleave", function() {	  
	// $('.cursor').removeClass("active")	  
	// })		
	// //Blog page cursors with image	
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

  // top content 
  gsap.registerPlugin(ScrollTrigger);

// Banner Big Image
gsap.to("#bannerBigimg", {
  duration: 2,
  // y: 1200,
  yPercent: 150,
  ease: "power2.inOut",
  yoyo: true,
  repeat: 1,
  repeatRefresh: true
});

// Banner Big Text
function checkViewportWidth() {
  if (window.innerWidth > 759) {
    gsap.to("#headingBig", {
      duration: 1.5,
      scale: 2,
      delay: 0.8,
      transformOrigin: "top left",
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1,
      repeatRefresh: true
    });
  }
}

// Initial check
checkViewportWidth();

// Attach the function to the window resize event
window.addEventListener('resize', checkViewportWidth);


// Banner Design Text
gsap.to("#headingSmall", {
  delay: 1.2,
  opacity: 0
});
gsap.to("#headingSmall", {
  delay: 2,
  left: "-100vw"
});
gsap.to("#headingSmall", {
  delay: 3.6,
  duration: 1.8,
  left: 0,
  opacity: 1
});

// Banner Small Text
gsap.to("#headingText", {
  delay: 1.2,
  opacity: 0
});
gsap.to("#headingText", {
  delay: 2,
  left: "-100vw"
});
gsap.to("#headingText", {
  delay: 3.6,
  duration: 1.8,
  left: 0,
  opacity: 1
});

// Company Section - Title
gsap.set(".company-section .title, #compDescription", {
  opacity: 0,
  y: -200
});
gsap.to(".company-section .title, #compDescription", {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: "power2.inOut",
  scrollTrigger: {
    trigger: ".company-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Company section - Image
gsap.set(".compy-box", {
  opacity: 0,
  scale: 0
});
gsap.to(".compy-box", {
  duration: 1.6,
  delay: 0.1,
  opacity: 1,
  scale: 1,
  transformOrigin: "top right",
  ease: "power2.inOut",
  scrollTrigger: {
    trigger: ".company-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Designers section - Title
gsap.set(".designer-section .title, #designDescription", {
  y: -200,
  opacity: 0
});
gsap.to(".designer-section .title, #designDescription", {
  duration: 1.6,
  y: 0,
  opacity: 1,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".designer-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Designer section - white border
gsap.set(".box-border", {
  opacity: 0,
  scale: 0.6,
  rotate: 15
});
gsap.to(".box-border", {
  duration: 1.5,
  opacity: 1,
  scale: 1,
  rotate: 0,
  ease: "power.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".designer-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Designer section - Image - left
gsap.set(".team1, .team3", {
  opacity: 0,
  rotate: 45,
  scale: 0.5
});
gsap.to(".team1, .team3", {
  duration: 1.6,
  delay: 0.2,
  opacity: 1,
  rotate: 0,
  scale: 1,
  ease: "power2.inOut",
  transformOrigin: "top",
  yoyo: true,
  scrollTrigger: {
    trigger: ".designer-section",
    start: "top center",
    end: "center",
    markers: false
  }
});
// right
gsap.set(".team2", {
  opacity: 0,
  rotate: -45,
  scale: 0.5
});
gsap.to(".team2", {
  duration: 1.6,
  delay: 0.2,
  opacity: 1,
  rotate: 0,
  scale: 1,
  ease: "power2.inOut",
  transformOrigin: "top",
  yoyo: true,
  scrollTrigger: {
    trigger: ".designer-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Projects section - Title
gsap.set(".projects-section .title", {
  y: -200,
  opacity: 0
});
gsap.to(".projects-section .title", {
  duration: 1.6,
  y: 0,
  opacity: 1,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".projects-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Projects section - Left
gsap.set(".pbox-left", {
  opacity: 0,
  x: -800
});
gsap.to(".pbox-left", {
  duration: 1.6,
  x: 0,
  opacity: 1,
  scale: 1,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".projects-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Projecr section - Right
gsap.set(".pbox-right", {
  x: 500
});
gsap.to(".pbox-right", {
  duration: 1.6,
  x: 0,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".projects-section",
    start: "top center",
    end: "center",
    marker: false
  }
});

// Project section - content section
gsap.set(".project-content", {
  x: -200,
  y: -200,
  opacity: 0
});
gsap.to(".project-content", {
  duration: 1.6,
  x: 0,
  y: 0,
  opacity: 1,
  delay: 0.2,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".projects-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Testimonial section - Title
gsap.set(".testimonial-section .title", {
  y: -200,
  opacity: 0
});
gsap.to(".testimonial-section .title", {
  duration: 1.6,
  y: 0,
  opacity: 1,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".testimonial-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Testimonial section - Left Content
gsap.set(".left-row", {
  opacity: 0,
  xPercent: -100
});
gsap.to(".left-row", {
  duration: 1.6,
  opacity: 1,
  xPercent: 0,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".testimonial-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Testimonial section - Right Content
gsap.set(".right-row", {
  opacity: 0,
  xPercent: 100
});
gsap.to(".right-row", {
  duration: 1.6,
  opacity: 1,
  xPercent: 0,
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".testimonial-section",
    start: "top center",
    end: "center",
    markers: false
  }
});

// Contact section - Box & Border
gsap.set(".contact-box, .contact-border", {
  opacity: 0,
  scale: 0
});
gsap.to(".contact-box, .contact-border", {
  duration: 1.6,
  opacity: 1,
  scale: 1,
  transformOrigin: "top right",
  ease: "power2.inOut",
  yoyo: true,
  scrollTrigger: {
    trigger: ".contact-us",
    start: "top center",
    end: "bottom",
    markers: false
  }
});

        function animateFrom(elem, direction) {
          direction = direction || 1;
          var x = 0,
              y = direction * 100;
          if(elem.classList.contains("gs_reveal_fromLeft")) {
            x = -100;
            y = 0;
          } else if (elem.classList.contains("gs_reveal_fromRight")) {
            x = 100;
            y = 0;
          }
          elem.style.transform = "translate(" + x + "px, " + y + "px)";
          elem.style.opacity = "0";
          gsap.fromTo(elem, {x: x, y: y, autoAlpha: 0}, {
            duration: 1.25, 
            x: 0,
            y: 0, 
            autoAlpha: 1, 
            ease: "expo", 
            overwrite: "auto"
          });
        }
        
        function hide(elem) {
          gsap.set(elem, {autoAlpha: 0});
        }
        
        document.addEventListener("DOMContentLoaded", function() {
          gsap.registerPlugin(ScrollTrigger);
          
          gsap.utils.toArray(".gs_reveal").forEach(function(elem) {
            hide(elem); // assure that the element is hidden when scrolled into view
            
            ScrollTrigger.create({
              trigger: elem,

              onEnter: function() { animateFrom(elem) }, 
              onEnterBack: function() { animateFrom(elem, -1) },
           //   onLeave: function() { hide(elem) } // assure that the element is hidden when scrolled into view
            });
          });
        });
        // vertical
        $(function () {
          var controller = new ScrollMagic.Controller({
            globalSceneOptions: {
              triggerHook: "onLeave",
              duration: "100%"
            }
          });
          var slides = document.querySelectorAll(".vertical");
          for (var i = 0; i < slides.length; i++) {
            new ScrollMagic.Scene({
              triggerElement: slides[i]
            })
              .setPin(slides[i], { pushFollowers: false })
              
              .addTo(controller);
          }
        });
         // vertical
         $(function () {
          var controller = new ScrollMagic.Controller({
            globalSceneOptions: {
              triggerHook: "onLeave",
              duration: "10%"
            }
          });
          var slides = document.querySelectorAll(".verticals");
          for (var i = 0; i < slides.length; i++) {
            new ScrollMagic.Scene({
              triggerElement: slides[i]
            })
              .setPin(slides[i], { pushFollowers: false })
              
              .addTo(controller);
          }
        });
      