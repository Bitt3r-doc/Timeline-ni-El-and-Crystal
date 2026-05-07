const plane = document.getElementById("plane");
let step = 0;

const path = [
  { x: -230, y: 140 },     
  { x: 965, y: 675 },
  { x: -230, y: 1335 },
  { x: 965, y: 1795},
  { x: -230, y: 2275 },
  { x: 965, y: 2935 },
  { x: -230, y: 3395 },
];

// DEFAULT POSITION
plane.style.left = path[0].x + "px";
plane.style.top = path[0].y + "px";

const extraScroll = 800;

plane.addEventListener("click", () => {

  step++;

  if (step >= path.length) step = 0;

  // move pin
  plane.style.left = path[step].x + "px";
  plane.style.top = path[step].y + "px";

  // scroll
  const planeRect = plane.getBoundingClientRect();

  const scrollY =
    window.scrollY +
    planeRect.top -
    window.innerHeight / 2 +
    planeRect.height / 2 +
    extraScroll;

  window.scrollTo({
    top: scrollY,
    behavior: "smooth"
  });

});
