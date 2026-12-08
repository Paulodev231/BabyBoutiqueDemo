import { useEffect } from 'react';

let lockCount = 0;

/** Locks page scroll and closes on Escape while an overlay (drawer / modal) is open. */
export function useOverlay(active, onClose) {
  useEffect(() => {
    if (!active) return undefined;
    lockCount += 1;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      lockCount -= 1;
      if (lockCount === 0) document.body.style.overflow = prevOverflow;
    };
  }, [active, onClose]);
}
