import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './ScrollFloat.css';

gsap.registerPlugin(ScrollTrigger);

const ScrollFloat = ({
  children,
  scrollContainerRef,
  containerClassName = '',
  textClassName = '',
  animationDuration = 1,
  ease = 'back.inOut(2)',
  scrollStart = 'center bottom+=50%',
  scrollEnd = 'bottom bottom-=40%',
  stagger = 0.03
}) => {
  const containerRef = useRef(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split('').map((char, index) => (
      <span className="char" key={index}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  }, [children]);

 useEffect(() => {
  const el = containerRef.current;
  if (!el) return;

  const scroller =
    scrollContainerRef?.current || window;

  const charElements = el.querySelectorAll(".char");

  gsap.fromTo(
    charElements,
    {
      opacity: 0,
      y: 120,
      scaleY: 2,
      scaleX: 0.7,
      transformOrigin: "50% 0%",
    },
    {
      opacity: 1,
      y: 0,
      scaleY: 1,
      scaleX: 1,
      duration: animationDuration,
      ease,
      stagger,

      scrollTrigger: {
        trigger: el,
        scroller,
        start: "top 80%",
        toggleActions: "play none none reverse",
        once: true,
      },
    }
  );

  return () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}, [
  scrollContainerRef,
  animationDuration,
  ease,
  stagger,
]);

  return (
    <h2 ref={containerRef} className={`scroll-float ${containerClassName}`}>
      <span className={`scroll-float-text ${textClassName}`}>{splitText}</span>
    </h2>
  );
};

export default ScrollFloat;
