/*
  Runs inline in <head> before first paint, so the page never flashes the wrong
  theme. Must stay in sync with resolveTheme(); tests/unit/theme.test.ts runs both.
*/
export const themeScript = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='dark'||s==='light')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`
