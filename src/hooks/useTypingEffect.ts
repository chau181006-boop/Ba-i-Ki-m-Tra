import { useEffect, useRef } from 'react';

interface UseTypingEffectOptions {
  strings: string[];
  loop?: boolean;
  typeSpeed?: number;
  backSpeed?: number;
}

export const useTypingEffect = ({
  strings,
  loop = true,
  typeSpeed = 100,
  backSpeed = 50,
}: UseTypingEffectOptions) => {
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !strings.length) return;

    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      const currentString = strings[stringIndex];
      
      if (isDeleting) {
        element.textContent = currentString.substring(0, charIndex - 1);
        charIndex--;
      } else {
        element.textContent = currentString.substring(0, charIndex + 1);
        charIndex++;
      }

      let typeDelay = isDeleting ? backSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentString.length) {
        typeDelay = 2000; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        if (!loop && stringIndex === 0) return;
      }

      timeout = setTimeout(type, typeDelay);
    };

    type();

    return () => clearTimeout(timeout);
  }, [strings, loop, typeSpeed, backSpeed]);

  return elementRef;
};