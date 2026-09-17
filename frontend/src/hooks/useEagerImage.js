import { useEffect, useRef, useState } from 'react';

/**
 * useEagerImage — warms an image into the browser cache *ahead* of the user.
 *
 * Instead of waiting for the <img> to scroll into view (native lazy loading,
 * which fires far too late for a full-bleed hero photo), this starts the
 * download while the target section is still several viewports away. By the
 * time the chapter is actually reached the bytes are already in cache and the
 * photo paints instantly.
 *
 * Two independent triggers race each other — whichever fires first wins:
 *   1. Proximity — an IntersectionObserver with a large rootMargin around the
 *      target section. Self-maintaining: no hard-coded scroll percentages.
 *   2. Idle — once the page has settled and the user has begun scrolling at
 *      all, fetch during idle time so a slow reader never sees a blank frame.
 *
 * Skipped entirely on Save-Data or 2G connections, where the native `loading`
 * attribute remains the correct behaviour.
 *
 * @param {string} src            image to warm
 * @param {object} options
 * @param {React.RefObject} options.targetRef  section the image lives in
 * @param {string} options.rootMargin          how early to start (default 2.5 viewports)
 * @param {number} options.idleDelay           ms after first scroll before the idle fallback
 * @returns {[React.RefObject, boolean]}       [sentinelRef, isLoaded]
 */
export default function useEagerImage(src, options = {}) {
  const {
    targetRef = null,
    rootMargin = '250% 0px 250% 0px',
    idleDelay = 1500,
  } = options;

  const sentinelRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!src || typeof window === 'undefined') return undefined;

    // Respect data-saver / very slow connections — let native lazy loading handle it.
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) {
      // Hand control back to the native `loading` attribute — but still report
      // "ready" so a consumer gating visibility on this flag doesn't hide the
      // image forever.
      setLoaded(true);
      return undefined;
    }

    let cancelled = false;
    const cleanups = [];

    const start = () => {
      if (startedRef.current || cancelled) return;
      startedRef.current = true;

      const img = new Image();
      img.decoding = 'async';
      img.fetchPriority = 'low';
      img.onload = () => {
        if (cancelled) return;
        // decode() keeps the main thread from stalling on first paint
        if (typeof img.decode === 'function') {
          img.decode().then(
            () => !cancelled && setLoaded(true),
            () => !cancelled && setLoaded(true)
          );
        } else {
          setLoaded(true);
        }
      };
      img.onerror = () => !cancelled && setLoaded(true); // fail open — show the <img> and let it retry
      img.src = src;
    };

    // Already cached from a previous visit? Resolve immediately.
    const probe = new Image();
    probe.src = src;
    if (probe.complete && probe.naturalWidth > 0) {
      startedRef.current = true;
      setLoaded(true);
      return () => { cancelled = true; };
    }

    // ── Trigger 1: proximity ────────────────────────────────────────────
    const watched = targetRef?.current || sentinelRef.current;
    if (watched && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            start();
            io.disconnect();
          }
        },
        { rootMargin, threshold: 0 }
      );
      io.observe(watched);
      cleanups.push(() => io.disconnect());
    } else {
      start(); // no IO support — just warm it
    }

    // ── Trigger 2: idle, once the user shows intent to scroll ───────────
    let idleHandle;
    const onFirstScroll = () => {
      window.removeEventListener('scroll', onFirstScroll);
      const schedule = window.requestIdleCallback || ((fn) => window.setTimeout(fn, idleDelay));
      idleHandle = schedule(start, { timeout: idleDelay * 3 });
    };
    window.addEventListener('scroll', onFirstScroll, { passive: true, once: true });
    cleanups.push(() => {
      window.removeEventListener('scroll', onFirstScroll);
      if (idleHandle && window.cancelIdleCallback) window.cancelIdleCallback(idleHandle);
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [src, targetRef, rootMargin, idleDelay]);

  return [sentinelRef, loaded];
}
