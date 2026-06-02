/* ============================================
   GSAP Animation Utilities
   Reusable animation functions for the dashboard
   ============================================ */

import gsap from 'gsap';

/**
 * Fade-in-up entrance animation for elements
 * @param {HTMLElement|string} elements - Target elements
 * @param {number} stagger - Stagger delay between elements
 * @param {number} duration - Animation duration
 */
export const fadeInUp = (elements, stagger = 0.1, duration = 0.6) => {
  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: 'power3.out',
    }
  );
};

/**
 * Stagger animation for dashboard cards
 * @param {HTMLElement|string} cards - Target card elements
 */
export const staggerCards = (cards) => {
  gsap.fromTo(
    cards,
    {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
    }
  );
};

/**
 * Slide-down animation for navbar
 * @param {HTMLElement} element - Navbar element
 */
export const slideDown = (element) => {
  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: -20,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
    }
  );
};

/**
 * Sidebar expand/collapse animation
 * @param {HTMLElement} element - Sidebar element
 * @param {boolean} expanded - Whether sidebar is expanding
 */
export const expandCollapse = (element, expanded) => {
  gsap.to(element, {
    width: expanded ? 260 : 80,
    duration: 0.4,
    ease: 'power2.inOut',
  });
};

/**
 * Dropdown submenu toggle animation
 * @param {HTMLElement} submenu - Submenu container
 * @param {HTMLElement} arrow - Arrow icon element
 * @param {boolean} open - Whether dropdown is opening
 */
export const dropdownToggle = (submenu, arrow, open) => {
  if (open) {
    // Set to auto height
    gsap.set(submenu, { height: 'auto', display: 'block' });
    const fullHeight = submenu.scrollHeight;
    gsap.fromTo(
      submenu,
      { height: 0, opacity: 0 },
      {
        height: fullHeight,
        opacity: 1,
        duration: 0.35,
        ease: 'power2.out',
      }
    );
  } else {
    gsap.to(submenu, {
      height: 0,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        gsap.set(submenu, { display: 'none' });
      },
    });
  }

  // Arrow rotation
  if (arrow) {
    gsap.to(arrow, {
      rotation: open ? 180 : 0,
      duration: 0.3,
      ease: 'power2.inOut',
    });
  }
};

/**
 * Fade-in animation for page sections
 * @param {HTMLElement|string} elements - Target section elements
 */
export const fadeInSections = (elements) => {
  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 20,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
    }
  );
};

/**
 * Scale hover effect - call on mouseenter
 * @param {HTMLElement} element - Target element
 */
export const hoverScale = (element) => {
  gsap.to(element, {
    scale: 1.03,
    duration: 0.3,
    ease: 'power2.out',
  });
};

/**
 * Scale reset - call on mouseleave
 * @param {HTMLElement} element - Target element
 */
export const hoverScaleReset = (element) => {
  gsap.to(element, {
    scale: 1,
    duration: 0.3,
    ease: 'power2.out',
  });
};
