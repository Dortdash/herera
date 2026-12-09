'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type Field = { label: string; value: string };

// Collects a form's answers as label/value pairs: text fields by their label,
// choice chips by their group's legend, the consent box as Yes/No.
function collect(form: HTMLFormElement): Field[] {
  const fields: Field[] = [];
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select').forEach((el) => {
    if (!el.name || el.name === 'website') return;
    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      const text = el.closest('label')?.textContent?.trim() || 'Consent';
      fields.push({ label: text.length > 60 ? 'Consent' : text, value: el.checked ? 'Yes' : 'No' });
      return;
    }
    const label = (el.id && form.querySelector(`label[for="${el.id}"]`)?.textContent?.trim()) || el.getAttribute('placeholder') || el.name;
    fields.push({ label: el.name === 'email' ? 'Email' : label, value: el.value });
  });
  form.querySelectorAll('fieldset').forEach((fs) => {
    const legend = fs.querySelector('legend')?.textContent?.trim() || 'Choices';
    const picked = Array.from(fs.querySelectorAll('.chip[aria-pressed="true"]')).map((c) => c.textContent?.trim() ?? '');
    fields.push({ label: legend, value: picked.join(', ') });
  });
  return fields;
}

async function send(form: HTMLFormElement) {
  const type = form.dataset.formType;
  const website = (form.querySelector('input[name="website"]') as HTMLInputElement | null)?.value ?? '';
  const res = await fetch('/api/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, website, fields: collect(form) }),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
}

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

    document.querySelectorAll<HTMLFormElement>('form[data-form-type]').forEach((form) => {
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const label = button?.textContent ?? '';
      on(form, 'submit', async (e) => {
        e.preventDefault();
        if (!form.reportValidity() || !button) return;
        button.disabled = true;
        button.textContent = 'Sending…';
        try {
          await send(form);
          if (form.dataset.formType === 'newsletter') {
            form.reset();
            button.textContent = 'You’re on the list';
            setTimeout(() => { button.textContent = label; button.disabled = false; }, 4000);
            return;
          }
          if (formView) formView.hidden = true;
          if (successView) {
            successView.hidden = false;
            successView.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          button.textContent = label;
          button.disabled = false;
        } catch (err) {
          button.textContent = (err as Error).message.length < 60 ? (err as Error).message : 'Something went wrong. Try again';
          setTimeout(() => { button.textContent = label; button.disabled = false; }, 4000);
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
