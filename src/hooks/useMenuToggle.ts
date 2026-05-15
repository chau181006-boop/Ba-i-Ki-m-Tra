import { useEffect, useRef, useState } from 'react';

interface UseMenuToggleOptions {
  menuToggleSelector?: string;
  sideMenuSelector?: string;
  hamburgerSelector?: string;
  menuListSelector?: string;
}

export const useMenuToggle = ({
  menuToggleSelector = '#menu-toggle',
  sideMenuSelector = '.side-menu-main',
  hamburgerSelector = '.hamburger',
  menuListSelector = '.menu-list-main li',
}: UseMenuToggleOptions = {}) => {
  const [isOpen, setIsOpen] = useState(false);
  const sideMenuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const menuToggle = document.querySelector(menuToggleSelector);
    const sideMenu = document.querySelector(sideMenuSelector);
    const hamburger = document.querySelector(hamburgerSelector);
    const menuItems = document.querySelectorAll(menuListSelector);

    if (!menuToggle || !sideMenu) return;

    sideMenuRef.current = sideMenu as HTMLElement;

    // Handle menu toggle click
    const handleToggleClick = () => {
      setIsOpen((prev) => !prev);
    };

    // Handle menu item click
    const handleMenuItemClick = (e: Event) => {
      e.preventDefault();
      
      const target = e.currentTarget as HTMLElement;
      const link = target.querySelector('a');
      const href = link?.getAttribute('href');
      
      if (href) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }

      // Close menu
      setIsOpen(false);
    };

    // Add event listeners
    menuToggle.addEventListener('click', handleToggleClick);
    menuItems.forEach((item) => {
      item.addEventListener('click', handleMenuItemClick);
    });

    // Observe class changes on side menu
    const observer = new MutationObserver(() => {
      const hasShowClass = sideMenu.classList.contains('show');
      setIsOpen(hasShowClass);
      
      if (hamburger) {
        hamburger.classList.toggle('is-active', hasShowClass);
      }
    });

    observer.observe(sideMenu, { attributes: true, attributeFilter: ['class'] });

    // Cleanup
    return () => {
      menuToggle.removeEventListener('click', handleToggleClick);
      menuItems.forEach((item) => {
        item.removeEventListener('click', handleMenuItemClick);
      });
      observer.disconnect();
    };
  }, [menuToggleSelector, sideMenuSelector, hamburgerSelector, menuListSelector]);

  const closeMenu = () => {
    setIsOpen(false);
    if (sideMenuRef.current) {
      sideMenuRef.current.classList.remove('show');
    }
  };

  return { isOpen, closeMenu, sideMenuRef };
};

// Simple version for individual use
export const useSimpleMenuToggle = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return { isOpen, toggleMenu, closeMenu, menuRef };
};