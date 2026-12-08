'use strict';
const themeButton=document.getElementById('theme-toggle');
function applyTheme(theme){document.documentElement.dataset.theme=theme;const dark=theme==='dark';if(themeButton){themeButton.setAttribute('aria-pressed',String(dark));themeButton.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');document.getElementById('theme-toggle-text').textContent=dark?'light':'dark';}document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#151a16':'#f4f1ea');}
applyTheme(document.documentElement.dataset.theme||'light');
themeButton?.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(theme);try{localStorage.setItem('anmol-theme',theme)}catch(e){}});
