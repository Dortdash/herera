'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Wires up the choice chips and the form thank-you messages on each page.
// The forms don't send data yet: connect a form service to collect entries.
export default function SiteBehavior() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const on = (el: Element, type: string, fn: EventListener) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    document.querySelectorAll('.chip').forEach((chip) => {
      on(chip, 'click', () => {
        chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      });
    });

    const formView = document.querySelector<HTMLElement>('[data-form-view]');
    const successView = document.querySelector<HTMLElement>('[data-success-view]');

    document.querySelectorAll('[data-submit]').forEach((btn) => {
      on(btn, 'click', () => {
        const form = btn.closest('form');
        if (form && !form.reportValidity()) return;
        if (formView) formView.hidden = true;
        if (successView) {
          successView.hidden = false;
          successView.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });

    document.querySelectorAll('[data-reset]').forEach((btn) => {
      on(btn, 'click', () => {
        if (formView) {
          formView.hidden = false;
          formView.querySelector('form')?.reset();
          formView.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
        }
        if (successView) successView.hidden = true;
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
