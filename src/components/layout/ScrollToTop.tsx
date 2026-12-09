import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTop } from '../../utils/smoothScroll';

/** Връща страницата най-горе при всяка смяна на маршрута. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop(true);
  }, [pathname]);

  return null;
}
