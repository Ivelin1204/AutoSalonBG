import Lenis from 'lenis';

/**
 * Плавен скрол (Lenis): колелцето на мишката не мести страницата на резки стъпки,
 * а я "доплъзга" плавно. Тъчпадът и телефонът скролват по нормалния начин.
 * При включено "намалено движение" на устройството Lenis сам изключва ефекта.
 */
let lenis: Lenis | null = null;

export function startSmoothScroll(): void {
  if (lenis) return;
  lenis = new Lenis({
    autoRaf: true,
    // Елементи със собствен скрол (чат, падащи менюта, прозорци) скролват нормално
    allowNestedScroll: true,
  });
}

export function stopSmoothScroll(): void {
  lenis?.destroy();
  lenis = null;
}

/** Височина на фиксирания хедър — за да не остава началото на секцията под него. */
function headerOffset(): number {
  return document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
}

/** Плавно до елемент, точно под хедъра. */
export function scrollToElement(element: HTMLElement): void {
  const offset = -headerOffset();
  if (lenis) {
    lenis.scrollTo(element, { offset });
    return;
  }
  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/** Най-горе на страницата. immediate — без анимация (при смяна на страницата). */
export function scrollToTop(immediate = false): void {
  if (lenis) {
    lenis.scrollTo(0, { immediate, force: true });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'instant' : 'smooth' });
}

/** Спира скрола на страницата, докато е отворен прозорец. */
export function lockScroll(): () => void {
  if (lenis) {
    lenis.stop();
    return () => lenis?.start();
  }
  const previous = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  return () => {
    document.body.style.overflow = previous;
  };
}
