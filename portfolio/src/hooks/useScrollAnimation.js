import { useState, useEffect, useRef } from 'react';

export const useScrollAnimation = (threshold = 0.1, delay = 0) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      { threshold }
    );

    const element = document.getElementById('scroll-target');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [threshold, delay]);

  return isVisible;
};

export const useScrollAnimationWithRef = (threshold = 0.1, delay = 0) => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibilityProgress, setVisibilityProgress] = useState(0);
  const [ref, setRef] = useState(null);
  const revealCountRef = useRef(0);
  const [revealTick, setRevealTick] = useState(0); // increments once per genuine reveal

  useEffect(() => {
    if (!ref) return;

    let revealTimer;
    let frame;

    const updateVisibilityProgress = () => {
      const bounds = ref.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0));
      setVisibilityProgress(Math.min(1, visibleHeight / Math.max(bounds.height, 1)));
      frame = null;
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateVisibilityProgress);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealTimer = setTimeout(() => {
            setIsVisible(true);
            revealCountRef.current += 1;
            setRevealTick(revealCountRef.current);
          }, delay);
        } else {
          clearTimeout(revealTimer);
          setIsVisible(false);
          setVisibilityProgress(0);
        }
      },
      { threshold }
    );

    observer.observe(ref);
    updateVisibilityProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      clearTimeout(revealTimer);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [ref, threshold, delay]);

  return [setRef, isVisible, visibilityProgress, revealTick];
};