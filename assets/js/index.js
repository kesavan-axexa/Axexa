const intervalTime = 10;
let targetValues = [10, 10, 150, 25];

function updateNumbers() {
  const startingValues = [0, 0, 0, 0];
  let currentValues = startingValues.slice();

  document.getElementById("number1").innerText = currentValues[0] + "+";
  document.getElementById("number2").innerText = currentValues[1] + "+";
  document.getElementById("number3").innerText = currentValues[2] + "+";
  document.getElementById("number4").innerText = currentValues[3] + "+";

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

document.addEventListener("DOMContentLoaded", function () {
  const aboutSection = document.querySelector(".about-section");

  aboutSection.addEventListener("scroll", function () {
    const triggerPosition = aboutSection.offsetTop;
    const scrollTop = window.scrollY;
    const triggerPoint = triggerPosition + aboutSection.offsetHeight * 0.65;

    if (scrollTop >= triggerPoint) {
      updateNumbers();
    }
  });

  setTimeout(() => {
    targetValues = [10, 10, 150, 250]; // Adjust target values as needed
    updateNumbers();
  }, 1900);

  // Other code for section 4...
});



document.addEventListener("DOMContentLoaded", function () {
  const hasVisitedHomePage = sessionStorage.getItem("hasVisitedHomePage");
  var tValue = [10, 10, 150, 25]
  // Check if the user has visited the home page before
  if (!hasVisitedHomePage) {
    // Set the flag indicating that the user has visited the home page
    sessionStorage.setItem("hasVisitedHomePage", "true");

    // Load the logo animation on the first visit
    gsap.from(".logo", {
      opacity: 0,
      duration: 2.5,
      delay: 0,
      ease: "power4.inOut",
      scrub:5,
      onComplete: function () {
        gsap.to(".logo", {
          opacity: 0.1,
          repeat: 3,
          yoyo: true,
          delay: 0.2,
          duration: 0.09,
          onComplete: function () {
            gsap.to(".logo", {
              opacity: 0,
              repeat: 2,
              yoyo: true,
              duration: 0.8,
              delay: 0.3,
              onComplete: function () {
                const hiddenContent = document.getElementById('hidden-content');
                hiddenContent.style.display = "block";
                const logo = document.getElementById('logo-hide');
                logo.style.display = "none";

                gsap.from(hiddenContent, {
                  opacity: 0,
                  ease: "power4.inOut",
                  duration: 1.5,
                  delay: 0.3,
                  onComplete: function () {
                    // Section 4 animations including ScrollTrigger
                    gsap.registerPlugin(ScrollTrigger);

                    gsap.to(".img_outer-circle", {
                      rotation: 360,
                      scrollTrigger: {
                        trigger: ".img_outer-circle",
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 5,
                      },
                    });

                    gsap.to(".img_inner-circle", {
                      rotation: -360,
                      scrollTrigger: {
                        trigger: ".img_inner-circle",
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 5,
                        markers: false,
                      },
                    });

                    // final section animations
                    ScrollTrigger.create({
                      trigger: ".about-section",
                      start: "top 65%",
                      once: true,
                      duration: 1,
                      onEnter: () => {
                        updateNumbers();
                      },
                    });

                    setTimeout(() => {
                      targetValues = tValue; // Adjust target values as needed
                      updateNumbers();
                    }, 1000);
                  },
                });
              },
            });
          },
        });
      },
    });
  } else {
    // If the user has visited before, show the hidden content immediately
    const hiddenContent = document.getElementById('hidden-content');
    hiddenContent.style.display = "block";
    const logo = document.getElementById('logo-hide');
    logo.style.display = "none";
    gsap.from(".show-content", {
      opacity: 0,
      ease: "power4.inOut",
      duration: 1.5,
      delay: 0.3,
      onComplete: function () {
        // Section 4 animations including ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        gsap.to(".img_outer-circle", {
          rotation: 360,
          scrollTrigger: {
            trigger: ".img_outer-circle",
            start: "top bottom",
            end: "bottom top",
            scrub: 3,
          },
        });

        gsap.to(".img_inner-circle", {
          rotation: -360,
          scrollTrigger: {
            trigger: ".img_inner-circle",
            start: "top bottom",
            end: "bottom top",
            scrub: 5,
            markers: false,
          },
        });

        // final section animations
        ScrollTrigger.create({
          trigger: ".about-section",
          start: "top 65%",
          once: true,
          duration: 1,
          onEnter: () => {
            updateNumbers();
          },
        });

        setTimeout(() => {
          targetValues = tValue; // Adjust target values as needed
          updateNumbers();
        }, 1000);
      },
    });

    // Add your other logic for subsequent visits here
    // ...
  }
});

// Other GSAP animations...









// gsap.from(".logo", {
//   skewX: 100,
//   opacity: 0,
//   duration: 1,
//   delay: 0.5,
//   ease: "power4",
//   onComplete: function () {
//     gsap.to(".logo", {
//       opacity: 0.1,
//       repeat: 5,
//       yoyo: true,
//       delay: 0.7,
//       duration: 0.09,
//       onComplete: function () {
//         gsap.to(".logo", {
//           opacity: 0.1,
//           repeat: 3,
//           yoyo: true,
//           duration: 0.8,
//           delay: 1,
//           onComplete: function () {
//             const hiddenContent = document.getElementById('hidden-content');
//             hiddenContent.style.display = "block";
//             const logo = document.getElementById('logo-hide');
//             logo.style.display = "none";

