import "./style.css";
import { gsap } from "gsap";

// gsap.from(".box", {
//   x: 300,
//   rotation: 720,
//   duration: 8,
//   ease: "bounce.out",
// });

// gsap.fromTo(
//   ".box",
//   { opacity: 0, scale: 0.5 },
//   { opacity: 1, scale: 1, duration: 1 },
// );

let obj = { score: 0 };

gsap.to(obj, {
  score: 500,
  duration: 3,
  onUpdate: () => {
    console.log(Math.round(obj.score));
  },
});
