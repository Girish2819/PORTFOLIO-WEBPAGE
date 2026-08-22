import React from "react";
import { useScrollAnimationWithRef } from "../hooks/useScrollAnimation";

const ScrollReveal = ({ children, className = "", style, delay = 0 }) => {
  const [setRef, isVisible, visibilityProgress] = useScrollAnimationWithRef(0.08, delay);
  const progress = isVisible ? visibilityProgress : 0;

  return (
    <div
      ref={setRef}
      className={`scroll-reveal ${className}`}
      style={{
        ...style,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 2}rem)`,
        boxShadow: `0 ${progress * 24}px ${progress * 40}px rgba(0,0,0,${progress * 0.35})`,
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
