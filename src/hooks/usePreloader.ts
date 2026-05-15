import { useEffect, useState } from 'react';

interface UsePreloaderOptions {
  delay?: number;
  onAnimationComplete?: () => void;
}

export const usePreloader = ({
  delay = 1200,
  onAnimationComplete,
}: UsePreloaderOptions = {}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [animationPhase, setAnimationPhase] = useState<'loading' | 'transition' | 'complete'>('loading');

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationPhase('transition');
      
      // Wait for animation to complete
      setTimeout(() => {
        setIsLoading(false);
        setAnimationPhase('complete');
        
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }, 1400); // Total animation time
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, onAnimationComplete]);

  return { isLoading, animationPhase };
};

// Hook for GSAP-based preloader (if GSAP is available)
export const useGSAPPreloader = (onAnimationComplete?: () => void) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if GSAP is available
    if (typeof window === 'undefined' || !(window as any).gsap) {
      // Fallback to simple timeout
      const timer = setTimeout(() => {
        setIsLoading(false);
        if (onAnimationComplete) onAnimationComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }

    const gsap = (window as any).gsap;
    const svg = document.getElementById('loade-svg');
    
    if (!svg) return;

    const shapes = {
      start: 'M0 502S175 272 500 272s500 230 500 230V0H0Z',
      end: 'M0 2S175 1 500 1s500 1 500 1V0H0Z',
    };

    const tl = gsap.timeline();

    tl.to('.loading', {
      delay: 1.2,
      y: -50,
      opacity: 0,
      duration: 0.6,
    })
      .to(svg, {
        duration: 0.6,
        attr: { d: shapes.start },
        ease: 'power1.easeIn',
      })
      .to(svg, {
        duration: 0.6,
        attr: { d: shapes.end },
        ease: 'power1.easeOut',
      })
      .to('.preloader', {
        y: -1000,
        duration: 0.8,
        onComplete: () => {
          setIsLoading(false);
          if (onAnimationComplete) onAnimationComplete();
        },
      })
      .set('.preloader', {
        zIndex: -1,
        display: 'none',
      });

    return () => {
      tl.kill();
    };
  }, [onAnimationComplete]);

  return { isLoading };
};