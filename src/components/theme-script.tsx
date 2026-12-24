/**
 * Runs before first paint so the page never flashes the wrong theme. Follows
 * the operating system unless the visitor has picked a theme themselves.
 */
const script = `(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
