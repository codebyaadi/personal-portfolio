'use client';

import { MoonIcon, SunIcon } from '@/components/icons';

/**
 * The icon is driven by the `.dark` class in CSS, so there is nothing to
 * hydrate. Clicking flips the class and remembers the choice.
 */
export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
  }

  return (
    <button
      type='button'
      onClick={toggle}
      aria-label='Switch between light and dark theme'
      className='text-muted hover:bg-accent hover:text-foreground -mr-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-150'
    >
      <MoonIcon className='toggle-icon toggle-moon size-5' aria-hidden />
      <SunIcon className='toggle-icon toggle-sun size-5' aria-hidden />
    </button>
  );
}
