import { useEffect } from 'react';
import { startSmoothScroll, stopSmoothScroll } from '../../utils/smoothScroll';

/** Включва плавния скрол за целия сайт. */
export function SmoothScroll() {
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);

  return null;
}
