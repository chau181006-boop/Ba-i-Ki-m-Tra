import { useEffect } from 'react';

/**
 * Custom hook to initialize all animations and interactions
 * after React has rendered the DOM elements.
 * This replaces the functionality from public/assets/javascript/script.js
 */
export const useScriptAnimations = () => {
  useEffect(() => {
    // Wait for React to finish rendering
    const initAnimations = () => {
      // 1. Initialize Scroll Animations (fade_up, fade_down, etc.)
      initScrollAnimations();

      // 2. Initialize Counter Animation
      initCounterAnimation();

      // 3. Initialize Menu Toggle
      initMenuToggle();

      // 4. Initialize Tabs
      initTabs();

      // 5. Initialize Infinite Marquee
      initInfiniteMarquee();

      // 6. Initialize Bottom to Top Button
      initBottomTopButton();

      // 7. Initialize Header Scroll Class
      initHeaderScroll();

      // 8. Initialize Active Menu
      initActiveMenu();

      // 9. Initialize Slick Carousel (if not already initialized by CSS)
      initSlickCarousel();

      // 10. Initialize Magnific Popup
      initMagnificPopup();
    };

    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(() => {
      requestAnimationFrame(initAnimations);
    });
  }, []);
};

// Scroll Animations using Intersection Observer
const initScrollAnimations = () => {
  const hiddenElements = document.querySelectorAll(
    '.fade_up, .fade_down, .zoom_in, .zoom_out, .fade_right, .fade_left, .flip_left, .flip_right, .flip_up, .flip_down'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        target.classList.toggle('show', isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  hiddenElements.forEach((el) => observer.observe(el));
};

// Counter Animation
const initCounterAnimation = () => {
  let counted = 0;

  const handleScroll = () => {
    if (counted === 0) {
      const counters = document.querySelectorAll('.counter .count');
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
};

// Menu Toggle
const initMenuToggle = () => {
  const $menuToggle = document.getElementById('menu-toggle');
  const $sideMenu = document.querySelector('.side-menu-main');
  const $hamburger = document.querySelector('.hamburger');
  const $menuItems = document.querySelectorAll('.menu-list-main li');

  if (!$menuToggle || !$sideMenu) return;

  // Menu item click - smooth scroll
  $menuItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();

      const link = item.querySelector('a');
      const href = link?.getAttribute('href');

      if (href) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }

      $sideMenu?.classList.remove('show');
      $hamburger?.classList.remove('is-active');
    });
  });

  // Toggle click
  $menuToggle.addEventListener('click', () => {
    $sideMenu?.classList.toggle('show');
    $hamburger?.classList.toggle('is-active', $sideMenu?.classList.contains('show'));
  });

  // Observe class changes
  new MutationObserver(() => {
    if (!$sideMenu?.classList.contains('show')) {
      $hamburger?.classList.remove('is-active');
    }
  }).observe($sideMenu, { attributes: true, attributeFilter: ['class'] });
};

// Tabs
const initTabs = () => {
  const tabButtons = document.querySelectorAll('.tab-btn-main a');

  tabButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();

      const tabId = button.getAttribute('data-tab');

      // Remove active class from all tabs and contents
      document.querySelectorAll('.tab-btn-main a').forEach((btn) => btn.classList.remove('tab-active'));
      document.querySelectorAll('.Tabcondent').forEach((content) => content.classList.remove('tab-active'));

      // Add active class to clicked tab and corresponding content
      button.classList.add('tab-active');
      if (tabId) {
        document.getElementById(tabId)?.classList.add('tab-active');
      }
    });
  });
};

// Infinite Marquee
const initInfiniteMarquee = () => {
  document.querySelectorAll('.logos').forEach((logosContainer) => {
    const copy = logosContainer.querySelector('.logos-slide')?.cloneNode(true);
    if (copy) {
      logosContainer.appendChild(copy);
    }
  });
};

// Bottom to Top Button
const initBottomTopButton = () => {
  const button = document.querySelector('.bottom-top-button');

  if (!button) return;

  window.addEventListener('scroll', () => {
    const htmlButton = button as HTMLElement;
    htmlButton.classList.toggle('d-none', window.pageYOffset <= 100);
  });

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

// Header Scroll Class
const initHeaderScroll = () => {
  const header = document.querySelector('header');

  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
};

// Active Menu
const initActiveMenu = () => {
  const menuButtons = document.querySelectorAll('.menu-btn');
  const sections = document.querySelectorAll('.active_menus');

  const activeMenu = () => {
    let len = sections.length;
    while (len--) {
      const section = sections[len] as HTMLElement;
      if (window.scrollY + 97 >= section.offsetTop) {
        menuButtons.forEach((btn) => btn.classList.remove('active'));
        menuButtons[len]?.classList.add('active');
        break;
      }
    }
  };

  window.addEventListener('scroll', activeMenu);
  activeMenu(); // Initial call
};

// Slick Carousel (if not handled by CSS)
const initSlickCarousel = () => {
  // Check if jQuery and Slick are available
  const $ = (window as any).jQuery;
  if ($ && $.fn?.slick) {
    $('.testimonial').slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      arrows: false,
      dots: true,
      speed: 1000,
    });
  }
  // If Slick is not available, the CSS should handle the basic display
};

// Magnific Popup (if not handled by direct click handlers)
const initMagnificPopup = () => {
  // Check if jQuery and Magnific Popup are available
  const $ = (window as any).jQuery;
  if ($ && $.fn?.magnificPopup) {
    $('.vimeo').magnificPopup({
      type: 'iframe',
    });

    $('.youtube').magnificPopup({
      type: 'iframe',
    });

    $('.soundcloud').magnificPopup({
      type: 'iframe',
    });
  }
};
