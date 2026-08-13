gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin);

const animate = document.querySelectorAll(".st63");
gsap.from(animate, { drawSVG: '0% 0%', duration: 9, ease: "power3.inOut" });

gsap.fromTo(
  ".st3, .st62",
  {
    opacity: 0,
    fill: "green"
  },
  {
    opacity: 1,
    fill: "green",
    duration: 2,
    delay: 4,
    ease: "power1.inOut"
  }
);


function ran() {
  alert("given")
}

console.log(window)


// 1. Make sure GSAP can find the start point of the path dynamically
const focusPath = document.getElementById('focusPath');
const startPoint = focusPath.getPointAtLength(0); // {x: 1285.6, y: 14.3} in viewBox units

// 2. Target the group that contains everything you want to zoom
//    (in your file this is <g id="Paths">)
const zoomGroup = document.getElementById('Paths');

// 3. Anchor transforms to the SVG's viewBox coordinate system,
//    not the group's own bounding box
zoomGroup.style.transformBox = 'view-box';
gsap.set(zoomGroup, { transformOrigin: '0px 0px' });

// 4. Helper: convert a target point + zoom level into translate/scale
//    so that point ends up centered in the 1920x1080 viewBox
function camXY(px, py, scale) {
  const vbWidth = 1920, vbHeight = 1080;
  return {
    x: vbWidth / 4 - px * scale,
    y: vbHeight / 1 - py * scale,
    scale
  };
}


// 5. Animate into it
gsap.to(zoomGroup, {
  ...camXY(startPoint.x, startPoint.y, 30), // 4 = zoom level, tweak as needed
  duration: 2, delay: 8,
  ease: 'power4.inOut',

});

gsap.to(".back", {
  opacity: 0,
  delay: 6
})

// gsap.to()


// 2nd focus point 
const secondFocus = document.getElementById("second");
const startPointSecond = secondFocus.getPointAtLength(0);

const zoomGroupSecond = document.getElementById('Paths');

zoomGroupSecond.style.transformBox = 'view-box';
gsap.set(zoomGroupSecond, { transformOrigin: '0px 0px' });

function camXYSecond(px, py, scale) {
  const vbWidth = 1920, vbHeight = 1080;
  return {
    x: vbWidth / 4 - px * scale,
    y: vbHeight / 1 - py * scale,
    scale
  };
}

gsap.to(zoomGroup, {
  duration: 2, delay: 8,
  ease: 'power4.inOut',
  scrollTrigger: {
    target: ".second",
    start: "top 90%",
    scrub: true,

    onEnter: () => {
      gsap.to(zoomGroup, {
        ...camXYSecond(startPoint.x, startPoint.y, 30),
        duration: 2,
        ease: "power4.inOut"
      });
    }
  }

});

