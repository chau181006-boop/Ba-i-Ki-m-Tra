import { useEffect, useRef, useState } from 'react';

interface SkillItem {
  name: string;
  value: number;
  color: string;
}

interface UseSkillAnimationOptions {
  colors?: string[];
  animationDuration?: number;
  threshold?: number;
}

export const useSkillAnimation = ({
  colors = ['#bce70c', '#ff759c', '#00cc97', '#ffdb59', '#6f39fd'],
  animationDuration = 20,
  threshold = 0.3,
}: UseSkillAnimationOptions = {}) => {
  const containerRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const progressItems = container.querySelectorAll('.progress-item');
    if (progressItems.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            
            progressItems.forEach((item, index) => {
              const skillName = item.getAttribute('data-skill');
              const skillValue = parseInt(item.getAttribute('data-value') || '0');
              const color = colors[index % colors.length];

              // Add skill label if not exists
              let label = item.querySelector('.skill-label');
              if (!label && skillName) {
                label = document.createElement('div');
                label.className = 'skill-label';
                label.textContent = skillName;
                item.appendChild(label);
              }

              // Animate progress
              let count = 0;
              const interval = setInterval(() => {
                if (count >= skillValue) {
                  clearInterval(interval);
                } else {
                  count++;
                  const htmlElement = item as HTMLElement;
                  htmlElement.style.background = `conic-gradient(${color} ${count}%, #EDF0F4 ${count}%)`;
                  htmlElement.setAttribute('data-value', count.toString());
                }
              }, animationDuration);
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    observer.observe(container);

    return () => {
      if (container) {
        observer.unobserve(container);
      }
    };
  }, [colors, animationDuration, threshold]);

  return containerRef;
};

// Hook for individual skill bar
export const useIndividualSkillAnimation = (
  skillValue: number,
  color: string,
  { animationDuration = 20, delay = 0 }: { animationDuration?: number; delay?: number } = {}
) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            setTimeout(() => {
              setAnimated(true);
            }, delay);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [animated, delay]);

  useEffect(() => {
    if (!animated) return;

    let count = 0;
    const interval = setInterval(() => {
      if (count >= skillValue) {
        clearInterval(interval);
      } else {
        count++;
        setCurrentValue(count);
        if (elementRef.current) {
          elementRef.current.style.background = `conic-gradient(${color} ${count}%, #EDF0F4 ${count}%)`;
        }
      }
    }, animationDuration);

    return () => clearInterval(interval);
  }, [animated, skillValue, color, animationDuration]);

  return { elementRef, currentValue };
};