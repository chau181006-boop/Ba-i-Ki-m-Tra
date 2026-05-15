import { useEffect, useRef, useState } from 'react';

interface UseCounterAnimationOptions {
  duration?: number;
  easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
  delay?: number;
}

export const useCounterAnimation = (
  targetValue: number,
  { duration = 800, easing = 'easeOut', delay = 0 }: UseCounterAnimationOptions = {}
) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            setTimeout(() => {
              setIsVisible(true);
              hasAnimated.current = true;
            }, delay);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [delay]);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const startValue = 0;
    const change = targetValue - startValue;

    const easeFunctions = {
      linear: (t: number) => t,
      easeIn: (t: number) => t * t,
      easeOut: (t: number) => t * (2 - t),
      easeInOut: (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    };

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeFunctions[easing](progress);
      const currentValue = Math.floor(startValue + change * easedProgress);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(targetValue);
      }
    };

    animate();
  }, [isVisible, targetValue, duration, easing]);

  return { count, elementRef };
};

// Component version for multiple counters
export const useCounterAnimations = () => {
  useEffect(() => {
    const counters = document.querySelectorAll('.counter .count');
    let counted = 0;

    const handleScroll = () => {
      if (counted === 0) {
        const scrollTop = window.pageYOffset;
        
        counters.forEach((counter) => {
          const element = counter as HTMLElement;
          const offsetTop = element.getBoundingClientRect().top + scrollTop;
          
          if (scrollTop + window.innerHeight > offsetTop) {
            const targetValue = parseInt(element.getAttribute('data-count') || '0');
            const duration = 800;
            const startTime = Date.now();
            
            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easedProgress = progress * (2 - progress); // easeOut
              const currentValue = Math.floor(targetValue * easedProgress);
              
              element.textContent = currentValue.toString();
              
              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                element.textContent = targetValue.toString();
              }
            };
            
            animate();
          }
        });
        
        counted = 1;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};