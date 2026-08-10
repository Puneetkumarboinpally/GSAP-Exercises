import "./style.css";
import { gsap } from "gsap";

const counter = document.querySelector(".loader-count h2");

const tl = gsap.timeline({ paused: true });

const obj = { value: 0 };

gsap.to(obj, {
  value: 100,
  duration: 1.7,
  ease: "none",
  onUpdate: () => {
    counter.textContent = `${Math.round(obj.value)}%`;
  },
  onComplete: () => {
    gsap.to(counter, {
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      onComplete: () => {
        tl.play();
      },
    });
  },
});

gsap.set(".heading h1", {
  yPercent: 100,
  opacity: 0,
});

gsap.set(".heading p", {
  yPercent: -100,
  opacity: 0,
});

tl.to(".loader", {
  yPercent: 100,
  duration: 1.2,
  ease: "power3.out",
})
  .from(
    ".hero-section img",
    {
      scale: 1.5,
      duration: 1.2,
      ease: "expo-out",
    },
    "-=1.1",
  )
  .to(
    ".heading h1",
    {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    },
    "-=0.9",
  )
  .to(
    ".heading p",
    {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    },
    "-=0.4",
  );
