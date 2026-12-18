// Runs inline in <head> before paint (no client import, plain string).
// Also decides, before first paint, whether the logo intro plays:
// on every full page load, never under reduced motion.
export const prefsInitScript = `(function(){var h=document.documentElement;try{var l=localStorage.getItem('locale')==='en'?'en':'ar';var t=localStorage.getItem('theme')==='dark'?'dark':'light';h.lang=l;h.dir=l==='ar'?'rtl':'ltr';h.setAttribute('data-theme',t);if(t==='dark')h.classList.add('dark');}catch(e){}try{var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm){h.classList.add('intro-skip');}else{h.classList.add('intro-active');}}catch(e){h.classList.add('intro-skip');}})();`;
