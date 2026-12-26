(() => {
'use strict';
const cfg=window.TB_CONFIG, root=document.getElementById('app');
let lang;try{lang=localStorage.getItem('tb-language')==='ar'?'ar':'en';}catch{lang='en';}
let category=0,question=0,step=0,dialogOpen=false,opener=null,observer=null;
const answers={name:'',code:'+961',phone:'',email:'',experience:''};
const $=(selector,scope=document)=>scope.querySelector(selector);
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const c=()=>window.TB_COPY[lang];
const faq=()=>lang==='ar'?window.TB_FAQ_AR:window.TB_FAQ_EN;
const wa=()=>`https://wa.me/${cfg.whatsapp}`;
const icons={whatsapp:'<path d="M20 11.6a8 8 0 0 1-11.7 7.1L4 20l1.3-4.2A8 8 0 1 1 20 11.6Z"/><path d="M9 8c-.6 1.4 1.8 4.9 4.5 6 .8.3 1.6-.2 1.8-1l-1.7-1-1 1c-1.3-.7-2.2-1.6-2.8-2.8l.8-.8L9.8 8Z"/>',instagram:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor" stroke="none"/>',facebook:'<path d="M14 21v-8h3l.5-4H14V7c0-1 .4-1.5 1.7-1.5H18V2.2c-.7-.1-1.8-.2-3-.2-3 0-5 1.8-5 5v2H7v4h3v8"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'};
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
const contact=(label,classes='pill')=>`<button type="button" class="${classes}" data-contact>${label}</button>`;
const account=(label,classes='pill white')=>`<a class="${classes}" href="#/open-trading-account">${label}</a>`;
function brand(){return cfg.logo?`<img class="brand-logo" src="${esc(cfg.logo)}" alt="Trading Boost Academy">`:`TRADING BOOST<span>${c().brand}</span>`;}
function header(){const t=c();const nav=t.nav.map((n,i)=>`<a href="${['#/','#academy','#about','#contact'][i]}">${n}</a>`).join('');return `<a class="skip-link" href="#main">${t.skip}</a><header class="header" id="header"><div class="bar"><a class="brand" href="#/" aria-label="Trading Boost Academy">${brand()}</a><nav class="desktop-links" aria-label="${lang==='ar'?'القائمة الرئيسية':'Main navigation'}">${nav}</nav><div class="controls"><button class="pill language" type="button" data-language lang="${lang==='en'?'ar':'en'}">${t.switch}</button>${contact(t.touch,'pill contact')}${account(t.start,'pill white start')}<button class="menu-toggle" id="menuButton" aria-label="${t.menu}" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button></div></div><div class="mobile-panel" id="mobileMenu" inert><nav aria-label="${lang==='ar'?'قائمة الهاتف':'Mobile navigation'}">${nav}</nav><div class="mobile-actions">${contact(t.touch)}${account(t.start)}</div></div></header>`;}
function footer(){const t=c();return `<footer class="tb-footer"><div class="tb-footer-content"><a class="tb-footer-brand" href="#/">${brand()}</a><p class="tb-footer-tagline">${t.tagline}</p><nav class="tb-footer-socials" aria-label="${lang==='ar'?'التواصل الاجتماعي':'Social and contact links'}"><a href="${wa()}" aria-label="WhatsApp" title="WhatsApp">${icon('whatsapp')}</a><a href="${esc(cfg.instagram)}" aria-label="Instagram" title="Instagram">${icon('instagram')}</a><a href="${esc(cfg.facebook)}" aria-label="Facebook" title="Facebook">${icon('facebook')}</a>${cfg.email?`<a href="mailto:${esc(cfg.email)}" aria-label="Email">${icon('mail')}</a>`:`<span class="tb-footer-email" role="img" aria-label="${lang==='ar'?'البريد الإلكتروني قريباً':'Email coming soon'}" title="${t.soon}">${icon('mail')}</span>`}</nav><p class="tb-footer-disclaimer"><strong class="tb-footer-risk-label">${t.riskLabel}</strong> ${t.risk}</p><p class="tb-footer-copyright">© ${new Date().getFullYear()} ${t.rights}</p></div></footer>`;}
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
function guide(){const t=c();return `<section class="guide" id="account-guide" aria-labelledby="guide-title"><div class="guide-intro"><h2 id="guide-title">${t.guideTitle}</h2><p>${t.guideIntro}</p></div><div class="guide-grid">${t.tutorials.map(([title,desc],i)=>`<article class="guide-card"><div class="guide-step">${t.step} ${String(i+1).padStart(2,'0')}</div><h3>${title}</h3><p>${desc}</p><div class="video-slot" id="video-slot-${i}">${cfg.videos[i].src?`<button class="play-tutorial" type="button" data-video="${i}" aria-label="${t.play}: ${title}">${cfg.videos[i].poster?`<img src="${esc(cfg.videos[i].poster)}" alt="" loading="lazy">`:''}<span class="play-symbol" aria-hidden="true">▷</span><strong>${t.video} ${String(i+1).padStart(2,'0')}</strong><span>${t.play}</span></button>`:`<strong>${t.video} ${String(i+1).padStart(2,'0')}</strong><span>${t.missingVideo}</span><a href="${wa()}">${t.support}</a>`}</div></article>`).join('')}</div><aside class="notice" aria-labelledby="notice-title"><h3 id="notice-title">${t.noticeTitle}</h3><p>${t.notice}</p></aside><a class="support" href="${wa()}">${t.support}</a></section>`;}
function faqSection(){
 const t=c(),groups=faq();
 return `<section class="tb-faq" id="faq" aria-labelledby="tb-faq-title" data-efeito="abas-deslizantes" data-cor="#3781fc"><div class="tb-faq-eyebrow">FAQ</div><h2 id="tb-faq-title">${t.faqTitle}</h2><div class="tb-faq-tabs" role="tablist" aria-label="${t.faqTitle}">${groups.map((g,i)=>`<button type="button" role="tab" id="faq-tab-${i}" aria-controls="faq-panel-${i}" data-category="${i}" aria-selected="${category===i}" tabindex="${category===i?0:-1}">${g.category}</button>`).join('')}</div><div class="tb-faq-panels">${groups.map((g,i)=>`<section id="faq-panel-${i}" role="tabpanel" aria-labelledby="faq-tab-${i}">${faqPanelHtml(i,i===category?question:0)}</section>`).join('')}</div><p class="tb-faq-support">${t.faqSupport.replace('WhatsApp',`<a href="${wa()}">WhatsApp</a>`).replace('عبر واتساب',`عبر <a href="${wa()}">واتساب</a>`)}</p></section>`;
}
function closing(){const t=c();return `<section class="section-shell closing" id="contact"><div class="closing-card"><h2>${t.ctaTitle}</h2><p>${t.ctaIntro}</p><div class="actions">${contact(t.touch,'pill white')}${account(t.openAccount,'pill')}</div></div></section>`;}
function accountPage(){const t=c();return `<main id="main" class="account-main" tabindex="-1"><section class="account-card"><div class="section-eyebrow">${t.accountEye}</div><h1>${t.accountTitle}</h1><p>${t.accountIntro}</p><a class="pill white account-button" href="${esc(cfg.accountUrl)}">${t.openAccount}</a><div class="signin-line">${t.already} <a href="${esc(cfg.accountUrl)}">${t.signIn}</a></div><a class="return-home" href="#/">${t.returnHome}</a></section>${guide()}</main>`;}
function dialog(){return `<dialog id="connect-dialog" aria-labelledby="contact-title"><div class="contact-card"><div class="contact-header"><span>${c().connect}</span><div><button type="button" class="contact-language" data-language>${c().switch}</button><button type="button" class="close-contact" data-close-contact aria-label="${c().close}">×</button></div></div><div class="contact-progress" id="contact-progress"></div><h2 id="contact-title" tabindex="-1"></h2><form id="contact-form" novalidate><div id="contact-fields"></div><p id="contact-error" class="form-error" role="alert"></p><p class="contact-helper" id="contact-helper"></p><div class="contact-actions"><button type="button" class="pill" id="contact-back"></button><button type="submit" class="pill white" id="contact-next"></button></div><p class="contact-privacy">${c().privacy}</p><div id="whatsapp-status" aria-live="polite"></div></form></div></dialog>`;}
function render(restoreScroll=true){const y=window.scrollY,wasOpen=dialogOpen;observer?.disconnect();document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=lang==='ar'?'أكاديمية تريدينغ بوست | تعلّم • حلّل • تداول بذكاء':'Trading Boost Academy | Learn • Analyze • Trade Smart';const isAccount=location.hash.startsWith('#/open-trading-account');root.innerHTML='<div class="page-background-scene" aria-hidden="true">'+heroCandles()+'<div class="page-brand-art" aria-hidden="true"><img src="assets/trading-boost-metallic-clean.svg" alt="" width="1280" height="1280" decoding="async" draggable="false"></div></div>'+header()+(isAccount?accountPage():`<main id="main" tabindex="-1">${hero()}${window.TB_HOME_SECTIONS()}${faqSection()}${closing()}</main>`)+footer()+dialog();if(!isAccount){renderFaq();initFaqTabs();}wire();syncHeader();initMotion();if(wasOpen){$('#connect-dialog').showModal();document.body.classList.add('dialog-open');renderStep(false);}if(restoreScroll)window.scrollTo(0,y);}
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
  const panel=$('#faq-panel-'+index);if(panel)panel.innerHTML=faqPanelHtml(index,index===category?question:0);
 });
 document.querySelectorAll('[data-category]').forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===category));tab.tabIndex=i===category?0:-1;});
 positionFaqUnderline();
}
function initFaqTabs(){
 const section=$('#faq');if(!section)return;
 window.Efeitos?.['abas-deslizantes'](section);
 section.addEventListener('abas-deslizantes',event=>{category=event.detail.indice;question=0;renderFaq();});
 requestAnimationFrame(positionFaqUnderline);
 document.fonts?.ready.then(()=>{if(section.isConnected)positionFaqUnderline();});
}
function closeMenu(focus=false){const panel=$('#mobileMenu'),button=$('#menuButton');panel.classList.remove('open');panel.inert=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label',c().menu);if(focus)button.focus();syncHeader();}
function toggleMenu(){const panel=$('#mobileMenu'),button=$('#menuButton');const open=button.getAttribute('aria-expanded')!=='true';panel.classList.toggle('open',open);panel.inert=!open;button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?c().close:c().menu);syncHeader();}
function wire(){root.onclick=event=>{const target=event.target.closest('button,a');if(!target)return;if(target.hasAttribute('data-contact')){closeMenu();openContact(target);}else if(target.hasAttribute('data-language')){lang=lang==='en'?'ar':'en';try{localStorage.setItem('tb-language',lang);}catch{}render();const toggle=dialogOpen?$('.contact-language'):$('[data-language]');toggle?.focus({preventScroll:true});}else if(target.id==='menuButton')toggleMenu();else if(target.hasAttribute('data-close-contact'))closeContact();else if(target.hasAttribute('data-category')){if(!$('#faq')?.dataset.efAbasDesl){category=Number(target.dataset.category);question=0;renderFaq();}}else if(target.hasAttribute('data-question')){const nextQuestion=Number(target.dataset.question);question=matchMedia('(max-width:650px)').matches&&question===nextQuestion?-1:nextQuestion;renderFaq();$(`#faq-question-${category}-${nextQuestion}`).focus({preventScroll:true});}else if(target.hasAttribute('data-question-prev')||target.hasAttribute('data-question-next')){const len=faq()[category].items.length;question=(question+(target.hasAttribute('data-question-prev')?-1:1)+len)%len;renderFaq();}else if(target.hasAttribute('data-video'))loadVideo(Number(target.dataset.video));else if(target.id==='contact-back'){if(step===0)closeContact();else{step--;renderStep(true);}}else if(target.hasAttribute('data-edit')){step=Number(target.dataset.edit);renderStep(true);}else if(target.id==='copy-message')copyMessage();else if(target.tagName==='A'&&target.getAttribute('href')?.startsWith('#'))closeMenu();};root.onkeydown=event=>{const tab=event.target.closest('[data-category]');if(tab&&!$('#faq')?.dataset.efAbasDesl){let i=Number(tab.dataset.category);if(event.key==='ArrowRight')i=(i+1)%5;else if(event.key==='ArrowLeft')i=(i+4)%5;else if(event.key==='Home')i=0;else if(event.key==='End')i=4;else return;event.preventDefault();category=i;question=0;renderFaq();$(`#faq-tab-${i}`).focus();}if(event.key==='Escape'&&!dialogOpen)closeMenu(true);};$('#connect-dialog').addEventListener('cancel',event=>{event.preventDefault();closeContact();});$('#connect-dialog').addEventListener('click',event=>{if(event.target===$('#connect-dialog')){const b=event.target.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)closeContact();}});$('#contact-form').addEventListener('submit',submitStep);$('#contact-form').addEventListener('input',saveInput);$('#contact-form').addEventListener('change',saveInput);document.querySelectorAll('[data-category]').forEach(tab=>tab.addEventListener('focus',()=>tab.scrollIntoView({block:'nearest',inline:'nearest'})));}
function openContact(button){opener=button;dialogOpen=true;step=0;renderStep(false);$('#connect-dialog').showModal();document.body.classList.add('dialog-open');$('#contact-title').focus({preventScroll:true});}
function closeContact(){dialogOpen=false;$('#connect-dialog').close();document.body.classList.remove('dialog-open');const target=opener?.isConnected?opener:$('[data-contact]');target?.focus({preventScroll:true});}
function formField(name,label,type,autocomplete,dir='auto'){return `<label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" dir="${dir}" value="${esc(answers[name])}" aria-describedby="contact-error" required>`;}
function renderStep(focus){const t=c();$('#contact-title').textContent=t.formTitles[step];$('#contact-progress').innerHTML=`<span>${step<4?`${t.step} ${step+1} / 4`:t.review}</span><div class="progress-bars" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<=step?'active':''}"></i>`).join('')}</div>`;$('#contact-error').textContent='';$('#whatsapp-status').replaceChildren();$('#contact-helper').textContent=step===4?t.sendHelper:t.formHelper;$('#contact-back').textContent=step===0?t.cancel:t.back;$('#contact-next').textContent=step===4?t.send:step===3?t.review:t.continue;const fields=$('#contact-fields');if(step===0)fields.innerHTML=formField('name',t.labels[0],'text','name');if(step===1)fields.innerHTML=`<div class="phone-fields" dir="ltr"><div class="country-code-field">${formField('code',t.code,'tel','tel-country-code','ltr')}</div><div>${formField('phone',t.labels[1],'tel','tel-national','ltr')}</div></div>`;if(step===2)fields.innerHTML=formField('email',t.labels[2],'email','email','ltr');if(step===3)fields.innerHTML=`<label for="field-experience">${t.labels[3]}</label><select id="field-experience" name="experience" aria-describedby="contact-error" required><option value="">${t.choose}</option>${t.experiences.map((label,i)=>`<option value="${i}" ${answers.experience===String(i)?'selected':''}>${label}</option>`).join('')}</select>`;if(step===4)fields.innerHTML=`<dl class="review-list">${[answers.name,fullPhone(),answers.email,t.experiences[Number(answers.experience)]].map((value,i)=>`<div><dt>${t.labels[i]} <button type="button" data-edit="${i}" aria-label="${t.edit}: ${t.labels[i]}">${t.edit}</button></dt><dd ${i===1||i===2?'dir="ltr"':''}>${esc(value||'')}</dd></div>`).join('')}</dl>`;if(focus)$('#contact-title').focus({preventScroll:true});}
function saveInput(event){if(Object.hasOwn(answers,event.target.name)){answers[event.target.name]=event.target.value;event.target.removeAttribute('aria-invalid');$('#contact-error').textContent='';}}
function normalizePhone(){let raw=answers.phone.trim();if(raw.startsWith('00'))raw='+'+raw.slice(2);if(raw.startsWith('+')){const digits=raw.replace(/\D/g,'');if(digits.startsWith('961')){answers.code='+961';answers.phone=digits.slice(3);}else{answers.code='';answers.phone='+'+digits;}}}
function fullPhone(){const local=answers.phone.trim();if(local.startsWith('+'))return '+'+local.replace(/\D/g,'');let digits=local.replace(/\D/g,'');if(answers.code.trim()==='+961'&&digits.startsWith('0'))digits=digits.slice(1);return answers.code.trim()+digits;}
function valid(i){if(i===0)return answers.name.trim().length>0&&answers.name.length<=120;if(i===1){normalizePhone();return /^\+\d{7,15}$/.test(fullPhone())&&(answers.phone.startsWith('+')||/^\+[1-9]\d{0,3}$/.test(answers.code.trim()));}if(i===2)return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())&&answers.email.length<255;return ['0','1','2'].includes(answers.experience);}
function submitStep(event){event.preventDefault();let invalid=step<4?(valid(step)?-1:step):[0,1,2,3].findIndex(i=>!valid(i));if(invalid!==-1){if(step===4){step=invalid;renderStep(false);}$('#contact-error').textContent=c().errors[invalid];const el=$('#contact-fields input,#contact-fields select');el?.setAttribute('aria-invalid','true');return;}if(step<4){step++;renderStep(true);return;}const message=composeMessage();const status=$('#whatsapp-status');status.innerHTML=`<p>${c().whatsappReady}</p><button id="copy-message" type="button">${c().copy}</button><textarea class="copy-fallback" readonly aria-label="${c().copy}">${esc(message)}</textarea>`;const link=document.createElement('a');link.href=`${wa()}?text=${encodeURIComponent(message)}`;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove();}
function composeMessage(){return `Hello Trading Boost Academy,\nName: ${answers.name.trim()}\nPhone: ${fullPhone()}\nEmail: ${answers.email.trim()}\nPrevious trading experience: ${window.TB_COPY.en.experiences[Number(answers.experience)]}`;}
async function copyMessage(){try{await navigator.clipboard.writeText(composeMessage());$('#copy-message').textContent=c().copied;}catch{$('.copy-fallback').classList.add('visible');$('#copy-message').textContent=c().copyFail;}}
function loadVideo(i){const entry=cfg.videos[i];if(!entry?.src)return;const host=$(`#video-slot-${i}`);const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='none';video.src=entry.src;video.setAttribute('aria-label',c().tutorials[i][0]);if(entry.poster)video.poster=entry.poster;if(entry.captions){const track=document.createElement('track');track.kind='captions';track.src=entry.captions;track.srclang=lang;track.label=lang==='ar'?'العربية':'English';video.append(track);}host.replaceChildren(video);video.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();}));video.addEventListener('error',()=>{host.innerHTML=`<p>${c().videoError}</p><a href="${wa()}">${c().support}</a>`;});video.play().catch(()=>{});}
// Scroll-driven background artwork settles behind the footer at the page bottom.
let backdropFrame=0,backdropCurrent=null,backdropTarget=null,backdropLastTime=0,backdropObservedMain=null,backdropLayoutObserver=null;
function backdropLogoWidth(){return innerWidth<=650?Math.min(innerWidth*.84,360):innerWidth<=900?Math.min(innerWidth*.76,570):Math.min(innerWidth*.54,690);}
function backdropAt(progress,mobile){
 const points=mobile
  ? [[0,.83,.84,.94],[.15,.62,.49,.9],[.34,.12,.46,.82],[.55,.33,.48,.84],[.78,.56,.5,.9],[1,.5,.5,.88]]
  : [[0,.88,.86,1],[.15,.62,.51,.9],[.34,.08,.48,.76],[.55,.22,.5,.8],[.78,.54,.53,.85],[1,.55,.55,.9]];
 let a=points[0],b=points[points.length-1];
 for(let i=1;i<points.length;i++){if(progress<=points[i][0]){a=points[i-1];b=points[i];break;}}
 const t=Math.max(0,Math.min(1,(progress-a[0])/(b[0]-a[0]||1))),ease=t*t*(3-2*t);
 const result={x:(a[1]+(b[1]-a[1])*ease)*innerWidth,y:(a[2]+(b[2]-a[2])*ease)*innerHeight,scale:a[3]+(b[3]-a[3])*ease,turn:-4+progress*11,tilt:Math.sin(progress*Math.PI*2)*5};
 const edge=backdropLogoWidth()*result.scale*.22;result.x=Math.max(edge,Math.min(innerWidth-edge,result.x));
 return result;
}
function syncHeroCandles(){
 const candles=$('.tb-hero-candles'),art=$('.page-brand-art'),hero=$('#home');
 if(!candles)return;
 if(!art||!hero||!backdropCurrent){candles.style.opacity='0';candles.style.visibility='hidden';candles.classList.add('is-hidden');return;}
 const chart=candles.querySelector('.tb-hero-candles__chart');
 if(chart&&chart.childElementCount!==heroCandleCount())chart.innerHTML=heroCandleBars();
 const mobile=innerWidth<=650,left=mobile?12:20;
 // A full-width chart centered in the viewport, independent of logo clearance.
 const width=Math.max(0,innerWidth-left*2);
 const chartHeight=mobile?180:220;
 const top=Math.max(16,(innerHeight-chartHeight)*.5);
 const visibility=Math.max(0,Math.min(1,hero.getBoundingClientRect().bottom/(innerHeight*.6)));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 candles.style.setProperty('--hero-candles-scale',reduce?'1':String(.72+.28*visibility));
 candles.style.left=left.toFixed(2)+'px';candles.style.top=top.toFixed(2)+'px';
 candles.style.width=width.toFixed(2)+'px';candles.style.opacity=String((mobile?.14:.16)*visibility);
 candles.style.visibility=visibility===0?'hidden':'visible';candles.classList.toggle('is-hidden',visibility===0);
}
function paintBackdrop(){
 const scene=$('.page-background-scene');if(!scene||!backdropCurrent)return;
 const value=backdropCurrent;
 scene.style.setProperty('--scene-x',value.x.toFixed(2)+'px');scene.style.setProperty('--scene-y',value.y.toFixed(2)+'px');
 scene.style.setProperty('--scene-scale',value.scale.toFixed(4));scene.style.setProperty('--scene-turn',value.turn.toFixed(3)+'deg');scene.style.setProperty('--scene-tilt',value.tilt.toFixed(3)+'deg');
 syncHeroCandles();
}
function animateBackdrop(time){
 backdropFrame=0;if(!backdropTarget||!$('.page-background-scene'))return;
 const dt=backdropLastTime?Math.min(50,time-backdropLastTime):16;backdropLastTime=time;
 const ease=1-Math.exp(-dt/170);let moving=false;
 for(const key of ['x','y','scale','turn','tilt']){const delta=backdropTarget[key]-backdropCurrent[key];backdropCurrent[key]+=delta*ease;if(Math.abs(delta)>(key === 'scale' ? 0.0001 : 0.025))moving=true;}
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
 // As the footer enters view, bring the entire scene into its background.
 const arrival=footerBox?Math.max(0,Math.min(1,(innerHeight-footerBox.top)/Math.max(1,Math.min(footerBox.height,innerHeight)))):0;
 const dock=arrival*arrival*(3-2*arrival);
 if(footerBox&&dock>0&&!reduce){
  const dockScale=innerWidth<=650?.8:.72;
  const destination={x:footerBox.left+footerBox.width-backdropLogoWidth()*dockScale*.22,y:footerBox.top+footerBox.height*.5,scale:dockScale,turn:0,tilt:0};
  for(const key of ['x','y','scale','turn','tilt'])backdropTarget[key]+=(destination[key]-backdropTarget[key])*dock;
 }
 const baseOpacity=innerWidth <= 650 ? 0.14 : innerWidth <= 900 ? 0.2 : 0.28;
 scene.style.setProperty('--scene-art-opacity',(baseOpacity*(1-.25*dock)).toFixed(3));
 scene.classList.toggle('is-footer-docked',dock>=.999);
 if(!backdropCurrent||reduce){if(backdropFrame)cancelAnimationFrame(backdropFrame);backdropFrame=0;backdropCurrent={...backdropTarget};paintBackdrop();backdropLastTime=0;}
 else if(!backdropFrame)backdropFrame=requestAnimationFrame(animateBackdrop);
 syncHeroCandles();
}
function syncHeader(){$('#header')?.classList.toggle('is-scrolled',window.scrollY>32||$('#mobileMenu')?.classList.contains('open'));syncBackdrop();}
window.addEventListener('resize',syncHeader,{passive:true});
window.addEventListener('resize',positionFaqUnderline,{passive:true});
window.visualViewport?.addEventListener('resize',syncHeader,{passive:true});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',syncHeader);
function initMotion(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;const nodes=document.querySelectorAll('.eyebrows,.content h1,.content>p,.actions,.stats,.guide-intro,.guide-card,.notice,.section-heading,.glass-card,.focus-card,.module-list,.tb-faq-eyebrow,.tb-faq h2,.tb-faq-tabs,.tb-faq-grid,.closing-card');observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}},{threshold:.05});nodes.forEach((node,i)=>{node.classList.add('reveal');node.style.setProperty('--reveal-delay',`${(i%3)*65}ms`);observer.observe(node);});}
let ticking=false;window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{syncHeader();ticking=false;});}},{passive:true});window.addEventListener('hashchange',()=>{if(dialogOpen)closeContact();render(false);requestAnimationFrame(()=>{const id=location.hash.slice(1);if(id&&!id.startsWith('/'))document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else window.scrollTo(0,0);});});matchMedia('(min-width:901px)').addEventListener('change',event=>{if(event.matches)closeMenu();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',event=>{if(event.matches){observer?.disconnect();document.querySelectorAll('.reveal').forEach(n=>n.classList.add('is-visible'));}});matchMedia('(max-width:650px)').addEventListener('change',()=>renderFaq(true));render(false);if(location.hash&&!location.hash.startsWith('#/'))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();