//             gsap.from(".show-content", {
//               opacity: 0,
//               ease: "power4.inOut",
//               duration: 1.5,
//               delay: 0.3,
//               onComplete: function () {
//                 // section 4 animations
//                 gsap.registerPlugin(ScrollTrigger);

//                 gsap.to(".img_outer-circle", {
//                   rotation: 360,
//                   scrollTrigger: {
//                     trigger: ".img_outer-circle",
//                     start: "top bottom",
//                     end: "bottom top",
//                     scrub: true,
//                   },
//                 });

//                 gsap.to(".img_inner-circle", {
//                   rotation: -360,
//                   scrollTrigger: {
//                     trigger: ".img_inner-circle",
//                     start: "top bottom",
//                     end: "bottom top",
//                     scrub: true,
//                     markers: false,
//                   },
//                 });

//                 // final section animations
//                 ScrollTrigger.create({
//                   trigger: ".about-section",
//                   start: "top 65%",
//                   once: true,
//                   duration: 1,
//                   onEnter: () => {
//                     updateNumbers();
//                   },
//                 });

//                 setTimeout(() => {
//                   targetValues = [10, 10, 150, 25]; // Adjust target values as needed
//                   updateNumbers();
//                 }, 1900);
//               },
//             });
//           },
//         });
//       },
//     });
//   },
// });

  




gsap.to('.home-imp-image', {
    opacity: 1, // Fade in
    y: 0, // Slide down
    ease: 'power2.out', // Easing function
    duration: 1.5 // Animation duration in seconds
  });
  gsap.to('.home-imp-image', {
    rotation: 360, // Rotate 360 degrees
    repeat: -1, // Infinite repeat
    ease: 'linear', // Linear easing for a constant speed
    duration: 2 // Animation duration in seconds
  });
  gsap.to('.home-imp-image1', {
    rotation: -360, // Rotate 360 degrees
    repeat: -1, // Infinite repeat
    ease: 'linear', // Linear easing for a constant speed
    duration: 2 // Animation duration in seconds
  });

gsap.to(".home-wo-ani", {
    opacity: 0.5,
    scrollTrigger: {
      trigger: ".home-wo-ani",
      star: 'top top', // Trigger animation when the top of the element reaches the center of the viewport
      end: 'top top', // End animation when the center of the element reaches the center of the viewport
      scrub: true // Smoothly animate in sync with scrolling
    }
  });
  // section-1 ends 
   document.addEventListener("DOMContentLoaded", function () {
      var gifs = document.querySelectorAll(".gif");
      var texts = document.querySelectorAll(".whatwedo-action li");

      function showGif(index) {
        gifs.forEach(function (gif) {
          gif.style.display = "none";
        });
        gifs[index].style.display = "block";

        showText(index);
      }

      function showText(index) {
        texts.forEach(function (text, i) {
          if (i === index) {
            text.classList.remove("inactiveText");
            text.classList.add("activeText");
          } else {
            text.classList.remove("activeText");
            text.classList.add("inactiveText");
          }
        });
      }

      var currentIndex = 0;

      function rotateGifs() {
        function showNextGif() {
          showGif(currentIndex);

          currentIndex = (currentIndex + 1) % gifs.length;
          setTimeout(showNextGif, 3000); // Change gif every 3 seconds
        }

        showNextGif();
      }

      rotateGifs();
    });
    
// Banner Design Text

gsap.to(".headingSmall", {
  delay: 0.1,
  left: "-100vw"
});
gsap.to(".headingSmall", {
  delay: 0.7,
  duration: 1.8,
  left: 0,
  opacity: 1
});
gsap.to(".headingSmall", {
  delay: 0.2,
  opacity: 0
});

// Banner Small Text
gsap.to(".headingText", {
  delay: 1.2,
  opacity: 0
});
gsap.to(".headingText", {
  delay: 0.1,
  left: "-100vw"
});
gsap.to(".headingText", {
  delay: 0.7,
  duration: 1.8,
  left: 0,
  opacity: 1
});
    // section 3 ends 
    
// section 2
document.addEventListener("DOMContentLoaded", function () {
    var gifs = document.querySelectorAll(".gif");
    var texts = document.querySelectorAll(".whatwedo-action li");
  
    function showGif(index) {
      gifs.forEach(function (gif) {
        gif.style.display = "none";
      });
      gifs[index].style.display = "block";
  
      showText(index);
    }
  
    function showText(index) {
      texts.forEach(function (text, i) {
        if (i === index) {
          text.classList.remove("inactiveText");
          text.classList.add("activeText");
        } else {
          text.classList.remove("activeText");
          text.classList.add("inactiveText");
        }
      });
    }
  
    var currentIndex = 0;
  
    function rotateGifs() {
      function showNextGif() {
        showGif(currentIndex);
  
        currentIndex = (currentIndex + 1) % gifs.length;
        setTimeout(showNextGif, 3000); // Change gif every 3 seconds
      }
  
      showNextGif();
    }
  
    rotateGifs();
  });
// section 2  ends  
 
// section 5
// TypeScript

// ‎
var typing = new Typed(".texted", {
    strings: [,"-DEVELOPERS.", "-DESIGNERS." ,"-ANALYST.","-TESTER."],
    typeSpeed: 80,
    backSpeed: 40,
    loop: true
  });
  
  // GSAP
  gsap.registerPlugin(ScrollTrigger);
  const introsplitTypes = document.querySelectorAll(".left-part h1");
  introsplitTypes.forEach((char, i) => {
    const i_text = new SplitType(char);
    gsap.to(i_text.chars, {
      y: 0,
      stagger: 0.08, // text splitting transition
      duration: 0.3 // full text duration
    });
  });
//   section 5 ends 
 






