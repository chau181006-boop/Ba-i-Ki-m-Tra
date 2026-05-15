# React Hooks for Arya Stone Application

This directory contains custom React hooks that replace the functionality from `public/assets/javascript/script.js`. These hooks provide React-idiomatic ways to handle animations, interactions, and UI components.

## Available Hooks

### 1. `useScriptAnimations`
The main hook that initializes all animations and interactions after React renders. This is the primary replacement for `script.js`.

```tsx
import { useScriptAnimations } from './hooks';

function App() {
  useScriptAnimations();
  // ... rest of your component
}
```

**Features initialized:**
- Scroll animations (fade_up, fade_down, zoom_in, etc.)
- Counter animation
- Menu toggle
- Tabs
- Infinite marquee
- Bottom to top button
- Header scroll class
- Active menu highlighting
- Slick carousel (if jQuery is available)
- Magnific Popup (if jQuery is available)

### 2. `useTypingEffect`
Creates a typing animation effect for text.

```tsx
import { useTypingEffect } from './hooks';

function MyComponent() {
  const typingRef = useTypingEffect({
    strings: ['Hello', 'World', 'React'],
    loop: true,
    typeSpeed: 100,
    backSpeed: 50,
  });

  return <span ref={typingRef} />;
}
```

### 3. `useScrollAnimation` & `useScrollAnimations`
Handles scroll-triggered animations using Intersection Observer.

```tsx
import { useScrollAnimation, useScrollAnimations } from './hooks';

// For single element
function MyComponent() {
  const elementRef = useScrollAnimation({
    threshold: 0.1,
    animationClass: 'show',
  });

  return <div ref={elementRef} className="fade_up">Content</div>;
}

// For multiple elements (call once)
useScrollAnimations(['.fade_up', '.fade_down', '.zoom_in']);
```

### 4. `useCounterAnimation` & `useCounterAnimations`
Animates numbers from 0 to a target value when scrolled into view.

```tsx
import { useCounterAnimation, useCounterAnimations } from './hooks';

// For single counter
function Counter({ value }: { value: number }) {
  const { count, elementRef } = useCounterAnimation(value, {
    duration: 800,
    easing: 'easeOut',
  });

  return <span ref={elementRef}>{count}</span>;
}

// For multiple counters (call once in App)
useCounterAnimations();
```

### 5. `useSkillAnimation` & `useIndividualSkillAnimation`
Animates circular skill bars with progress indicators.

```tsx
import { useSkillAnimation, useIndividualSkillAnimation } from './hooks';

// For container with multiple skill bars
function SkillsSection() {
  const containerRef = useSkillAnimation({
    colors: ['#bce70c', '#ff759c', '#00cc97'],
    animationDuration: 20,
    threshold: 0.3,
  });

  return (
    <div ref={containerRef} id="progress">
      <div className="progress-item" data-skill="Design" data-value={79} />
      <div className="progress-item" data-skill="Development" data-value={92} />
    </div>
  );
}
```

### 6. `useMenuToggle` & `useSimpleMenuToggle`
Handles mobile menu toggle functionality.

```tsx
import { useMenuToggle } from './hooks';

function Header() {
  const { isOpen, closeMenu, sideMenuRef } = useMenuToggle({
    menuToggleSelector: '#menu-toggle',
    sideMenuSelector: '.side-menu-main',
    hamburgerSelector: '.hamburger',
  });

  return (
    <nav ref={sideMenuRef} className={isOpen ? 'show' : ''}>
      {/* menu content */}
    </nav>
  );
}
```

### 7. `usePreloader` & `useGSAPPreloader`
Handles preloader animation.

```tsx
import { usePreloader, useGSAPPreloader } from './hooks';

function App() {
  const { isLoading, animationPhase } = usePreloader({
    delay: 1200,
    onAnimationComplete: () => console.log('Preloader done'),
  });

  // Or use GSAP version if GSAP is loaded
  // const { isLoading } = useGSAPPreloader(() => console.log('Done'));

  if (isLoading) {
    return <div className="preloader">Loading...</div>;
  }

  return <div>{/* main content */}</div>;
}
```

## Migration from script.js

The original `script.js` has been completely replaced with these React hooks. Here's what happened to each feature:

| Original Feature | React Hook Replacement |
|-----------------|----------------------|
| Typing text (ityped) | `useTypingEffect` |
| Scroll animations (IntersectionObserver) | `useScrollAnimations` |
| Preloader (GSAP) | `useGSAPPreloader` |
| Menu toggle | `useMenuToggle` |
| Counter animation | `useCounterAnimations` |
| Tabs | Included in `useScriptAnimations` |
| Pop videos (Magnific Popup) | Included in `useScriptAnimations` |
| Testimonial slider (Slick) | Included in `useScriptAnimations` |
| Infinite marquee | Included in `useScriptAnimations` |
| Skill bars circular | `useSkillAnimation` |
| Bottom to top button | Included in `useScriptAnimations` |
| Header scroll class | Included in `useScriptAnimations` |
| Active menu | Included in `useScriptAnimations` |

## Usage in App.tsx

The main `App.tsx` now uses `useScriptAnimations` to initialize all animations:

```tsx
import { useScriptAnimations } from "./hooks";

function App() {
  // Initialize all animations and interactions after React renders
  useScriptAnimations();

  return (
    // ... your app JSX
  );
}
```

## Benefits

1. **React-idiomatic**: Uses React hooks and follows React best practices
2. **Type-safe**: Full TypeScript support
3. **No jQuery dependencies**: Most functionality is now pure React/JavaScript
4. **Better performance**: Uses modern APIs like Intersection Observer
5. **Easier maintenance**: Code is organized into reusable hooks
6. **Proper cleanup**: Event listeners are properly cleaned up
7. **Works with React lifecycle**: Animations trigger after React renders

## Note on jQuery Plugins

Some features (Slick Carousel, Magnific Popup) still rely on jQuery plugins. The hooks check for jQuery availability and initialize these plugins if available. For a complete jQuery-free experience, consider replacing these with React alternatives:

- **Slick Carousel** → Consider using `react-slick` or `swiper`
- **Magnific Popup** → Consider using `react-image-gallery` or custom modal

## File Structure

```
src/
├── hooks/
│   ├── index.ts                    # Main export file
│   ├── useTypingEffect.ts          # Typing animation
│   ├── useScrollAnimation.ts       # Scroll animations
│   ├── useCounterAnimation.ts      # Counter animations
│   ├── useSkillAnimation.ts        # Skill bar animations
│   ├── useMenuToggle.ts            # Menu toggle
│   ├── usePreloader.ts             # Preloader
│   ├── useScriptAnimations.ts      # Main hook (combines all)
│   └── README.md                   # This file