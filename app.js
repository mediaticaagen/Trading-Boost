(() => {
'use strict';
const cfg=window.TB_CONFIG, root=document.getElementById('app');
let lang;try{lang=localStorage.getItem('tb-language')==='ar'?'ar':'en';}catch{lang='en';}
let category=0,question=faqInitialQuestion(),step=0,dialogOpen=false,opener=null,observer=null;
const answers={name:'',code:'+961',phone:'',email:'',experience:''};
const $=(selector,scope=document)=>scope.querySelector(selector);
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const c=()=>window.TB_COPY[lang];
const faq=()=>lang==='ar'?window.TB_FAQ_AR:window.TB_FAQ_EN;
const wa=()=>`https://wa.me/${cfg.whatsapp}`;
const icons={"create":{"viewBox":"0 0 24 24","body":"<path d=\"M14 14.3V16.3C13.4 16.1 12.7 16 12 16C8.7 16 6 18.7 6 22H4C4 17.6 7.6 14 12 14C12.7 14 13.4 14.1 14 14.3ZM12 13C8.7 13 6 10.3 6 7C6 3.7 8.7 1 12 1C15.3 1 18 3.7 18 7C18 10.3 15.3 13 12 13ZM12 11C14.2 11 16 9.2 16 7C16 4.8 14.2 3 12 3C9.8 3 8 4.8 8 7C8 9.2 9.8 11 12 11ZM18 17V14H20V17H23V19H20V22H18V19H15V17H18Z\"/>"},"deposit":{"viewBox":"0 0 256 256","body":"<path d=\"M128,35.31V128a8,8,0,0,1-16,0V35.31L93.66,53.66A8,8,0,0,1,82.34,42.34l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32Zm64,88.31V96a16,16,0,0,0-16-16H160a8,8,0,0,0,0,16h16v80.4A28,28,0,0,0,131.75,210l.24.38,22.26,34a8,8,0,0,0,13.39-8.76l-22.13-33.79A12,12,0,0,1,166.4,190c.07.13.15.26.23.38l10.68,16.31A8,8,0,0,0,192,202.31V144a74.84,74.84,0,0,1,24,54.69V240a8,8,0,0,0,16,0V198.65A90.89,90.89,0,0,0,192,123.62ZM80,80H64A16,16,0,0,0,48,96V200a8,8,0,0,0,16,0V96H80a8,8,0,0,0,0-16Z\"/>"},"withdraw":{"viewBox":"0 0 256 256","body":"<path d=\"M232,198.65V240a8,8,0,0,1-16,0V198.65A74.84,74.84,0,0,0,192,144v58.35a8,8,0,0,1-14.69,4.38l-10.68-16.31c-.08-.12-.16-.25-.23-.38a12,12,0,0,0-20.89,11.83l22.13,33.79a8,8,0,0,1-13.39,8.76l-22.26-34-.24-.38A28,28,0,0,1,176,176.4V64H160a8,8,0,0,1,0-16h16a16,16,0,0,1,16,16v59.62A90.89,90.89,0,0,1,232,198.65ZM88,56a8,8,0,0,0-8-8H64A16,16,0,0,0,48,64V200a8,8,0,0,0,16,0V64H80A8,8,0,0,0,88,56Zm69.66,42.34a8,8,0,0,0-11.32,0L128,116.69V16a8,8,0,0,0-16,0V116.69L93.66,98.34a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,157.66,98.34Z\"/>"},"whatsapp":{"viewBox":"0 0 24 24","body":"<path d=\"M7.3 18.5L8 18.9C9.2 19.6 10.6 20 12 20C16.4 20 20 16.4 20 12C20 7.6 16.4 4 12 4C7.6 4 4 7.6 4 12C4 13.4 4.4 14.8 5.1 16L5.5 16.7L4.9 19.1L7.3 18.5ZM2 22L3.4 17C2.5 15.6 2 13.8 2 12C2 6.5 6.5 2 12 2C17.5 2 22 6.5 22 12C22 17.5 17.5 22 12 22C10.2 22 8.4 21.5 7 20.6L2 22ZM8.4 7.3C8.5 7.3 8.7 7.3 8.8 7.3C8.8 7.3 8.9 7.3 9 7.3C9.1 7.3 9.3 7.4 9.3 7.6C9.6 8.2 9.9 8.9 10.2 9.6C10.3 9.8 10.2 10 10.1 10.1C10.1 10.2 10 10.4 9.9 10.5C9.7 10.7 9.5 10.9 9.5 10.9C9.5 10.9 9.4 11 9.4 11.2C9.5 11.2 9.5 11.3 9.5 11.4C9.6 11.4 9.6 11.5 9.6 11.5C9.9 11.9 10.2 12.4 10.6 12.8C10.7 12.9 10.9 13 11 13.1C11.5 13.5 12 13.9 12.6 14.1L12.6 14.1C12.6 14.1 12.7 14.2 12.8 14.2C12.9 14.2 12.9 14.3 13 14.3C13 14.3 13.1 14.3 13.1 14.3C13.2 14.3 13.3 14.2 13.4 14.2C14.1 13.3 14.2 13.2 14.2 13.2V13.2C14.3 13.1 14.4 13.1 14.5 13.1C14.6 13.1 14.7 13.1 14.7 13.1C15.3 13.4 16.1 13.8 16.1 13.8L16.7 14C16.8 14.1 16.9 14.2 16.9 14.3C16.9 14.4 16.9 14.5 16.9 14.7C16.9 14.9 16.8 15.2 16.7 15.4C16.6 15.5 16.6 15.6 16.5 15.7C16.4 15.8 16.3 15.9 16.2 16C16.1 16 16 16.1 16 16.1C15.9 16.2 15.8 16.2 15.6 16.3C15.4 16.4 15.1 16.5 14.8 16.5C14.6 16.5 14.4 16.5 14.3 16.5C14.3 16.5 13.7 16.4 13.7 16.4C12.3 16.1 11 15.4 9.9 14.4C9.6 14.2 9.4 14 9.2 13.8C8.3 12.9 7.6 11.9 7.2 11C7 10.6 6.9 10.1 6.9 9.6C6.9 9 7.1 8.4 7.5 7.9C7.5 7.8 7.6 7.7 7.7 7.6C7.9 7.5 7.9 7.5 8 7.4C8.1 7.3 8.3 7.3 8.4 7.3Z\"/>"},"instagram":{"viewBox":"0 0 256 256","body":"<path d=\"M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z\"/>"},"facebook":{"viewBox":"0 0 24 24","body":"<path d=\"M14 13.5H16.5L17.5 9.5H14V7.5C14 6.5 14 5.5 16 5.5H17.5V2.1C17.2 2.1 15.9 2 14.6 2C11.9 2 10 3.7 10 6.7V9.5H7V13.5H10V22H14V13.5Z\"/>"},"mail":{"viewBox":"0 0 24 24","body":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>"}};
const icon=name=>{const entry=icons[name],mail=name==='mail';return `<svg class="tb-contact-icon ${mail?'tb-icon-outline':'tb-icon-filled'}" xmlns="http://www.w3.org/2000/svg" width="${mail||name==='instagram'||name==='facebook'?22:24}" height="${mail||name==='instagram'||name==='facebook'?22:24}" viewBox="${entry.viewBox}" fill="${mail?'none':'#fafafa'}" stroke="${mail?'#fafafa':'none'}" stroke-width="${mail?1.5:0}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${entry.body}</svg>`};
const contact=(label,classes='pill')=>`<button type="button" class="${classes}" data-contact>${label}</button>`;
const account=(label,classes='pill white')=>`<a class="${classes}" href="#/open-trading-account">${label}</a>`;
function brand(){return cfg.logo?`<img class="brand-logo" src="${esc(cfg.logo)}" alt="Trading Boost Academy">`:`TRADING BOOST<span>${c().brand}</span>`;}
let navigationObserver=null;
function currentNavigationPage(){
 const hash=location.hash;
 if(hash.startsWith('#/contact'))return 'contact';
 if(hash.startsWith('#/open-trading-account'))return '';
 return hash==='#academy'?'academy':hash==='#about'?'about':'home';
}
let navLineRect=null;
function paintNavigation(page){
 document.querySelectorAll('#header [data-nav-page]').forEach(link=>{
  if(link.dataset.navPage===page)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
 });
 slideNavLine();
}
function slideNavLine(){
 const link=document.querySelector('#header .desktop-links a[aria-current=page]');
 const rect=link?.getBoundingClientRect(),from=navLineRect;
 navLineRect=rect?.width?{left:rect.left,width:rect.width}:null;
 if(!from||!navLineRect||(from.left===rect.left&&from.width===rect.width))return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 // Match the FAQ underline: the leading edge moves first, the trailing edge follows 70ms later.
 const rightward=rect.left>from.left;
 const options={duration:450,easing:'cubic-bezier(.3,.9,.3,1)',pseudoElement:'::after',fill:'backwards'};
 link.animate([{left:(from.left-rect.left)+'px'},{left:'0px'}],{...options,delay:rightward?70:0});
 link.animate([{right:(rect.right-from.left-from.width)+'px'},{right:'0px'}],{...options,delay:rightward?0:70});
}
function initNavigationHighlight(){
 navigationObserver?.disconnect();const page=currentNavigationPage();paintNavigation(page);
 if(!$('#home')||!('IntersectionObserver'in window))return;
 let pending=location.hash==='#academy'?'academy':location.hash==='#about'?'about':'';
 navigationObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const target=entry.target.id==='home'?'home':entry.target.id;
   if(pending&&target!==pending)continue;
   pending='';paintNavigation(target);
  }
 },{threshold:0,rootMargin:'-20% 0px -65% 0px'});
 for(const id of ['home','academy','about']){const section=document.getElementById(id);if(section)navigationObserver.observe(section);}
}
function header(){const t=c(),currentNav=currentNavigationPage();const nav=t.nav.map((n,i)=>`<a href="${['#/','#academy','#about','#/contact'][i]}" data-nav-page="${['home','academy','about','contact'][i]}"${currentNav===['home','academy','about','contact'][i]?' aria-current="page"':''}>${n}</a>`).join('');return `<a class="skip-link" href="#main">${t.skip}</a><header class="header" id="header"><div class="bar"><a class="brand" href="#/" aria-label="Trading Boost Academy">${brand()}</a><nav class="desktop-links" aria-label="${lang==='ar'?'القائمة الرئيسية':'Main navigation'}">${nav}</nav><div class="controls"><button class="pill language" type="button" data-language lang="${lang==='en'?'ar':'en'}">${t.switch}</button>${contact(t.touch,'pill contact')}${account(t.start,'pill white start')}<button class="menu-toggle" id="menuButton" aria-label="${t.menu}" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button></div></div><div class="mobile-panel" id="mobileMenu" inert><nav aria-label="${lang==='ar'?'قائمة الهاتف':'Mobile navigation'}">${nav}</nav><div class="mobile-actions">${contact(t.touch)}${account(t.start)}</div></div></header>`;}
function footer(){const t=c();return `<footer class="tb-footer"><div class="tb-footer-content"><a class="tb-footer-brand" href="#/">${brand()}</a><p class="tb-footer-tagline">${t.tagline}</p><nav class="tb-footer-socials" aria-label="${lang==='ar'?'التواصل الاجتماعي':'Social and contact links'}"><a href="${wa()}" aria-label="WhatsApp" title="WhatsApp">${icon('whatsapp')}</a><a href="${esc(cfg.instagram)}" aria-label="Instagram" title="Instagram">${icon('instagram')}</a><a href="${esc(cfg.facebook)}" aria-label="Facebook" title="Facebook">${icon('facebook')}</a>${cfg.email?`<a href="mailto:${esc(cfg.email)}" aria-label="Email">${icon('mail')}</a>`:`<button class="tb-footer-email" type="button" disabled aria-label="${lang==='ar'?'البريد الإلكتروني':'Email'}" title="${lang==='ar'?'البريد الإلكتروني':'Email'}">${icon('mail')}</button>`}</nav><p class="tb-footer-disclaimer"><strong class="tb-footer-risk-label">${t.riskLabel}</strong> ${t.risk}</p><p class="tb-footer-copyright">© ${new Date().getFullYear()} ${t.rights}</p></div></footer>`;}
/* From Uiverse.io by bilal_9731 - https://uiverse.io/bilal_9731/new-moose-50
   MIT License, Copyright (c) bilal_9731 (Bilal Bostan) */
function heroCandleCount(){return 20;}
function heroCandleBars(){
 const points=[[7.1,18.93,0,31.95],[26.04,2.37,19.41,14.91],[28.64,4.5,16.92,21.66],[31.42,3.43,19.76,27.93],[31.42,15.44,27.43,28.07],[46.54,.28,43.43,24.38],[35.86,8.7,29.7,24.5],[11.67,24.19,5.33,31.83],[11.83,15.1,7.93,24.97],[27.81,12.04,27.69,28.17],[39.85,28.25,39.53,28.58],[70.8,6.27,60.96,24.84],[75.8,2.71,68.38,31.62],[67.23,8.71,64.8,24.97],[67.81,7.85,57.54,27.55],[70.08,6.14,55.68,21.83],[66.39,3.69,58.11,26.11],[64.8,9.78,45.47,29.61]];
 const count=heroCandleCount();
 return Array.from({length:count},(_,i)=>{
  const position=i*(points.length-1)/(count-1),index=Math.floor(position),t=position-index;
  const a=points[index],b=points[Math.min(index+1,points.length-1)];
  const values=a.map((value,j)=>(value+(b[j]-value)*t).toFixed(2));
  return '<div class="tb-hero-candles__candle" style="--b:'+values[0]+'%;--h:'+values[1]+'%;--wb:'+values[2]+'%;--wh:'+values[3]+'%;animation-delay:'+(i/(count-1)*1.105).toFixed(3)+'s"></div>';
 }).join('');
}
function heroCandles(){return '<div class="tb-hero-candles" aria-hidden="true"><div class="tb-hero-candles__chart">'+heroCandleBars()+'</div></div>';}
/* From Uiverse.io by rushiraj_9882 - https://uiverse.io/rushiraj_9882/cowardly-earwig-51
   MIT License, Copyright (c) rushiraj_9882 (Rushiraj Sonawane) */
function heroScrollCue(){const label=lang==='ar'?'مرّر لاستكشاف الأكاديمية':'Scroll to explore the academy';return `<a class="tb-scroll-cue" href="#academy" aria-label="${label}"><span class="tb-scroll-cue__chart" aria-hidden="true">${Array.from({length:3},()=>'<span class="tb-scroll-cue__candle"><span class="tb-scroll-cue__wick"></span><span class="tb-scroll-cue__body"></span><span class="tb-scroll-cue__wick"></span></span>').join('')}</span></a>`;}
function hero(){const t=c();return `<section class="hero" id="home"><div class="content"><div class="eyebrows"><span class="eyebrow hero-academy-badge">${t.eyebrow}</span></div><h1>${t.hero}</h1><p>${t.intro}</p><div class="actions">${contact(t.getStarted,'pill white')}<a class="pill" href="#academy">${t.explore}</a></div><div class="stats">${t.stats.map(([a,b])=>`<div><strong>${a}</strong><small>${b}</small></div>`).join('')}</div>${heroScrollCue()}</div></section>`;}
function guidePreview(index){
 const ar=lang==='ar',id='tb-guide-clear-'+index;
 const copy=ar?[
  {title:'إنشاء حساب',sub:'بيانات حسابك',fields:['الاسم الكامل','البريد الإلكتروني','كلمة المرور'],action:'إنشاء الحساب'},
  {title:'إيداع الأموال',sub:'تمويل حساب التداول',fields:['مبلغ الإيداع','طريقة الدفع','حساب التداول'],action:'متابعة الإيداع'},
  {title:'سحب الأموال',sub:'طلب سحب من حسابك',fields:['مبلغ السحب','طريقة السحب','بيانات المستفيد'],action:'طلب السحب'}
 ]:[
  {title:'Create your account',sub:'Your account details',fields:['Full name','Email address','Password'],action:'Create account'},
  {title:'Deposit funds',sub:'Add money to your account',fields:['Deposit amount','Payment method','Trading account'],action:'Continue deposit'},
  {title:'Withdraw funds',sub:'Request money from your account',fields:['Withdrawal amount','Withdrawal method','Recipient details'],action:'Request withdrawal'}
 ];
 const t=copy[index],x=ar?204:36,anchor=ar?'end':'start';
 const text=(y,value,size=11,color='#dce9fa',weight=500)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="${weight}">${value}</text>`;
 const entry=icons[['create','deposit','withdraw'][index]];
 const icon=`<svg x="110" y="39" width="20" height="20" viewBox="${entry.viewBox}" fill="#fafafa" stroke="none" aria-hidden="true">${entry.body}</svg>`;
 return `<svg class="guide-preview-art" viewBox="0 0 240 320" aria-hidden="true" focusable="false" font-family="${ar?'Cairo':'Plus Jakarta Sans'},sans-serif"><defs><linearGradient id="${id}-surface" x2=".8" y2="1"><stop stop-color="#1e3553" stop-opacity=".85"/><stop offset="1" stop-color="#0d192b" stop-opacity=".95"/></linearGradient><linearGradient id="${id}-action" x2="1" y2="1"><stop stop-color="#226fd3"/><stop offset="1" stop-color="#173c68"/></linearGradient></defs><rect x="20" y="19" width="200" height="284" rx="17" fill="url(#${id}-surface)" stroke="#8fb9ef" stroke-opacity=".28"/><rect x="99" y="28" width="42" height="43" rx="13" fill="#15385e" stroke="#7eb1ff" stroke-opacity=".3"/><g stroke="#acd0ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${icon}</g><text x="120" y="91" text-anchor="middle" font-size="${ar?14:13}" font-weight="600" fill="#edf3ff">${t.title}</text><text x="120" y="107" text-anchor="middle" font-size="8.5" fill="#a6b9d3">${t.sub}</text>${t.fields.map((field,i)=>{const y=128+i*43;return text(y,field,9,'#b9cbe1')+`<rect x="35" y="${y+7}" width="170" height="24" rx="6" fill="#0b192c" stroke="#749ac8" stroke-opacity=".24"/><path d="M${ar?148:47} ${y+19}h44" stroke="#91afd2" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>`}).join('')}<rect x="35" y="267" width="170" height="23" rx="8" fill="url(#${id}-action)" stroke="#8ab9ff" stroke-opacity=".35"/><text x="120" y="282" text-anchor="middle" font-size="9" font-weight="600" fill="#edf5ff">${t.action}</text></svg>`;
}
function guide(){
 const t=c();
 return `<section class="guide" id="account-guide" aria-labelledby="guide-title"><div class="guide-intro"><h2 id="guide-title"><span class="guide-title-accent">${t.guideTitle}</span></h2><p>${t.guideIntro}</p></div><div class="guide-grid">${t.tutorials.map(([title,desc],i)=>`<article class="guide-card guide-lesson" aria-labelledby="lesson-title-${i}"><header class="guide-lesson-header"><div class="guide-lesson-copy"><span class="guide-step-pill"><span>${t.step}</span><span class="guide-step-circle">${String(i+1).padStart(2,'0')}</span></span><h3 id="lesson-title-${i}">${title}</h3><p>${desc}</p></div></header><div class="video-slot" id="video-slot-${i}">${cfg.videos[i].src?`<button class="play-tutorial" type="button" data-video="${i}" aria-label="${t.play}: ${title}">${cfg.videos[i].poster?`<img src="${esc(cfg.videos[i].poster)}" alt="" loading="lazy">`:guidePreview(i)}<span class="guide-play-trigger" aria-hidden="true"><span class="play-symbol guide-original-play">▷</span></span></button>`:`<span>${t.missingVideo}</span><a href="${wa()}">${t.support}</a>`}</div></article>`).join('')}</div><aside class="notice guide-notice" aria-labelledby="notice-title"><div class="guide-notice-heading"><svg class="guide-notice-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/></svg><span id="notice-title">${t.noticeTitle}</span></div><p>${t.notice}</p></aside><a class="support" href="${wa()}">${t.support}</a></section>`;
}
function faqInitialQuestion(){return matchMedia('(max-width:650px)').matches?-1:0;}
function faqSection(){
 const t=c(),groups=faq();
 return `<section class="tb-faq" id="faq" aria-labelledby="tb-faq-title" data-efeito="abas-deslizantes" data-cor="#3781fc"><div class="tb-faq-eyebrow">FAQ</div><h2 id="tb-faq-title">${t.faqTitle}</h2><div class="tb-faq-tabs" role="tablist" aria-label="${t.faqTitle}">${groups.map((g,i)=>`<button type="button" role="tab" id="faq-tab-${i}" aria-controls="faq-panel-${i}" data-category="${i}" aria-selected="${category===i}" tabindex="${category===i?0:-1}">${g.category}</button>`).join('')}</div><div class="tb-faq-panels">${groups.map((g,i)=>`<section id="faq-panel-${i}" role="tabpanel" aria-labelledby="faq-tab-${i}">${faqPanelHtml(i,i===category?question:faqInitialQuestion())}</section>`).join('')}</div><p class="tb-faq-support">${t.faqSupport.replace('WhatsApp',`<a href="${wa()}">WhatsApp</a>`).replace('عبر واتساب',`عبر <a href="${wa()}">واتساب</a>`)}</p></section>`;
}
function closing(){const t=c();return `<section class="section-shell closing" id="contact"><div class="closing-card"><h2>${t.ctaTitle}</h2><p>${t.ctaIntro}</p><div class="actions">${contact(t.touch,'pill white')}${account(t.openAccount,'pill')}</div></div></section>`;}
function accountPage(){const t=c();return `<main id="main" class="account-main" tabindex="-1"><section class="account-card"><div class="section-eyebrow">${t.accountEye}</div><h1>${t.accountTitle}</h1><p>${t.accountIntro}</p><a class="pill white account-button" href="${esc(cfg.accountUrl)}">${t.openAccount}</a><div class="signin-line">${t.already} <a href="${esc(cfg.accountUrl)}">${t.signIn}</a></div><a class="return-home" href="#/">${t.returnHome}</a></section>${guide()}</main>`;}

const contactDetails={name:'',phone:'',email:'',message:''};
function contactPage(){
 const t=c().contactPage;
 const phoneIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/></svg>';
 const socialIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7m8-7 4 7M8 18h8"/></svg>';
 const userIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>';
 const fieldIcons={name:userIcon,phone:phoneIcon,email:icon('mail')};
 const field=(name,label,type,placeholder,autocomplete)=>`<div class="contact-page-field"><label for="contact-page-${name}">${esc(label)}</label><div class="contact-page-input-wrap"><span class="contact-page-input-icon" aria-hidden="true">${fieldIcons[name]}</span><input id="contact-page-${name}" name="${name}" type="${type}" value="${esc(contactDetails[name])}" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}" ${name==='phone'||name==='email'?'dir="ltr"':''} maxlength="${name==='email'?254:name==='phone'?25:120}" aria-describedby="contact-page-error" required></div></div>`;
 return `<main id="main" class="contact-page" tabindex="-1"><div class="contact-page-layout"><div class="contact-page-sidebar"><header class="contact-page-hero"><span class="contact-page-eyebrow"><i class="contact-page-dot" aria-hidden="true"></i>${t.detailsEye}</span><h1>${esc(t.detailsTitle)}</h1><p>${t.intro}</p></header><section class="contact-page-details" aria-label="${t.eyebrow}"><div class="contact-page-cards"><article class="contact-page-card"><span class="contact-page-icon">${icon('whatsapp')}</span><div class="contact-page-card-copy"><div class="contact-page-card-head"><h3>${t.whatsappTitle}</h3><span class="contact-page-chip is-online">${t.whatsappBadge}</span></div><p>${t.whatsappText}</p><a href="${wa()}" target="_blank" rel="noopener noreferrer">${t.whatsappAction} <svg class="contact-page-link-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M7 5h12v12"/></svg></a></div></article><article class="contact-page-card"><span class="contact-page-icon">${phoneIcon}</span><div class="contact-page-card-copy"><div class="contact-page-card-head"><h3>${t.phoneTitle}</h3><span class="contact-page-chip">${t.phoneBadge}</span></div><div class="contact-page-phone-list"><a href="tel:+96170227460" class="contact-page-phone" dir="ltr">+961 70 227 460</a><span class="contact-page-sep" aria-hidden="true"></span><a href="tel:+96171769947" class="contact-page-phone" dir="ltr">+961 71 769 947</a></div><a class="contact-page-call" href="tel:+96170227460">${t.phoneAction} <svg class="contact-page-link-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M7 5h12v12"/></svg></a>${cfg.email?`<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>`:''}</div></article><article class="contact-page-card"><span class="contact-page-icon">${socialIcon}</span><div class="contact-page-card-copy"><h3>${t.socialTitle}</h3><p>${t.socialText}</p><div class="contact-page-social-links"><a href="${esc(cfg.instagram)}" target="_blank" rel="noopener noreferrer">Instagram <svg class="contact-page-link-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M7 5h12v12"/></svg></a><span class="contact-page-sep" aria-hidden="true"></span><a href="${esc(cfg.facebook)}" target="_blank" rel="noopener noreferrer">Facebook <svg class="contact-page-link-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M7 5h12v12"/></svg></a></div></div></article></div></section></div><section class="contact-page-message" aria-labelledby="contact-page-form-title"><form class="contact-page-form" id="contact-page-form"><header class="contact-page-form-heading"><h2 id="contact-page-form-title">${t.formTitle}</h2><p>${t.formIntro}</p></header><div class="contact-page-fields">${field('name',t.name,'text',t.namePlaceholder,'name')}${field('phone',t.phone,'tel','+96170123456','tel')}${field('email',t.email,'email','you@example.com','email')}<div class="contact-page-field contact-page-full"><label for="contact-page-message">${t.message} <span>(${t.optional})</span></label><textarea id="contact-page-message" name="message" rows="4" maxlength="2000" placeholder="${t.messagePlaceholder}">${esc(contactDetails.message)}</textarea></div></div><p id="contact-page-error" class="contact-page-error" role="alert"></p><button class="pill white contact-page-submit" type="submit"><span>${t.send}</span><svg class="contact-page-send-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><p class="contact-page-privacy">${t.privacy}</p><div id="contact-page-status" class="contact-page-status" role="status" aria-live="polite"></div></form></section></div></main>`;
}
function buildContactPageMessage(){
 return ['Hello Trading Boost Academy,','Name: '+contactDetails.name.trim(),'Phone: '+contactDetails.phone.trim(),'Email: '+contactDetails.email.trim(),contactDetails.message.trim()?'Message: '+contactDetails.message.trim():''].filter(Boolean).join('\n');
}
function wireContactPage(){
 const form=$('#contact-page-form');if(!form)return;
 form.addEventListener('input',event=>{if(Object.hasOwn(contactDetails,event.target.name)){contactDetails[event.target.name]=event.target.value;event.target.removeAttribute('aria-invalid');$('#contact-page-error').textContent='';$('#contact-page-status').textContent='';}});
 form.addEventListener('submit',event=>{
  event.preventDefault();if(!form.reportValidity())return;
  for(const key of Object.keys(contactDetails))contactDetails[key]=form.elements.namedItem(key).value;
  const t=c().contactPage,error=$('#contact-page-error');
  const invalid=(key,message)=>{error.textContent=message;const field=form.elements.namedItem(key);field.setAttribute('aria-invalid','true');field.focus();};
  if(!contactDetails.name.trim())return invalid('name',t.nameError);
  const digits=contactDetails.phone.replace(/\D/g,'');if(digits.length<7||digits.length>15)return invalid('phone',t.phoneError);

  error.textContent='';const url=wa()+'?text='+encodeURIComponent(buildContactPageMessage());
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove();
  $('#contact-page-status').innerHTML=`<p>${t.ready}</p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${t.fallback}</a>`;
 });
}

function dialog(){return `<dialog id="connect-dialog" aria-labelledby="contact-title"><div class="contact-card"><div class="contact-header"><span>${c().connect}</span><div><button type="button" class="contact-language" data-language>${c().switch}</button><button type="button" class="close-contact" data-close-contact aria-label="${c().close}">×</button></div></div><div class="contact-progress" id="contact-progress"></div><h2 id="contact-title" tabindex="-1"></h2><form id="contact-form" novalidate><div id="contact-fields"></div><p id="contact-error" class="form-error" role="alert"></p><p class="contact-helper" id="contact-helper"></p><div class="contact-actions"><button type="button" class="pill" id="contact-back"></button><button type="submit" class="pill white" id="contact-next"></button></div><p class="contact-privacy">${c().privacy}</p><div id="whatsapp-status" aria-live="polite"></div></form></div></dialog>`;}
function render(restoreScroll=true){closeTutorialVideo(false);const y=window.scrollY,wasOpen=dialogOpen;observer?.disconnect();cardEntranceObserver?.disconnect();navigationObserver?.disconnect();document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=lang==='ar'?'أكاديمية تريدينغ بوست | تعلّم • حلّل • تداول بذكاء':'Trading Boost Academy | Learn • Analyze • Trade Smart';const isAccount=location.hash.startsWith('#/open-trading-account');const isContact=location.hash.startsWith('#/contact');if(isContact)document.title=(lang==='ar'?'تواصل معنا':'Contact Us')+' | Trading Boost Academy';root.innerHTML='<div class="page-background-scene" aria-hidden="true">'+heroCandles()+'<div class="page-brand-art" aria-hidden="true"><img src="assets/trading-boost-metallic-clean.svg" alt="" width="1280" height="1280" decoding="async" draggable="false"></div></div>'+header()+(isAccount?accountPage():isContact?contactPage():`<main id="main" tabindex="-1">${hero()}${window.TB_HOME_SECTIONS()}${faqSection()}${closing()}</main>`)+footer()+dialog();if(!isAccount&&!isContact){renderFaq();initFaqTabs();}wire();syncHeader();initMotion();if(wasOpen){$('#connect-dialog').showModal();document.body.classList.add('dialog-open');renderStep(false);}if(restoreScroll)window.scrollTo(0,y);}
function faqAnswerHtml(index,groupIndex=category){
 const answer=faq()[groupIndex].items[index][1];
 if(groupIndex===4&&index===3)return '<p>'+esc(answer.split('\n')[0])+'</p><div class="tb-faq-contact-numbers"><a dir="ltr" href="https://wa.me/96171769947">+961 71 769 947</a><a dir="ltr" href="https://wa.me/96170227460">+961 70 227 460</a></div>';
 return '<p>'+esc(answer)+'</p>';
}
function faqPanelHtml(groupIndex,selectedQuestion){
 const t=c(),mobile=matchMedia('(max-width:650px)').matches,items=faq()[groupIndex].items;
 const selected=mobile?selectedQuestion:Math.max(selectedQuestion,0);
 const questions=items.map(([title],i)=>`<div class="faq-item${selected===i?' is-open':''}"><button class="tb-faq-question" type="button" id="faq-question-${groupIndex}-${i}" data-question="${i}" ${mobile?`aria-expanded="${selected===i}" aria-controls="faq-inline-${groupIndex}-${i}"`:`aria-pressed="${selected===i}" aria-controls="faq-answer-${groupIndex}"`}><span>${esc(title)}</span><span class="tb-faq-chevron" aria-hidden="true">${selected===i?'⌃':'⌄'}</span></button><div class="faq-inline-answer tb-faq-answer" id="faq-inline-${groupIndex}-${i}" role="region" aria-labelledby="faq-question-${groupIndex}-${i}" ${selected===i?'':'hidden'}>${faqAnswerHtml(i,groupIndex)}</div></div>`).join('');
 return `<div class="tb-faq-grid"><div class="tb-faq-questions" id="faq-questions-${groupIndex}">${questions}</div><div class="tb-faq-answer-card"><div class="tb-faq-answer" id="faq-answer-${groupIndex}" role="region" aria-live="polite" aria-atomic="true">${faqAnswerHtml(Math.max(selected,0),groupIndex)}</div><div class="tb-faq-arrows"><button type="button" data-question-prev aria-label="${t.prevQuestion}">←</button><span class="tb-faq-position">${Math.max(selected,0)+1} / ${items.length}</span><button type="button" data-question-next aria-label="${t.nextQuestion}">→</button></div></div></div>`;
}
function positionFaqUnderline(){
 const selected=$('#faq [role="tab"][aria-selected="true"]'),line=$('#faq .ef-ad-linha');
 if(selected&&line){line.style.top=(selected.offsetTop+selected.offsetHeight-1)+'px';line.style.bottom='auto';}
}
function renderFaq(all=false){
 const mobile=matchMedia('(max-width:650px)').matches;
 if(!mobile&&question<0)question=0;
 faq().forEach((group,index)=>{
  if(!all&&index!==category)return;
  const panel=$('#faq-panel-'+index);if(panel)panel.innerHTML=faqPanelHtml(index,index===category?question:faqInitialQuestion());
 });
 document.querySelectorAll('[data-category]').forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===category));tab.tabIndex=i===category?0:-1;});
 positionFaqUnderline();
}
function initFaqTabs(){
 const section=$('#faq');if(!section)return;
 window.Efeitos?.['abas-deslizantes'](section);
 section.addEventListener('abas-deslizantes',event=>{category=event.detail.indice;question=faqInitialQuestion();renderFaq();});
 requestAnimationFrame(positionFaqUnderline);
 document.fonts?.ready.then(()=>{if(section.isConnected)positionFaqUnderline();});
}
function closeMenu(focus=false){const panel=$('#mobileMenu'),button=$('#menuButton');panel.classList.remove('open');panel.inert=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label',c().menu);if(focus)button.focus();syncHeader();}
function toggleMenu(){const panel=$('#mobileMenu'),button=$('#menuButton');const open=button.getAttribute('aria-expanded')!=='true';panel.classList.toggle('open',open);panel.inert=!open;button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?c().close:c().menu);syncHeader();}
function wire(){wireContactPage();initNavigationHighlight();root.onclick=event=>{const target=event.target.closest('button,a');if(!target)return;if(target.hasAttribute('data-contact')){closeMenu();openContact(target);}else if(target.hasAttribute('data-language')){lang=lang==='en'?'ar':'en';try{localStorage.setItem('tb-language',lang);}catch{}render();const toggle=dialogOpen?$('.contact-language'):$('[data-language]');toggle?.focus({preventScroll:true});}else if(target.id==='menuButton')toggleMenu();else if(target.hasAttribute('data-close-contact'))closeContact();else if(target.hasAttribute('data-category')){if(!$('#faq')?.dataset.efAbasDesl){category=Number(target.dataset.category);question=faqInitialQuestion();renderFaq();}}else if(target.hasAttribute('data-question')){const nextQuestion=Number(target.dataset.question);question=matchMedia('(max-width:650px)').matches&&question===nextQuestion?-1:nextQuestion;renderFaq();$(`#faq-question-${category}-${nextQuestion}`).focus({preventScroll:true});}else if(target.hasAttribute('data-question-prev')||target.hasAttribute('data-question-next')){const len=faq()[category].items.length;question=(question+(target.hasAttribute('data-question-prev')?-1:1)+len)%len;renderFaq();}else if(target.hasAttribute('data-video'))loadVideo(Number(target.dataset.video));else if(target.id==='contact-back'){if(step===0)closeContact();else{step--;renderStep(true);}}else if(target.hasAttribute('data-edit')){step=Number(target.dataset.edit);renderStep(true);}else if(target.id==='copy-message')copyMessage();else if(target.tagName==='A'&&target.getAttribute('href')?.startsWith('#'))closeMenu();};root.onkeydown=event=>{const tab=event.target.closest('[data-category]');if(tab&&!$('#faq')?.dataset.efAbasDesl){let i=Number(tab.dataset.category);if(event.key==='ArrowRight')i=(i+1)%5;else if(event.key==='ArrowLeft')i=(i+4)%5;else if(event.key==='Home')i=0;else if(event.key==='End')i=4;else return;event.preventDefault();category=i;question=faqInitialQuestion();renderFaq();$(`#faq-tab-${i}`).focus();}if(event.key==='Escape'&&!dialogOpen)closeMenu(true);};$('#connect-dialog').addEventListener('cancel',event=>{event.preventDefault();closeContact();});$('#connect-dialog').addEventListener('click',event=>{if(event.target===$('#connect-dialog')){const b=event.target.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)closeContact();}});$('#contact-form').addEventListener('submit',submitStep);$('#contact-form').addEventListener('input',saveInput);$('#contact-form').addEventListener('change',saveInput);document.querySelectorAll('[data-category]').forEach(tab=>tab.addEventListener('focus',()=>tab.scrollIntoView({block:'nearest',inline:'nearest'})));}
function openContact(button){opener=button;dialogOpen=true;step=0;renderStep(false);$('#connect-dialog').showModal();document.body.classList.add('dialog-open');$('#contact-title').focus({preventScroll:true});}
function closeContact(){dialogOpen=false;$('#connect-dialog').close();document.body.classList.remove('dialog-open');const target=opener?.isConnected?opener:$('[data-contact]');target?.focus({preventScroll:true});}
function formField(name,label,type,autocomplete,dir='auto'){return `<label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" dir="${dir}" value="${esc(answers[name])}" aria-describedby="contact-error" required>`;}
function renderStep(focus){
 const t=c();
 $('#contact-title').textContent=t.formTitles[step];
 $('#contact-progress').innerHTML=`<span>${step<4?`${t.step} ${step+1} / 4`:t.review}</span><div class="progress-bars" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<=step?'active':''}"></i>`).join('')}</div>`;
 $('#contact-error').textContent='';$('#whatsapp-status').replaceChildren();
 $('#contact-helper').textContent=step===4?t.sendHelper:step===3?'':t.formHelper;
 $('#contact-back').textContent=step===0?t.cancel:t.back;
 $('#contact-next').textContent=step===4?t.send:step===3?t.review:t.continue;
 const fields=$('#contact-fields');
 if(step===0)fields.innerHTML=formField('name',t.labels[0],'text','name');
 if(step===1)fields.innerHTML=`<div class="phone-fields" dir="ltr"><div class="country-code-field">${formField('code',t.code,'tel','tel-country-code','ltr')}</div><div>${formField('phone',t.labels[1],'tel','tel-national','ltr')}</div></div>`;
 if(step===2)fields.innerHTML=formField('email',t.labels[2],'email','email','ltr');
 if(step===3)fields.innerHTML=`<p class="experience-intro" id="experience-help">${t.experienceHelp}</p><fieldset class="experience-options" id="experience-options" aria-describedby="experience-help contact-error"><legend class="experience-legend">${t.labels[3]}</legend>${t.experiences.map((label,i)=>`<label class="experience-option"><input class="experience-radio" type="radio" name="experience" value="${i}" ${answers.experience===String(i)?'checked':''} required><span class="experience-card"><strong>${label}</strong><span>${t.experienceDescriptions[i]}</span></span></label>`).join('')}</fieldset>`;
 if(step===4)fields.innerHTML=`<dl class="review-list">${[answers.name,fullPhone(),answers.email,t.experiences[Number(answers.experience)]].map((value,i)=>`<div><dt>${t.labels[i]} <button type="button" data-edit="${i}" aria-label="${t.edit}: ${t.labels[i]}">${t.edit}</button></dt><dd ${i===1||i===2?'dir="ltr"':''}>${esc(value||'')}</dd></div>`).join('')}</dl>`;
 if(focus)$('#contact-title').focus({preventScroll:true});
}
function saveInput(event){if(Object.hasOwn(answers,event.target.name)){answers[event.target.name]=event.target.value;event.target.removeAttribute('aria-invalid');if(event.target.name==='experience')$('#experience-options')?.removeAttribute('aria-invalid');$('#contact-error').textContent='';}}
function normalizePhone(){let raw=answers.phone.trim();if(raw.startsWith('00'))raw='+'+raw.slice(2);if(raw.startsWith('+')){const digits=raw.replace(/\D/g,'');if(digits.startsWith('961')){answers.code='+961';answers.phone=digits.slice(3);}else{answers.code='';answers.phone='+'+digits;}}}
function fullPhone(){const local=answers.phone.trim();if(local.startsWith('+'))return '+'+local.replace(/\D/g,'');let digits=local.replace(/\D/g,'');if(answers.code.trim()==='+961'&&digits.startsWith('0'))digits=digits.slice(1);return answers.code.trim()+digits;}
function valid(i){if(i===0)return answers.name.trim().length>0&&answers.name.length<=120;if(i===1){normalizePhone();return /^\+\d{7,15}$/.test(fullPhone())&&(answers.phone.startsWith('+')||/^\+[1-9]\d{0,3}$/.test(answers.code.trim()));}if(i===2)return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())&&answers.email.length<255;return ['0','1','2'].includes(answers.experience);}
function submitStep(event){event.preventDefault();let invalid=step<4?(valid(step)?-1:step):[0,1,2,3].findIndex(i=>!valid(i));if(invalid!==-1){if(step===4){step=invalid;renderStep(false);}$('#contact-error').textContent=c().errors[invalid];const el=step===3?$('#experience-options') :$('#contact-fields input,#contact-fields select');el?.setAttribute('aria-invalid','true');if(step===3)$('#contact-fields input[name=experience]')?.focus();return;}if(step<4){step++;renderStep(true);return;}const message=composeMessage();const status=$('#whatsapp-status');status.innerHTML=`<p>${c().whatsappReady}</p><button id="copy-message" type="button">${c().copy}</button><textarea class="copy-fallback" readonly aria-label="${c().copy}">${esc(message)}</textarea>`;const link=document.createElement('a');link.href=`${wa()}?text=${encodeURIComponent(message)}`;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove();}
function composeMessage(){return `Hello Trading Boost Academy,\nName: ${answers.name.trim()}\nPhone: ${fullPhone()}\nEmail: ${answers.email.trim()}\nTrading experience level: ${window.TB_COPY.en.experiences[Number(answers.experience)]}`;}
async function copyMessage(){try{await navigator.clipboard.writeText(composeMessage());$('#copy-message').textContent=c().copied;}catch{$('.copy-fallback').classList.add('visible');$('#copy-message').textContent=c().copyFail;}}
let tutorialPlayer=null;
function closeTutorialVideo(restoreFocus=true){
 const player=tutorialPlayer;if(!player)return;tutorialPlayer=null;
 player.video.pause();player.video.removeAttribute('src');player.video.load();
 if(player.dialog.open)player.dialog.close();player.dialog.remove();
 document.body.classList.remove('video-player-open');
 if(restoreFocus&&player.opener?.isConnected)player.opener.focus({preventScroll:true});
}
function loadVideo(i){
 const entry=cfg.videos[i];if(!entry?.src)return;
 closeTutorialVideo(false);
 const opener=document.activeElement,title=c().tutorials[i][0];
 const modal=document.createElement('dialog');modal.className='tb-video-dialog';modal.setAttribute('aria-labelledby','tb-video-title');
 modal.innerHTML=`<div class="tb-video-header"><h2 id="tb-video-title">${esc(title)}</h2><button class="tb-video-close" type="button" aria-label="${esc(c().close)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="tb-video-stage"></div>`;
 const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.src=entry.src;video.setAttribute('aria-label',title);
 if(entry.poster)video.poster=entry.poster;
 if(entry.captions){const track=document.createElement('track');track.kind='captions';track.src=entry.captions;track.srclang=lang;track.label=lang==='ar'?'العربية':'English';video.append(track);}
 modal.querySelector('.tb-video-stage').append(video);
 video.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();}));
 video.addEventListener('error',()=>{if(tutorialPlayer?.video!==video)return;modal.querySelector('.tb-video-stage').innerHTML=`<div class="tb-video-error"><p>${esc(c().videoError)}</p><a href="${wa()}">${esc(c().support)}</a></div>`;});
 modal.querySelector('.tb-video-close').addEventListener('click',()=>closeTutorialVideo());
 modal.addEventListener('cancel',event=>{event.preventDefault();closeTutorialVideo();});
 modal.addEventListener('click',event=>{if(event.target!==modal)return;const box=modal.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeTutorialVideo();});
 document.body.append(modal);tutorialPlayer={dialog:modal,video,opener};
 document.body.classList.add('video-player-open');modal.showModal();
 modal.querySelector('.tb-video-close').focus({preventScroll:true});video.play().catch(()=>{});
}
// Scroll-driven background artwork settles behind the footer at the page bottom.
let backdropFrame=0,backdropCurrent=null,backdropTarget=null,backdropLastTime=0,backdropObservedMain=null,backdropLayoutObserver=null;
function backdropLogoWidth(){return innerWidth<=650?Math.min(innerWidth*.84,360):innerWidth<=900?Math.min(innerWidth*.76,570):Math.min(innerWidth*.43,550);}
function backdropAt(progress,mobile){
 const points=mobile
  ? [[0,.83,.84,.94],[.15,.62,.49,.9],[.34,.12,.46,.82],[.55,.7,.48,.84],[.78,.8,.5,.9],[1,.82,.5,.88]]
  : [[0,.88,.86,1],[.15,.62,.51,.9],[.34,.08,.48,.76],[.55,.72,.5,.8],[.78,.84,.53,.85],[1,.86,.55,.9]];
 let a=points[0],b=points[points.length-1];
 for(let i=1;i<points.length;i++){if(progress<=points[i][0]){a=points[i-1];b=points[i];break;}}
 const t=Math.max(0,Math.min(1,(progress-a[0])/(b[0]-a[0]||1))),ease=t*t*(3-2*t);
 const result={x:(a[1]+(b[1]-a[1])*ease)*innerWidth,y:(a[2]+(b[2]-a[2])*ease)*innerHeight,scale:a[3]+(b[3]-a[3])*ease,turn:-4+progress*11,tilt:Math.sin(progress*Math.PI*2)*5};
 const edge=backdropLogoWidth()*result.scale*.22;result.x=Math.max(edge,Math.min(innerWidth-edge,result.x));
 return result;
}
function syncHeroCandles(){
 const candles=$('.tb-hero-candles'),hero=$('#home');if(!candles)return;
 if(!hero){candles.style.opacity='0';candles.style.visibility='hidden';candles.classList.add('is-hidden');return;}
 const mobile=innerWidth<=650,key=innerWidth+'x'+innerHeight;
 if(candles.dataset.motionLayout!==key){
  const chart=candles.querySelector('.tb-hero-candles__chart');
  if(chart&&chart.childElementCount!==heroCandleCount())chart.innerHTML=heroCandleBars();
  const left=mobile?12:20,height=mobile?180:220;
  candles.style.left=left+'px';candles.style.top=Math.max(16,(innerHeight-height)*.5)+'px';
  candles.style.width=Math.max(0,innerWidth-left*2)+'px';candles.dataset.motionLayout=key;
 }
 const visibility=Math.max(0,Math.min(1,hero.getBoundingClientRect().bottom/(innerHeight*.6)));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 candles.style.setProperty('--hero-candles-scale',reduce?'1':String(.72+.28*visibility));
 candles.style.opacity=String((mobile?.14:.16)*visibility);
 candles.style.visibility=visibility===0?'hidden':'visible';candles.classList.toggle('is-hidden',visibility===0);
}
function paintBackdrop(){
 const art=$('.page-brand-art');if(!art||!backdropCurrent)return;
 const value=backdropCurrent;
 art.style.setProperty('--scene-x',value.x.toFixed(2)+'px');art.style.setProperty('--scene-y',value.y.toFixed(2)+'px');
 art.style.setProperty('--scene-scale',value.scale.toFixed(4));art.style.setProperty('--scene-turn',value.turn.toFixed(3)+'deg');art.style.setProperty('--scene-tilt',value.tilt.toFixed(3)+'deg');
}
function animateBackdrop(time){
 backdropFrame=0;if(!backdropTarget||!$('.page-background-scene'))return;
 const dt=backdropLastTime?Math.min(50,time-backdropLastTime):16;backdropLastTime=time;
 const ease=1-Math.exp(-dt/130);let moving=false;
 for(const key of ['x','y','scale','turn','tilt']){const delta=backdropTarget[key]-backdropCurrent[key];backdropCurrent[key]+=delta*ease;if(Math.abs(delta)>(key==='scale'?.0005:(key==='x'||key==='y')?.3:.04))moving=true;}
 paintBackdrop();if(moving)backdropFrame=requestAnimationFrame(animateBackdrop);else{backdropCurrent={...backdropTarget};paintBackdrop();backdropLastTime=0;}
}
function syncBackdrop(){
 const scene=$('.page-background-scene'),footer=$('.tb-footer');if(!scene)return;
 const main=$('#main');if(main!==backdropObservedMain&&'ResizeObserver'in window){backdropLayoutObserver?.disconnect();backdropObservedMain=main;backdropLayoutObserver=new ResizeObserver(()=>syncBackdrop());if(main)backdropLayoutObserver.observe(main);}
 const footerBox=footer?.getBoundingClientRect();
 scene.style.visibility='visible';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const end=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 const progress=reduce?0:Math.max(0,Math.min(1,window.scrollY/end));
 backdropTarget=backdropAt(progress,innerWidth<=650);
 // A brief leftward arc, added to the original continuously moving path.
 const phoneSection=document.querySelector('tb-home-section[section="2"]');
 if(phoneSection&&!reduce){
  const phone=phoneSection.shadowRoot?.querySelector('.scene');
  const box=(phone||phoneSection).getBoundingClientRect();
  const distance=(box.top+box.height*.5-innerHeight*.5)/Math.max(1,innerHeight*.7);
  if(Math.abs(distance)<1){
   const arc=(1+Math.cos(distance*Math.PI))*.5;
   backdropTarget.x-=backdropLogoWidth()*.23*arc;
  }
 }
 // As the footer enters view, bring the entire scene into its background.
 const arrival=footerBox?Math.max(0,Math.min(1,(innerHeight-footerBox.top)/Math.max(1,Math.min(footerBox.height,innerHeight)))):0;
 const dock=arrival*arrival*(3-2*arrival);
 if(footerBox&&dock>0&&!reduce){
  const dockScale=innerWidth<=650?.8:.72;
  const destination={x:footerBox.left+footerBox.width-backdropLogoWidth()*dockScale*.42,y:footerBox.top+footerBox.height*.5,scale:dockScale,turn:0,tilt:0};
  for(const key of ['x','y','scale','turn','tilt'])backdropTarget[key]+=(destination[key]-backdropTarget[key])*dock;
 }
 const baseOpacity=innerWidth <= 650 ? 0.14 : innerWidth <= 900 ? 0.2 : 0.28;
 scene.style.setProperty('--scene-art-opacity',(baseOpacity*(1-.25*dock)).toFixed(3));
 scene.classList.toggle('is-footer-docked',dock>=.999);
 if(!backdropCurrent||reduce){if(backdropFrame)cancelAnimationFrame(backdropFrame);backdropFrame=0;backdropCurrent={...backdropTarget};paintBackdrop();backdropLastTime=0;}
 else if(!backdropFrame)backdropFrame=requestAnimationFrame(animateBackdrop);
 syncHeroCandles();
}
let cornerGlowOpacity='';
function syncCornerGlow(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const progress=Math.max(0,Math.min(1,window.scrollY/Math.max(240,innerHeight*.7)));
 const opacity=reduced?(window.scrollY>32?'0':'1'):(1-progress*progress*(3-2*progress)).toFixed(3);
 if(opacity!==cornerGlowOpacity){document.body.style.setProperty('--tb-corner-glow-opacity',opacity);cornerGlowOpacity=opacity;}
}
function syncHeader(){syncCornerGlow();$('#header')?.classList.toggle('is-scrolled',window.scrollY>32||$('#mobileMenu')?.classList.contains('open'));syncBackdrop();}
window.addEventListener('resize',syncHeader,{passive:true});
window.addEventListener('resize',positionFaqUnderline,{passive:true});
window.visualViewport?.addEventListener('resize',syncHeader,{passive:true});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',syncHeader);
let cardEntranceObserver=null;
function initCardEntrances(){
 cardEntranceObserver?.disconnect();
 const targets=[...document.querySelectorAll('#faq>.tb-faq-eyebrow,#tb-faq-title,#faq>.tb-faq-tabs,#faq>.tb-faq-panels,.closing-card,.account-main>.account-card,#account-guide>.guide-intro,#account-guide .guide-card,#account-guide .guide-notice,#account-guide>.support,.contact-page-hero,.contact-page-message>h2,.contact-page-form,.contact-page-details>header,.contact-page-card')];
 const groups=new Map();
 cardEntranceObserver=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');cardEntranceObserver.unobserve(entry.target);}
 },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
 targets.forEach(node=>{
  const i=groups.get(node.parentElement)||0;groups.set(node.parentElement,i+1);
  node.style.setProperty('--tb-panel-entrance-delay',Math.min(i,2)*80+'ms');
  node.classList.add('tb-panel-entrance');cardEntranceObserver.observe(node);
 });
}
function initMotion(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
 initCardEntrances();
 const nodes=document.querySelectorAll('.hero .eyebrows,.hero .content h1,.hero .content>p,.hero .actions,.hero .stats,.section-heading');
 observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}},{threshold:.01,rootMargin:'0px 0px 48px 0px'});
 document.querySelectorAll('tb-home-section').forEach(node=>{node.classList.add('reveal-section');observer.observe(node);});
 const groups=new Map();nodes.forEach(node=>{const i=groups.get(node.parentElement)||0;groups.set(node.parentElement,i+1);node.classList.add('reveal');node.style.setProperty('--reveal-delay',Math.min(i,2)*45+'ms');observer.observe(node);});
}
let ticking=false,scrollIdleTimer=0;window.addEventListener('scroll',()=>{if(!window.TB_SCROLL_ACTIVE){window.TB_SCROLL_ACTIVE=true;document.documentElement.classList.add('is-page-scrolling');}clearTimeout(scrollIdleTimer);scrollIdleTimer=setTimeout(()=>{window.TB_SCROLL_ACTIVE=false;document.documentElement.classList.remove('is-page-scrolling');},160);if(!ticking){ticking=true;requestAnimationFrame(()=>{syncHeader();ticking=false;});}},{passive:true});window.addEventListener('hashchange',()=>{if(dialogOpen)closeContact();render(false);requestAnimationFrame(()=>{const id=location.hash.slice(1);if(id&&!id.startsWith('/'))document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else window.scrollTo(0,0);});});matchMedia('(min-width:901px)').addEventListener('change',event=>{if(event.matches)closeMenu();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',event=>{if(event.matches){observer?.disconnect();cardEntranceObserver?.disconnect();document.querySelectorAll('.reveal,.reveal-section,.tb-panel-entrance').forEach(n=>n.classList.add('is-visible'));}});matchMedia('(max-width:650px)').addEventListener('change',()=>{question=faqInitialQuestion();renderFaq(true)});render(false);if(location.hash&&!location.hash.startsWith('#/'))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();









