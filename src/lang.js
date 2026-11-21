// Language is chosen once at load (saved in localStorage); the toggle just saves and reloads.
export const lang = (() => { try { return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch { return 'en'; } })();
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
export const toggleLang = () => { try { localStorage.setItem('lang', lang === 'ar' ? 'en' : 'ar'); } catch { /* storage blocked: stay on current language */ } location.reload(); };
