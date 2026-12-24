/** Tells screen reader users what the arrow tells everyone else (WCAG G201). */
export function NewTabNote() {
  return <span className='sr-only'> (opens in a new tab)</span>;
}
