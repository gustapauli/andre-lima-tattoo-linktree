import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prevent accidental pinch-zoom & gesture-zoom on mobile browsers (including iOS Safari)
if (typeof document !== 'undefined') {
  const preventGesture = (e: Event) => {
    e.preventDefault();
  };

  document.addEventListener('gesturestart', preventGesture, { passive: false });
  document.addEventListener('gesturechange', preventGesture, { passive: false });
  document.addEventListener('gestureend', preventGesture, { passive: false });

  document.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length > 1) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  // Prevent ctrl/cmd + wheel desktop/trackpad accidental zoom inside embedded mobile webviews
  document.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey && window.matchMedia('(pointer: coarse)').matches) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  // Prevent double-tap zoom on iOS Safari without delaying normal button clicks
  let lastTouchEnd = 0;
  document.addEventListener(
    'touchend',
    (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 280) {
        const target = e.target as HTMLElement | null;
        const isInteractive = target?.closest('a, button, input, textarea, [role="slider"]');
        if (!isInteractive) {
          e.preventDefault();
        }
      }
      lastTouchEnd = now;
    },
    { passive: false }
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
