// Initialize a new Lenis instance for smooth scrolling
const lenis = new Lenis();

// Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
lenis.on('scroll', ScrollTrigger.update);

// Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
// This ensures Lenis's smooth scroll animation updates on each GSAP tick
gsap.ticker.add((time) => {
  lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);


gsap.registerPlugin(ScrollTrigger);

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".track-section",
    start: "top center",
    end: "bottom center",
    scrub: 1,
    pin: ".track"
  }
});

// Text reveal
tl.to(".title span", {
  opacity: 1,
  y: 0,
  stagger: 0.02,
  ease: "power2.out"
}, 0.3);

// Car 
tl.to(".car", {
  x: window.innerWidth + 300,
  ease: "none"
}, 0.19);

// Green bg
tl.to(".green-bg", {
  width: "110%",
  ease: "none"
}, 0.19);



// Reveal boxes
tl.to(".box1", {
  opacity: 1,
  y: 0,
  ease: "power2.out"
}, 0.5);

tl.to(".box2", {
  opacity: 1,
  y: 0,
  ease: "power2.out"
}, 0.6);

tl.to(".box3", {
  opacity: 1,
  y: 0,
  ease: "power2.out"
}, 0.7);

tl.to(".box4", {
  opacity: 1,
  y: 0,
  ease: "power2.out"
}, 0.8);