"use strict";
// Sustituye el valor por el ID de medición de TU flujo web de GA4.
const ID = "G-XCHWEB411W";
const KEY = "16165958204";
const validID = /^G-[A-Z0-9]+$/.test(ID) && ID !== "G-XCHWEB411W";
let active = false;
const panel = document.createElement("section");
panel.className = "consent-panel";
panel.setAttribute("aria-label", "Preferencias de medición");
panel.innerHTML = '<p>Este sitio educativo puede enviar datos de navegación a Google Analytics 4 para medir visitas y eventos. La medición es opcional; puedes rechazarla y seguir usando todas las páginas. No escribas datos personales. Puedes cambiar tu elección en el pie de página. <a href="https://policies.google.com/privacy?hl=es">Privacidad de Google</a>.</p><button type="button" data-choice="yes">Aceptar medición</button><button type="button" data-choice="no">Rechazar medición</button>';
document.body.append(panel);
function readChoice(){try{return localStorage.getItem(KEY)}catch{return null}}
function writeChoice(v){try{localStorage.setItem(KEY,v)}catch{}}
function activate(){
 if(active || !validID) return;
 // No enviar términos arbitrarios ni títulos personalizados a Analytics.
 const q = new URLSearchParams(location.search).get("q");
 const terms = ["excel","diseño web","inglés","ingles","diseno web"];
 if(q !== null && !terms.includes(q.trim().toLowerCase())) return;
 if([...new URLSearchParams(location.search).keys()].some(k=>k!=="q") || location.hash) return;
 active=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.gtag('js',new Date());
 window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_title:location.pathname.split('/').pop()||'Inicio'});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ID);document.head.append(tag);
}
panel.addEventListener('click',e=>{
 const choice=e.target.dataset.choice;if(!choice)return;
 writeChoice(choice);panel.hidden=true;
 if(choice==='yes')activate();else if(active){window['ga-disable-'+ID]=true;window.gtag('consent','update',{analytics_storage:'denied'});for(const item of document.cookie.split(';')){const name=item.split('=')[0].trim();if(/^_ga($|_)/.test(name))document.cookie=name+'=; Max-Age=0; path=/';}location.reload();}
});
document.querySelector('#privacy-settings').addEventListener('click',()=>{panel.hidden=false;});
panel.hidden=readChoice()!==null;
if(readChoice()==='yes')activate();
document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open&&active)window.gtag('event','ver_temario');}));
