// Builds www/index.html from src/game.html + src/data.json for the native app.
import {readFileSync, writeFileSync} from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
let html = readFileSync(root + 'src/game.html', 'utf8');
const data = readFileSync(root + 'src/data.json', 'utf8');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('build: missing ' + a.slice(0, 60)); html = html.replace(a, b); };

// Data
swap('__DATA__', data.trim());
// Bundled font instead of Google Fonts (works offline, no third-party request)
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, '');
swap('<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;800&display=swap" rel="stylesheet">',
`<style>
@font-face{font-family:Lexend;font-style:normal;font-weight:100 900;font-display:swap;src:url(fonts/lexend-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Lexend;font-style:normal;font-weight:100 900;font-display:swap;src:url(fonts/lexend-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD
}
</style>`);
// Strip web-only meta
html = html.replace(/<meta name="claude:[^>]*>\s*/g, '');
// Boot: restore saved progress from native storage before the game starts, then mirror every save to it.
swap('<script>\nwindow.__game=', `<script>
window.__boot=async f=>{const P=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Preferences;
 if(P){try{const {keys}=await P.keys();for(const k of keys){if(!k.startsWith('wlt-')||localStorage.getItem(k)!==null)continue;const {value}=await P.get({key:k});if(value!==null)localStorage.setItem(k,value)}
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('wlt-')&&!keys.includes(k))P.set({key:k,value:localStorage.getItem(k)})}}catch(e){}
  window.__persist=(k,v)=>{P.set({key:k,value:v}).catch(()=>{})}}
 f()};
</script>
<script>
window.__game=`);
if (/UNLOCK=true/.test(html)) throw new Error('build: UNLOCK must be false for a store build');
writeFileSync(root + 'www/index.html', html);
console.log('www/index.html', (html.length / 1024).toFixed(0) + ' KB');
