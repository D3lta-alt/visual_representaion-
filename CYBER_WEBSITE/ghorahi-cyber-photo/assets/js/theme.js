export function initTheme(){let v=null;try{v=localStorage.getItem('theme')}catch(e){}if(v)document.documentElement.dataset.theme=v}
export function isDark(){const d=document.documentElement.dataset.theme;return d?d==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
export function toggleTheme(){const n=isDark()?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}}
