/* Adapted from the four HTML sections supplied by the website owner.
   Shadow DOM contains each section's original selectors and keyframes. */
(()=>{'use strict';
const glassStyles=[
      "/* Trading Boost: translucent surfaces, crisp content, original section behavior. */\n.card:not(.scene *),.chart:not(.scene *),.signal:not(.scene *),.floating:not(.scene *),.panel:n",
      "ot(.scene *),.glass:not(.scene *) {\n background:linear-gradient(135deg,rgba(255,255,255,.055),rgba(255,255,255,.012)),rgba(34,53,80,.82);\n border-color:rgba(210,227,255,.14);\n box-",
      "shadow:inset 0 1px 0 rgba(255,255,255,.065),0 10px 30px rgba(0,0,0,.12);\n}\n.card:not(.scene *).active,.phone .card:not(.scene *).active {\n background:linear-gradient(135deg,rgba(71",
      ",140,253,.15),rgba(255,255,255,.025)),rgba(36,60,91,.72);\n border-color:rgba(120,173,255,.46);\n box-shadow:inset 0 1px 0 rgba(230,241,255,.12),0 10px 30px rgba(0,0,0,.14);\n}\n.bubbl",
      "e:not(.scene *),.bubble:not(.scene *).sent,.avatar:not(.scene *),.badge:not(.scene *),.more:not(.scene *),.month:not(.scene *).active,#openReport {\n border-color:rgba(210,227,255,.",
      "15);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.07);\n}\n.bubble:not(.scene *) {background:rgba(46,69,102,.62)}\n.bubble:not(.scene *).sent {background:rgba(71,140,253,.2)}\n.more:not",
      "(.scene *) {background:linear-gradient(120deg,rgba(71,140,253,.78),rgba(47,101,253,.65));color:#fff}\n.more:not(.scene *):hover {background:linear-gradient(120deg,rgba(88,153,255,.8",
      "6),rgba(60,115,255,.76))}\n#openReport {background:rgba(161,197,247,.045)}\n@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {\n .card:not(.scene *),.cha",
      "rt:not(.scene *),.signal:not(.scene *),.floating:not(.scene *),.panel:not(.scene *),.glass:not(.scene *) {\n  background:linear-gradient(135deg,rgba(255,255,255,.055),rgba(255,255,2",
      "55,.012)),rgba(34,53,80,.48);\n  -webkit-backdrop-filter:blur(24px) saturate(115%);backdrop-filter:blur(24px) saturate(115%);\n }\n .card:not(.scene *).active,.phone .card:not(.scene ",
      "*).active {\n  background:linear-gradient(135deg,rgba(71,140,253,.15),rgba(255,255,255,.025)),rgba(36,60,91,.5);\n }\n .bubble:not(.scene *),.bubble:not(.scene *).sent,.avatar:not(.sc",
      "ene *),.badge:not(.scene *),.more:not(.scene *),.month:not(.scene *).active,#openReport,.stats>div:not(.scene *) {\n  -webkit-backdrop-filter:blur(12px) saturate(110%);backdrop-filt",
      "er:blur(12px) saturate(110%);\n }\n}\n@media(max-width:650px){\n .card:not(.scene *),.chart:not(.scene *),.signal:not(.scene *),.floating:not(.scene *),.panel:not(.scene *),.glass:not(",
      ".scene *) {\n  -webkit-backdrop-filter:blur(14px) saturate(110%);backdrop-filter:blur(14px) saturate(110%);\n }\n .bubble:not(.scene *),.bubble:not(.scene *).sent,.avatar:not(.scene *",
      "),.badge:not(.scene *),.more:not(.scene *),.month:not(.scene *).active,#openReport,.stats>div:not(.scene *) {\n  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);\n }\n}\n\n/",
      "* Show more matches Explore our Academy, including its hover and blur. */\n.more:not(.scene *){\n background:var(--tb-secondary-glass,linear-gradient(135deg,rgba(255,255,255,.065),rg",
      "ba(255,255,255,.02)),rgba(43,64,93,.65));\n color:#e9f1ff;border-color:var(--tb-glass-border,rgba(210,227,255,.14));\n -webkit-backdrop-filter:blur(16px) saturate(115%);backdrop-filt",
      "er:blur(16px) saturate(115%);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 5px 16px rgba(0,0,0,.08);\n}\n.more:not(.scene *):hover{background:var(--tb-secondary-glass-hover,rgb",
      "a(47,73,108,.68));border-color:rgba(210,227,255,.27);color:#fff}\n@media(max-width:650px){.more:not(.scene *){-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}}\n\n:host{",
      "font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}\n\n/* Match the account guide's white-to-blue heading trea",
      "tment. */\n:host header.tb-section-intro .tb-section-title{\n background-image:var(--tb-title-gradient,linear-gradient(105deg,#edf0f7 0%,#edf0f7 40%,var(--blue,#3781fc) 100%));backgr",
      "ound-color:#edf0f7;\n -webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;\n}\n:host header.tb-section-intro .tb-section-title span",
      "{background:none;color:inherit;-webkit-text-fill-color:inherit}\n\n\n@media(max-width:650px){\n :host{opacity:1!important;translate:none!important;transition:none!important}\n .tb-secti",
      "on-main *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n header,.tb-section-title span,.active h2{animation:none!important;filter:none!important}\n .tb-sign",
      "al-demo .tb-demo-surface{box-shadow:none!important}\n}\n@media(max-width:650px) and (prefers-reduced-motion:no-preference){\n .tb-signal-demo{animation:tb-demo-float 5s ease-in-out in",
      "finite;will-change:transform}\n}\n@keyframes tb-demo-float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-6px,0)}}\n\n/* Only resting surfaces adopt the Academy butt",
      "on's clear glass. */\n:host :is(.card,.chart,.signal,.floating,.panel,.glass):not(.scene *):not(.active):not(.selected):not(.is-open){\n background:var(--tb-clear-layer,var(--tb-matc",
      "hing-layer-glass));\n border-color:var(--tb-glass-border);\n -webkit-backdrop-filter:blur(24px) saturate(115%);backdrop-filter:blur(24px) saturate(115%);\n box-shadow:var(--tb-glass-s",
      "hadow);\n}\n@media(max-width:650px){\n :host :is(.card,.chart,.signal,.floating,.panel,.glass):not(.scene *):not(.active):not(.selected):not(.is-open){\n  -webkit-backdrop-filter:blur(",
      "14px) saturate(115%);backdrop-filter:blur(14px) saturate(115%);\n }\n}\n"
    ].join('')+"\n/* Shared resting layers match the Contact panels. */\n:host :is(.card,.chart,.signal,.floating,.panel,.glass):not(.scene *):not(.active):not(.selected):not(.is-active):not(.is-open):not([aria-selected=\"true\"]):not([aria-pressed=\"true\"]):not([aria-expanded=\"true\"]){\n background:linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,.015)),rgba(10,22,42,.58);\n border-color:rgba(130,175,255,.24);border-top-color:rgba(115,169,255,.52);border-inline-start-color:rgba(115,169,255,.55);border-inline-end-color:rgba(115,169,255,.42);border-bottom-color:rgba(115,169,255,.38);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 18px 42px rgba(0,0,0,.28),-2px -2px 9px rgba(70,139,255,.08),2px 2px 9px rgba(70,139,255,.08);\n -webkit-backdrop-filter:blur(22px) saturate(120%);backdrop-filter:blur(22px) saturate(120%);\n}\n";
const templates=[
  {
    html: [
      "<div class=\"tb-section-main\"><header class=\"tb-section-intro\"><div class=\"tb-section-eyebrow\">HOW WE HELP</div><h2 class=\"tb-section-title\">Beyond the Charts.</h2><p>Combining know",
      "ledge, analysis, and guidance at every stage of your trading journey.</p></header><div class=\"layout\"><div class=\"timeline\" id=\"timeline\"><div class=\"track\" id=\"track\"><div class=\"",
      "progress\" id=\"progress\"><div class=\"dot\"></div></div></div><div id=\"services\"></div><div id=\"end\"></div></div><div class=\"visual\"><div class=\"tb-signal-demo\" role=\"button\" tabindex",
      "=\"0\"><div class=\"chart tb-demo-surface tb-demo-chart-glass\" aria-hidden=\"true\"></div><div class=\"signal tb-demo-surface tb-demo-card-glass\" aria-hidden=\"true\"></div><div class=\"sig",
      "nal tb-demo-surface tb-demo-note-glass\" aria-hidden=\"true\"></div><div class=\"tb-demo-art\"></div></div></div></div></div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;background:#212b3d;color:#edf0f7;font-family:Arial,sans-serif}.tb-section-main{max-width:1150px;margin:auto;padding:65px 40px}.tb-section-ti",
      "tle{font-size:clamp(36px,6vw,64px);letter-spacing:-2px;margin:0 0 15px}.tb-section-title span{color:#7eb1ff;display:inline-block;animation:reveal .8s .2s both}header p{color:#adb7c",
      "9;max-width:650px;line-height:1.7}header{margin-bottom:40px;animation:reveal .8s both}.layout{display:grid;grid-template-columns:46% 54%;gap:0}.timeline{position:relative;padding-l",
      "eft:36px;padding-right:45px}.track{position:absolute;left:5px;width:1px;background:#394c6b}.progress{position:absolute;width:2px;background:#4893ff;box-shadow:0 0 12px #4893ff;tran",
      "sition:height .28s cubic-bezier(.2,.85,.25,1)}.dot{position:absolute;bottom:-5px;left:-4px;width:10px;height:10px;border-radius:50%;background:#e5f4ff;box-shadow:0 0 8px #77c5ff,0 ",
      "0 22px #4893ff}.service{padding:8px 0 40px;margin-bottom:20px;opacity:.46;transition:opacity .35s}.service.active{opacity:1}.service svg{width:26px;height:26px;stroke:#81b3ff;fill:",
      "none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.number{font-size:10px;letter-spacing:1.5px;color:#7eb1ff;margin-top:9px}h2{font-size:25px;margin:8px 0 10px;letter",
      "-spacing:-.5px}.service p{font-size:15px;line-height:1.65;color:#b0bbce;margin:0}.active h2{animation:reveal .45s both}.visual{position:sticky;top:18vh;height:340px;align-self:star",
      "t;display:flex;align-items:center;justify-content:center}.chartwrap{position:relative;width:90%;height:300px}.chart{position:absolute;right:0;top:0;width:94%;height:270px;backgroun",
      "d:linear-gradient(145deg,#27354b,#242f42);border:1px solid #384d6e;border-radius:14px;overflow:hidden}.charthead{display:flex;justify-content:space-between;padding:14px;font:bold 1",
      "2px monospace}.signal{position:absolute;left:0;bottom:0;width:57%;max-width:220px;border:1px solid #41597c;background:linear-gradient(145deg,#2d3d57,#243044);border-radius:12px;pad",
      "ding:14px;box-shadow:0 15px 30px #0008;animation:float 6s infinite ease-in-out}.level{display:flex;justify-content:space-between;font-size:12px;padding:7px 0}.small{font-size:10px;",
      "color:#82b6ff}.note{font-size:10px;color:#8e9bb0;margin-top:10px}.count{position:fixed;bottom:15px;right:20px;color:#7eb1ff;font-size:12px;background:#27354b;padding:9px 13px;borde",
      "r-radius:20px}@keyframes reveal{from{opacity:0;transform:translateY(8px);filter:blur(3px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}@keyframes float{50%{transform:transl",
      "ateY(-6px)}}@media(max-width:650px){.tb-section-main{padding:35px 20px}.layout{grid-template-columns:1fr}.visual{grid-row:1;position:relative;top:0;height:310px;margin-bottom:25px}",
      ".timeline{padding-right:0}.chartwrap{max-width:420px}h2{font-size:22px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n.candle{transfo",
      "rm-box:fill-box;transform-origin:center bottom;animation:candleGrow 650ms cubic-bezier(.18,.8,.25,1) both;animation-delay:var(--delay)}@keyframes candleGrow{from{transform:scaleY(.",
      "025);opacity:0}to{transform:scaleY(1);opacity:1}}@media(prefers-reduced-motion:reduce){.candle{transform:none;opacity:1}}\n:host{display:block;position:relative;min-width:0;max-widt",
      "h:100%;margin:0;padding:0;background:transparent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-height:1.5;isolation:isolate}button{font-family:inherit}a{color:#",
      "a7c9ff}.tb-section-main{width:100%;max-width:1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-hei",
      "ght:1.2;text-wrap:balance}header p{font-size:15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin:18px auto 0}header{margin-bottom:36px}img{max-width:100%}button",
      ":focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.signal,.floating,.panel{border-color:rgba(163,212,255,.2);backgro",
      "und:linear-gradient(145deg,rgba(35,57,89,.94),rgba(31,48,73,.97))}.count{position:absolute;bottom:16px;right:32px}.note{line-height:1.7}.modes{display:none}@media(max-width:650px){",
      ".tb-section-main{padding:46px 20px}.tb-section-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100",
      "%}}\n.tb-section-title span{color:var(--blue,#3781fc)}\n header.tb-section-intro{text-align:center;max-width:860px;margin:0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{di",
      "splay:inline-flex;align-items:center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(210,227,255,.1);border-radius:999px;background:rgba(174,201,24",
      "3,.045);color:#99a8bf;font-size:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .t",
      "b-section-title{margin:0 auto 16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;letter-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro",
      " p{max-width:65ch;margin:0 auto;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n .service .service-number{display:inline-block;color:#fff;font-size:1em;font-weight",
      ":inherit;letter-spacing:0;white-space:nowrap;margin-inline-end:.55em}\n :host([lang=ar]) header.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section",
      "-intro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}",
      "\n @media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-sectio",
      "n-intro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:34ch}.service h2{font-size:20px;line-height:1.4}}\n \nheader{text-align:start}header p{mar",
      "gin-inline:0}.visual{top:120px}.service p{max-width:100%}.layout{grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr)}#end{display:none}#services>.service:last-child{margin-botto",
      "m:0;padding-bottom:0}.tb-section-main{padding-bottom:70px}@media(max-width:650px){.layout{grid-template-columns:minmax(0,1fr)}.visual{top:0}.tb-section-main{padding-bottom:46px}}\n/",
      "* On phones, show the signal/chart illustration after the five help steps. */\n@media(max-width:650px){.layout>.timeline{grid-row:1}.layout>.visual{grid-row:2;margin-top:32px;margin",
      "-bottom:0}}\n\n/* Keep the existing .chart/.signal glass palette; only geometry and motion are replaced. */\n.layout>.visual{height:auto;min-width:0;display:block}\n.tb-signal-demo{pos",
      "ition:relative;width:100%;aspect-ratio:1080/570;direction:ltr;cursor:pointer;isolation:isolate;outline-offset:5px}\n.tb-signal-demo .tb-demo-surface{position:absolute;inset:auto;mar",
      "gin:0;max-width:none;min-width:0;min-height:0;padding:0;z-index:0;pointer-events:none;animation:none;border-radius:12px;overflow:hidden}\n.tb-demo-art{position:absolute;inset:0;z-in",
      "dex:1;pointer-events:none}\n.tb-demo-art svg{display:block;width:100%;height:100%;overflow:visible}\n@media(max-width:650px){.tb-signal-demo{aspect-ratio:390/740}.tb-signal-demo .tb-",
      "demo-surface{border-radius:20px}.layout>.visual{height:auto;margin-top:32px;margin-bottom:0}}\n\n/* Arabic desktop: text timeline on the right, illustration on the left. */\n@media(mi",
      "n-width:651px){\n :host([lang=ar]) .layout{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);direction:ltr}\n :host([lang=ar]) .layout>.timeline{grid-column:2;grid-row:1;padding",
      "-right:36px;padding-left:45px}\n :host([lang=ar]) .layout>.visual{grid-column:1;grid-row:1}\n :host([lang=ar]) .timeline>.track{right:5px;left:auto}\n}\n\n/* Mirror the Arabic phone tim",
      "eline while keeping the illustration after the steps. */\n@media(max-width:650px){\n :host([lang=ar]) .layout>.timeline{padding-right:36px;padding-left:0}\n :host([lang=ar]) .timeline",
      ">.track{right:5px;left:auto}\n}\n\n.service.active h2{animation:none}.service{transition:opacity .45s cubic-bezier(.22,1,.36,1)}.progress{transition:height .4s cubic-bezier(.22,1,.36,",
      "1)}\n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}\n:host(.tb-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen) *:",
      ":after{animation-play-state:paused!important}\n\n/* Compact phone illustration with a clear gap between its two glass panels. */\n@media(max-width:650px){.tb-signal-demo{width:92%;max",
      "-width:300px;aspect-ratio:390/780;margin-inline:auto}}\n\n:host{font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-se",
      "rif)}"
    ].join('')
  },
  {
    html: [
      "<div class=\"tb-section-main\"><header class=\"tb-section-intro\"><div class=\"tb-section-eyebrow\">WHY TRADING BOOST</div><h2 class=\"tb-section-title\">A Different Standard.</h2><p>Built",
      " on expertise, transparency, and a disciplined approach to gold trading.</p></header><div class=\"stage\"><div class=\"rings\"><svg viewBox=\"0 0 500 500\" width=\"100%\" height=\"100%\"><ci",
      "rcle cx=\"250\" cy=\"250\" r=\"225\" fill=\"none\" stroke=\"#29476f\" stroke-width=\".8\" stroke-dasharray=\"3 7\"/><circle cx=\"250\" cy=\"250\" r=\"187\" fill=\"none\" stroke=\"#263f61\" stroke-width=\".",
      "8\"/><circle cx=\"250\" cy=\"250\" r=\"149\" fill=\"none\" stroke=\"#203451\" stroke-width=\".8\"/></svg></div><div class=\"scene\"><div class=\"tb-phone-footprint\"><div class=\"tb-phone-scale\"><di",
      "v class=\"device\" id=\"device\"><div class=\"side\" style=\"top:65px;height:13px\"></div><div class=\"side\" style=\"top:90px;height:25px\"></div><div class=\"side\" style=\"top:124px;height:25p",
      "x\"></div><div style=\"position:absolute;right:-2px;top:108px;width:2px;height:40px;background:#8997aa;border-radius:2px\"></div><div class=\"glass\"><div class=\"island\"></div><div clas",
      "s=\"time\">9:41</div><div class=\"status\" aria-hidden=\"true\"><svg viewBox=\"0 0 42 12\" focusable=\"false\"><g fill=\"currentColor\"><rect x=\"0\" y=\"8\" width=\"2\" height=\"3\" rx=\".5\"/><rect x=",
      "\"3\" y=\"6\" width=\"2\" height=\"5\" rx=\".5\"/><rect x=\"6\" y=\"3\" width=\"2\" height=\"8\" rx=\".5\"/><rect x=\"9\" y=\"1\" width=\"2\" height=\"10\" rx=\".5\"/></g><g fill=\"none\" stroke=\"currentColor\" st",
      "roke-width=\"1.3\" stroke-linecap=\"round\"><path d=\"M15 4c3-3 7-3 10 0M17 6c2-2 4-2 6 0M19 8c.6-.6 1.4-.6 2 0\"/></g><circle cx=\"20\" cy=\"10\" r=\".8\" fill=\"currentColor\"/><rect x=\"29\" y=",
      "\"2\" width=\"11\" height=\"8\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".8\" opacity=\".6\"/><rect x=\"30.5\" y=\"3.5\" width=\"8\" height=\"5\" rx=\".8\" fill=\"currentColor\"/><rect x=",
      "\"41\" y=\"4.5\" width=\"1\" height=\"3\" rx=\".5\" fill=\"currentColor\" opacity=\".6\"/></svg></div><div class=\"profile\"><div class=\"avatar\"><img src=\"assets/trading-boost-icon.svg\" alt=\"Tradi",
      "ng Boost logo\"></div><div><b>Trading Boost</b><small id=\"status\"></small></div></div><div id=\"screen\"></div><div class=\"home\"></div></div></div></div></div><div id=\"floating\" style",
      "=\"display:contents\"></div></div><div class=\"features\"><div class=\"hint\"><span>SWIPE TO EXPLORE</span><svg class=\"tb-swipe-arrow\" viewBox=\"0 0 20 14\" aria-hidden=\"true\" focusable=\"f",
      "alse\"><path d=\"M3 7h14M7 3 3 7l4 4m6-8 4 4-4 4\"/></svg></div><div class=\"cards\" id=\"cards\"></div><div class=\"pagination\" id=\"dots\"></div></div></div></div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;background:#212b3d;color:#edf0f7;font-family:Arial,sans-serif}.tb-section-main{max-width:1100px;margin:auto;padding:65px 24px;overflow:hidde",
      "n}header{text-align:center;position:relative;z-index:2}.tb-section-title{font-size:clamp(32px,5vw,56px);letter-spacing:-2px;margin:0}.tb-section-title span{color:#7eb1ff;display:in",
      "line-block;animation:reveal .8s .18s both}header p{color:#adb7c9;line-height:1.7;font-size:14px;animation:reveal .8s .3s both}.stage{display:grid;grid-template-columns:46% 54%;alig",
      "n-items:center;position:relative;padding:25px 0}.rings{position:absolute;width:590px;height:590px;left:23%;top:50%;transform:translate(-50%,-50%);pointer-events:none;background:rad",
      "ial-gradient(circle,#3878db26,transparent 65%)}.scene{height:470px;position:relative;display:grid;place-items:center;perspective:1100px}.device{position:relative;width:205px;height",
      ":418px;border-radius:34px;padding:2px;background:linear-gradient(125deg,#e4eaf2,#6e829f 17%,#3c4a60 38%,#afc0d8 56%,#576982 78%,#a6b7d1);box-shadow:0 24px 45px #0009,2px 2px 0 #617",
      "38c;z-index:2;transition:transform .75s cubic-bezier(.2,.8,.2,1)}.glass{height:100%;border:1.5px solid #030508;border-radius:32px;overflow:hidden;position:relative;background:linea",
      "r-gradient(150deg,#2b3e5d,#212e42 75%);padding:36px 9px 12px}.side{position:absolute;width:2px;left:-2px;border-radius:2px;background:#8a9eb9}.island{position:absolute;top:8px;left",
      ":50%;transform:translateX(-50%);width:53px;height:14px;border-radius:20px;background:#020305}.island:after{content:'';position:absolute;right:5px;top:4px;width:6px;height:6px;borde",
      "r-radius:50%;background:radial-gradient(circle,#466085,#05060b 75%)}.time{position:absolute;top:11px;left:13px;font-size:9px;font-weight:bold}.status{position:absolute;right:10px;t",
      "op:11px;font-size:9px}.home{position:absolute;bottom:6px;left:31%;width:38%;height:3px;background:#c4d1e3;border-radius:5px}.profile{display:flex;align-items:center;gap:7px;margin-",
      "bottom:12px}.avatar{width:35px;height:35px;border:1px solid #415e86;border-radius:50%;background:#23334c;display:grid;place-items:center;flex-shrink:0}.avatar img{width:90%;height:",
      "90%;object-fit:contain}.profile b{font-size:11px}.profile small{display:block;font-size:8px;color:#92a8c8;margin-top:3px}.features{position:relative;min-width:0}.card{position:rela",
      "tive;isolation:isolate;display:flex;align-items:center;gap:13px;width:100%;text-align:left;border:1px solid #394e6f;background:linear-gradient(120deg,#283851f0,#243045f5);border-ra",
      "dius:12px;padding:19px 15px;margin:12px 0;color:white;overflow:hidden;cursor:pointer;transition:border-color .35s,box-shadow .35s}.card:before{content:'';position:absolute;inset:0;",
      "z-index:-1;background:radial-gradient(circle at var(--mx,20%) var(--my,50%),#478aff35,transparent 65%);opacity:0;transition:opacity .4s}.card:hover:before,.card.active:before{opaci",
      "ty:1}.card:hover,.card.active{border-color:#6aa3ff}.card.active{box-shadow:0 0 20px #4385f220}.ic{width:43px;height:43px;flex-shrink:0;display:grid;place-items:center;border-radius",
      ":10px;border:1px solid #415f8a;background:#2b4060;transition:all .4s}.ic svg{width:23px;height:23px;stroke:#86b7ff;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:r",
      "ound}.active .ic{background:linear-gradient(145deg,#498aee,#2d5aa2);border-color:#7eb6ff;box-shadow:0 0 18px #478aff50}.active .ic svg{stroke:white}.card h3{font-size:15px;margin:0",
      " 0 5px}.card p{font-size:12px;color:#adb7c9;line-height:1.5;margin:0}.arrow{margin-left:auto;color:#6584ad;transition:transform .4s}.active .arrow{color:#a8ccff;transform:rotate(-3",
      "5deg)}.screen{animation:screen .65s both}.reveal,.active h3{animation:reveal .6s both}.floating{position:absolute;z-index:3;bottom:35px;right:3%;width:145px;background:linear-gradi",
      "ent(135deg,#344d70f5,#273852f5);border:1px solid #5073a2;border-radius:11px;padding:12px;box-shadow:0 12px 30px #0008;animation:float .7s both}.candle{transform-box:fill-box;transf",
      "orm-origin:center bottom;animation:grow .6s both}.panel{background:linear-gradient(135deg,#2f4563,#283954);border:1px solid #415c80;border-radius:9px;padding:9px;margin-bottom:7px}",
      ".scan{animation:scan 3s ease-in-out infinite}.shield{stroke-dasharray:220;animation:draw 1.3s both}.riskbar{transform-origin:left;animation:bar 1s both}.bubble{animation:float .6s ",
      "both}.typing span{display:inline-block;width:4px;height:4px;border-radius:50%;background:#8abbff;margin:2px;animation:typing 1.2s infinite}.pagination{display:flex;align-items:cent",
      "er;justify-content:center;gap:8px;padding:12px 0 0}.dot{border:0;background:none;padding:14px 5px;cursor:pointer}.dot span{display:block;width:6px;height:6px;border-radius:20px;bac",
      "kground:#455a7a;transition:width .55s cubic-bezier(.34,1.56,.64,1),background .35s,box-shadow .4s;position:relative;overflow:hidden}.dot.active span{width:32px;background:linear-gr",
      "adient(90deg,#4787e5,#91c3ff);box-shadow:0 0 10px #5799ff88}.dot.active span:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#fff9,transpare",
      "nt);animation:shine 1.1s both}.hint{display:none}.screen h2{font-size:16px;margin:0 0 10px}.note{font-size:8px;color:#91a8c7;margin-top:8px}@keyframes reveal{from{opacity:0;transfo",
      "rm:translateY(9px);filter:blur(4px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}@keyframes screen{from{opacity:0;transform:scale(.94);filter:blur(5px)}to{opacity:1;transfo",
      "rm:scale(1);filter:blur(0)}}@keyframes float{from{opacity:0;transform:translate(-15px,15px) scale(.92)}to{opacity:1;transform:translate(0,0) scale(1)}}@keyframes grow{from{opacity:",
      "0;transform:scaleY(.05)}to{opacity:1;transform:scaleY(1)}}@keyframes scan{0%,100%{transform:translateY(0);opacity:.3}50%{transform:translateY(42px);opacity:1}}@keyframes draw{from{",
      "stroke-dashoffset:220}to{stroke-dashoffset:0}}@keyframes bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes typing{50%{transform:translateY(-3px);opacity:.4}}@keyframe",
      "s shine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}@media(max-width:650px){.tb-section-main{padding:30px 15px}.stage{display:flex;flex-direction:column;padding",
      ":0}.scene{height:365px;width:100%;max-width:340px}.device{width:166px;height:339px;border-radius:29px}.glass{border-radius:27px;padding:32px 8px 10px}.rings{width:410px;height:410p",
      "x;left:50%;top:175px}.floating{right:2%;bottom:22px;width:130px}.features{width:100%}.cards{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;scrollbar-width:none;",
      "padding:5px 0 8px}.cards::-webkit-scrollbar{display:none}.card{flex:0 0 88%;scroll-snap-align:start;margin:0;min-height:84px;padding:12px 10px}.cards:after{content:'';flex:0 0 12%}",
      ".card h3{font-size:13px}.card p{font-size:10px}.ic{width:38px;height:38px}.hint{display:block;text-align:center;font-size:9px;color:#8199ba;letter-spacing:1px;margin:8px 0}header p",
      "{font-size:12px}.screen h2{font-size:14px}.profile{margin-bottom:8px}.avatar{width:29px;height:29px}.panel{padding:7px}}@media(prefers-reduced-motion:reduce){*{animation:none!impor",
      "tant;transition:none!important;scroll-behavior:auto!important}}\n\n.avatar img{width:60%;height:60%}.avatar{animation:avatarPulse 2.8s ease-in-out infinite}.device{animation:levitate",
      " 3.5s ease-in-out infinite}.glass:after{content:\"\";position:absolute;left:50%;top:50%;width:600px;height:58px;pointer-events:none;z-index:8;background:linear-gradient(180deg,transp",
      "arent,#c9e6ff09 18%,#e5f3ff35 50%,#afd4ff0c 82%,transparent);animation:glassSweep 3s linear infinite}.active .ic svg{animation:iconPulse 1.6s ease-in-out infinite}.active h3{backgr",
      "ound:linear-gradient(100deg,#fff 25%,#8bbfff 50%,#fff 75%);background-size:250% 100%;background-clip:text;color:transparent;animation:textSweep 3s linear infinite}.wa{background:#2",
      "33343;padding:6px;border-radius:8px;background-image:radial-gradient(circle at 12px 12px,transparent 6px,#ffffff09 7px,transparent 8px)}.wa .bubble{padding:6px;font-size:9px;line-h",
      "eight:1.4;margin:6px 0;border-radius:6px}.wa small{display:block;text-align:right;font-size:7px;color:#aab9bd}.wa .out{background:#005c4b;margin-left:12px}.wa .in{background:#34465",
      "8;margin-right:12px}@keyframes glassSweep{0%{transform:translate(-50%,-50%) translate(180px,-230px) rotate(38deg);opacity:0}8%{opacity:1}82%{opacity:1}90%,100%{transform:translate(",
      "-50%,-50%) translate(-180px,230px) rotate(38deg);opacity:0}}@keyframes levitate{50%{translate:0 -9px}}@keyframes avatarPulse{50%{box-shadow:0 0 12px #81b3ff66}}@keyframes iconPulse",
      "{50%{transform:rotate(-7deg) scale(1.12)}}@keyframes textSweep{to{background-position:-250% 0}}@media(prefers-reduced-motion:reduce){.glass:after{animation:none;display:none}}\n.gla",
      "ss.reset-sweep:after{animation:none}\n/* Subtle card text reveal, synchronized with active card */\n@keyframes cardTextReveal{from{opacity:0;transform:translateY(5px)}to{opacity:1;tr",
      "ansform:translateY(0)}}\n.card.active h3{animation:cardTextReveal .48s ease-out both}\n.card.active p{animation:cardTextReveal .48s .12s ease-out both}\n@media(prefers-reduced-motion:",
      "reduce){.card.active h3,.card.active p{animation:none!important;opacity:1;transform:none}}\n\n:host{display:block;position:relative;min-width:0;max-width:100%;margin:0;padding:0;back",
      "ground:transparent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-height:1.5;isolation:isolate}button{font-family:inherit}a{color:#a7c9ff}.tb-section-main{width:",
      "100%;max-width:1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-height:1.2;text-wrap:balance}head",
      "er p{font-size:15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin:18px auto 0}header{margin-bottom:36px}img{max-width:100%}button:focus-visible,a:focus-visible",
      ",[tabindex]:focus-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.signal,.floating,.panel{border-color:rgba(163,212,255,.2);background:linear-gradient(145deg,rgb",
      "a(35,57,89,.94),rgba(31,48,73,.97))}.count{position:absolute;bottom:16px;right:32px}.note{line-height:1.7}.modes{display:none}@media(max-width:650px){.tb-section-main{padding:46px ",
      "20px}.tb-section-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%}}\n.tb-section-title span{col",
      "or:var(--blue,#3781fc)}\n.card.active h3{color:#edf0f7;background:none}.cards{max-width:100%}.scene{direction:ltr}.device{flex-shrink:0}.arrow{display:grid;place-items:center;flex:0",
      " 0 16px;width:16px;height:16px}.arrow svg{display:block;width:16px;height:16px}.active .arrow{transform:translate(1px,-1px)}@media(max-width:650px){.tb-section-main{padding-top:46p",
      "x;padding-bottom:46px}}\n header.tb-section-intro{text-align:center;max-width:860px;margin:0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{display:inline-flex;align-items:",
      "center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(210,227,255,.1);border-radius:999px;background:rgba(174,201,243,.045);color:#99a8bf;font-siz",
      "e:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb-section-title{margin:0 auto ",
      "16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;letter-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro p{max-width:65ch;margin:0 aut",
      "o;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n :host([lang=ar]) header.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-in",
      "tro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n @",
      "media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section-i",
      "ntro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:34ch}}\n \n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform",
      ":translateY(0)}}\n:host(.tb-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen) *::after{animation-play-state:paused!important}\n\n@keyframes screen{from{opacity:0;transf",
      "orm:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n/* Compact the phone mockup and its floating information layer on phones only. */\n@media(max-width:650px){\n .stage>.scene",
      "{height:330px;max-width:300px;margin-inline:auto}\n .scene>.device{scale:.88;transform-origin:center}\n .scene .floating{width:115px;padding:10px;right:2%;bottom:22px}\n .stage>.rings",
      "{width:360px;height:360px;top:155px}\n}\n\n /* Give the compact phone a real layout footprint, independent of its JS rotation. */\n .tb-phone-footprint,.tb-phone-scale{display:contents",
      "}\n @media(max-width:650px){\n  .stage>.scene{height:300px;max-width:280px;margin-inline:auto}\n  .scene .tb-phone-footprint{display:block;position:relative;width:132.8px;height:271.2",
      "px;perspective:1100px}\n  .scene .tb-phone-scale{display:block;width:166px;height:339px;transform:scale(.8);transform-origin:top left}\n  .scene .tb-phone-scale>.device{width:166px;h",
      "eight:339px;scale:1}\n  .scene .floating{width:108px;padding:9px;right:1%;bottom:12px}\n  .stage>.rings{width:320px;height:320px;top:140px}\n }\n \n:host{font-family:var(--tb-font-en,Ou",
      "tfit,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}\n/* Give the phone illustration and feature list their own breathing room. */\n@media(min-width:901p",
      "x){\n .stage{grid-template-columns:minmax(0,46fr) minmax(0,54fr);column-gap:36px}\n .stage>.features{min-width:0}\n}\n\n/* Preserve the phone mockup's original dark screen and metal fra",
      "me. */\n.scene .glass{background:linear-gradient(150deg,#152239,#090e18 75%)}\n.scene .device{background:linear-gradient(125deg,#e4eaf2,#66758a 17%,#29313d 38%,#b6c0cf 56%,#4a5667 78",
      "%,#aab6c7);box-shadow:0 24px 45px #0009,2px 2px 0 #566273}\n\n/* More realistic handset hardware; keep screen colors and simulation intact. */\n.scene .device{\n background:linear-grad",
      "ient(115deg,#e1e7ef 0%,#6c7789 8%,#202936 24%,#a6b2c1 48%,#303b4c 73%,#a9b7c9 92%,#dce5f0 100%);\n box-shadow:0 25px 40px rgba(0,0,0,.42),1px 1px 0 #9aa7b8,-1px -1px 0 #303b4b;\n}\n.s",
      "cene .device::before{content:'';position:absolute;inset:1px;border:1px solid rgba(238,245,255,.35);border-radius:inherit;pointer-events:none;z-index:9;box-shadow:inset 1px 0 0 rgba",
      "(255,255,255,.2),inset -1px 0 0 rgba(0,0,0,.5)}\n.scene .glass{border:2px solid #020408;box-shadow:inset 0 0 0 1px rgba(255,255,255,.055)}\n.scene .island{background:#020305;box-shad",
      "ow:inset 0 1px 2px rgba(255,255,255,.06);z-index:10}\n.scene .island::before{content:'';position:absolute;width:14px;height:2px;left:9px;top:6px;border-radius:2px;background:#10151e",
      "}\n.scene .island::after{background:radial-gradient(circle at 35% 30%,#527399 0%,#1c304e 25%,#060c17 50%,#020408 75%);box-shadow:0 0 0 1px #0c1523}\n.scene .side{background:linear-gr",
      "adient(90deg,#263241,#acb6c5 50%,#536173);box-shadow:0 1px 1px rgba(0,0,0,.65)}\n.scene .time{font-variant-numeric:tabular-nums;letter-spacing:-.02em}\n.scene .status{top:12px;right:",
      "10px;color:#edf3ff;line-height:1}\n.scene .status svg{display:block;width:35px;height:10px;margin:0;overflow:visible}\n.scene .home{height:3px;background:rgba(239,244,252,.85);box-sh",
      "adow:0 0 1px rgba(0,0,0,.2)}\n/* The small Trading Boost logo stays completely still. */\n.scene .profile>.avatar,.scene .profile>.avatar img{animation:none!important;transition:none",
      "!important;transform:none!important;filter:none!important}\n.scene .profile>.avatar{background:#0b1729;border-color:rgba(118,157,211,.24);box-shadow:none}\n\n/* Realistic handset: met",
      "al frame, black bezel, glass reflection, contact shadow */\n.scene .device{padding:3px;border-radius:38px;background:linear-gradient(90deg,#dfe4ea 0,#7d848e 1.2%,#2b2f36 3%,#585f69 ",
      "6%,#434952 94%,#2b2f36 97%,#8b929c 98.8%,#e6eaf0 100%);box-shadow:0 0 0 .5px #0b0d10,inset 0 1px 1px #ffffffb0,inset 0 -1px 1px #ffffff55,-18px 30px 45px #0008,0 8px 16px #0007}\n.s",
      "cene .device::before{inset:2px;border:1px solid #05060799;box-shadow:none}\n.scene .glass{border:5px solid #010102;border-radius:35px;padding:34px 7px 12px;box-shadow:inset 0 0 0 1p",
      "x #ffffff14,inset 0 0 14px #0006}\n.scene .glass::before{content:'';position:absolute;inset:0;z-index:7;pointer-events:none;background:linear-gradient(115deg,#ffffff17 0,#ffffff08 3",
      "0%,transparent 30.3%)}\n.scene .glass::after{opacity:.35;animation-duration:7s}\n.scene .island{top:7px;width:58px;height:17px;background:#000;box-shadow:0 0 0 .5px #ffffff12}\n.scene",
      " .island::before{display:none}\n.scene .island::after{right:6px;top:5px;width:7px;height:7px}\n.scene .time{top:10px;left:16px}.scene .status{top:11px;right:13px}\n.scene .side{width:",
      "3px;left:-2.5px;background:linear-gradient(90deg,#2a2e35,#c3c9d2 45%,#4a505a);border-radius:2px 0 0 2px}\n.scene .device::after{content:'';position:absolute;right:-2.5px;top:27%;wid",
      "th:3px;height:15%;border-radius:0 2px 2px 0;background:linear-gradient(90deg,#4a505a,#c3c9d2 55%,#2a2e35)}\n@media(max-width:650px){.scene .device{border-radius:32px}.scene .glass{b",
      "order-width:4px;border-radius:29px;padding:30px 6px 10px}.scene .island{top:5px;width:48px;height:14px}.scene .island::after{top:4px;width:6px;height:6px}.scene .time{top:8px;left:",
      "12px}.scene .status{top:9px;right:8px}}\n\n/* Native vector swipe arrow avoids the mobile emoji glyph. */\n.features>.hint .tb-swipe-arrow{display:inline-block;width:18px;height:14px;",
      "flex:0 0 18px;margin:0;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}\n@media(max-width:650px){.features>.hint{disp",
      "lay:flex;align-items:center;justify-content:center;gap:6px}}\n"
    ].join('')
  },
  {
    html: [
      "<div class=\"tb-section-main\" id=\"view\"><header class=\"tb-section-intro\"><div class=\"tb-section-eyebrow\">OUR PERFORMANCE</div><h2 class=\"tb-section-title\">Results That Speak.</h2><p",
      ">Explore our monthly gold trading results, key statistics, and original reports.</p></header><div class=\"dashboard\" id=\"dashboard\"><section class=\"panel\"><div class=\"head\"><h3>Perf",
      "ormance Overview</h3><span class=\"badge\" id=\"monthBadge\"></span></div><div id=\"overview\"></div><button id=\"openReport\" type=\"button\"><span>View Original Report</span><svg class=\"tb",
      "-performance-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><pat",
      "h d=\"M5 19 19 5M7 5h12v12\"/></svg></button></section><section class=\"panel\"><div class=\"head\"><h3>Monthly Results</h3><span class=\"muted\">Pips</span></div><div id=\"months\" style=\"m",
      "argin-top:10px\"></div><div class=\"progress\"><i id=\"progress\"></i></div><div class=\"month-pagination\" id=\"monthPagination\" aria-label=\"Choose month\"></div></section></div><p class=\"",
      "performance-disclaimer\">Past performance does not guarantee future results.</p></div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;background:#212b3d;color:#edf0f7;font:15px Arial,sans-serif}.tb-section-main{max-width:1120px;margin:auto;padding:60px 22px}.tb-section-titl",
      "e,h2{text-align:center;letter-spacing:-1px}.tb-section-title{font-size:clamp(30px,5vw,48px);margin:0}.tb-section-title span,h2 span{color:#7eb1ff}p{color:#adb7c9;line-height:1.6}he",
      "ader p{text-align:center}.dashboard{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:32px 0}.panel{background:linear-gradient(145deg,#2a3c57,#233046);border:1px solid #39",
      "4f70;border-radius:16px;padding:22px;min-width:0}h3{font-size:15px;margin:0 0 18px}.total{font-size:36px;font-weight:bold;letter-spacing:-1px;margin:6px 0}.muted{color:#adb7c9;font",
      "-size:12px}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:13px 5px;border-bottom:1px solid #384d6b}td:last-child,th:last-child{text-align:right;white-space",
      ":nowrap}td:last-child{color:#91c4ff}th{font-size:12px;color:#adb7c9}.track{height:7px;border-radius:8px;background:#384e6e;min-width:35px}.track i{display:block;height:100%;border-",
      "radius:8px;background:linear-gradient(90deg,#3868b5,#7cb7ff);transform-origin:left;animation:grow 1.2s both}svg{width:100%;height:auto;margin-top:16px}svg text{font-size:10px;fill:",
      "#a9c1df}.line{stroke-dasharray:650;stroke-dashoffset:650;animation:draw 2s forwards}.area{animation:fade 1.5s both}@keyframes grow{from{transform:scaleX(0)}}@keyframes draw{to{stro",
      "ke-dashoffset:0}}@keyframes fade{from{opacity:0}}.gallery{height:560px;--paineis-folga:8px;--paineis-raio:12px;--paineis-largura:0px;--paineis-tempo:.65s}.report{background:#27354b",
      ";border:1px solid #415e86}.report:before{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,#21324bdd,#23355088),var(--photo) center/cover;transition:opacity .4s}",
      ".report[data-ativo]:before{opacity:0}.report[data-ativo]{border-color:#81b3ff}.gallery .report [data-detalhe]{inset:0;padding:8px;display:flex;flex-direction:column;align-items:cen",
      "ter;justify-content:center;gap:6px}.report img{width:100%;min-height:0;flex:1;object-fit:contain}.report a{color:#b5d7ff;font-size:12px;text-decoration:none;padding:5px}.gallery[da",
      "ta-ef-vertical]{height:740px}.note{font-size:12px;text-align:center}.modes{text-align:center;margin-bottom:25px}.modes button{background:#2d4668;color:white;border:1px solid #415e8",
      "6;border-radius:7px;padding:8px 15px;cursor:pointer}.tb-section-main.phone{max-width:390px;padding:25px 12px}.tb-section-main.phone .dashboard{grid-template-columns:1fr}@media(max-",
      "width:650px){.dashboard{grid-template-columns:1fr}.tb-section-main{padding:30px 15px}.panel{padding:15px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transitio",
      "n:none!important}.line{stroke-dashoffset:0}}\n\n#openReport{background:none;border:0;color:#a5cfff;font:inherit;font-size:12px;cursor:pointer;padding:8px 0 0} .dashboard{margin-botto",
      "m:12px} .month{padding-block:7px} .panel{padding:16px} \n.dashboard{gap:12px;margin:24px 0}.panel{padding:15px}.panel h3{margin:0;font-size:14px}.head,.metric,.stats,.foot{display:f",
      "lex;justify-content:space-between;align-items:center;gap:8px}.metric{margin:12px 0 8px}.total{font-size:30px;margin:2px 0}.stats>div{flex:1;padding:7px 10px;border-radius:8px;backg",
      "round:#10251f;border:1px solid #24503f;color:#50d6a1}.stats>div+div{background:#281922;border-color:#58313e;color:#ef7c8a}.stats b{display:block;font-size:21px}.stats small{font-si",
      "ze:11px}.ratio{display:flex;height:4px;border-radius:5px;overflow:hidden;margin:8px 0}.month{display:flex;align-items:center;gap:10px;width:100%;padding:8px 6px;background:transpar",
      "ent;color:#e3edff;border:1px solid transparent;border-bottom-color:#384d6b;border-radius:5px;cursor:pointer;text-align:left}.month.active{background:#2f4a70;border-color:#466fa4;bo",
      "x-shadow:inset 2px 0 #81b3ff}.month .track{flex:1}.month .month-spark{display:block;width:50px;height:22px;flex:0 0 50px;margin:0;overflow:visible;opacity:.9}.month.active .month-s",
      "park polyline{stroke:#c2e0ff;filter:drop-shadow(0 0 3px rgba(105,170,255,.45))}.month strong{min-width:64px}.month strong{min-width:54px;text-align:right;color:#a5cfff}.month span{",
      "width:65px}.chart{height:90px;margin:3px 0 0}.progress{height:3px;background:#384e6e;margin:12px 0 8px}.progress i{display:block;height:100%;background:#81b3ff}.foot button{backgro",
      "und:none;border:0;color:#a5cfff;cursor:pointer}.month-pagination{display:flex;align-items:center;justify-content:center;gap:9px;padding:11px 0 2px}.month-pagination button{width:6p",
      "x;height:6px;min-width:6px;padding:0;border:0;border-radius:99px;background:#5e7a9d;cursor:pointer;transition:width .45s cubic-bezier(.22,.8,.25,1),background .4s,box-shadow .4s}.m",
      "onth-pagination button.active{width:27px;background:#81b3ff;box-shadow:0 0 7px #7ab6ff,0 0 15px #5197fc70}.month-pagination button:focus-visible{outline:2px solid #9ccaff;outline-o",
      "ffset:4px}.badge{color:#a5cfff;border:1px solid #466a96;border-radius:5px;padding:4px 7px;font-size:11px}.warn{font-size:10px;color:#dcb17b}.line{stroke-dasharray:1;stroke-dashoffs",
      "et:1}.reveal{animation:fade .5s both}.month:focus-visible,.foot button:focus-visible{outline:2px solid #7eb1ff}\n/* Added effects for the user's exact index (1).html base */\n.panel{",
      "position:relative;isolation:isolate;overflow:hidden;border-color:transparent!important}\n.panel:before{content:\"\";position:absolute;inset:0;z-index:-1;border-radius:inherit;padding:",
      "1.35px;background:conic-gradient(from var(--tb-border-angle,0deg),#395375 0deg,#395375 145deg,#548acb 205deg,#c2e0ff 245deg,#60a0ec 285deg,#395375 360deg);-webkit-mask:linear-gradi",
      "ent(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;animation:tbBorderRotate 7s linear infinite}\n.panel:after{",
      "content:\"\";position:absolute;inset:0;z-index:0;border-radius:inherit;pointer-events:none;background:radial-gradient(230px circle at var(--tb-mx,50%) var(--tb-my,50%),rgba(101,163,2",
      "39,.20),transparent 78%);opacity:var(--tb-spot,0);transition:opacity .25s}\n.panel>*{position:relative;z-index:1}\n.month .track{overflow:hidden;position:relative}\n.month .track i{po",
      "sition:relative;overflow:hidden}\n.month.active .track i:after{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,transparent 0%,rgba(230,245,255,.8) 48%,transpa",
      "rent 100%);transform:translateX(-120%);animation:tbMonthShimmer 1.8s ease-in-out infinite}\n.progress{overflow:hidden;position:relative}\n.progress i{position:relative;transition:wid",
      "th .12s linear}\n.progress i:after{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,transparent,rgba(230,245,255,.65),transparent);transform:translateX(-120%);",
      "animation:tbProgressShimmer 2.2s ease-in-out infinite}\n@keyframes tbBorderRotate{to{--tb-border-angle:360deg}}\n@property --tb-border-angle{syntax:\"<angle>\";initial-value:0deg;inher",
      "its:false}\n@keyframes tbMonthShimmer{to{transform:translateX(130%)}}\n@keyframes tbProgressShimmer{to{transform:translateX(130%)}}\n@media(prefers-reduced-motion:reduce){.panel:befor",
      "e,.month.active .track i:after,.progress i:after{animation:none!important}}\n\n:host{display:block;position:relative;min-width:0;max-width:100%;margin:0;padding:0;background:transpar",
      "ent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-height:1.5;isolation:isolate}button{font-family:inherit}a{color:#a7c9ff}.tb-section-main{width:100%;max-width:",
      "1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-height:1.2;text-wrap:balance}header p{font-size:",
      "15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin:18px auto 0}header{margin-bottom:36px}img{max-width:100%}button:focus-visible,a:focus-visible,[tabindex]:foc",
      "us-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.signal,.floating,.panel{border-color:rgba(163,212,255,.2);background:linear-gradient(145deg,rgba(35,57,89,.94)",
      ",rgba(31,48,73,.97))}.count{position:absolute;bottom:16px;right:32px}.note{line-height:1.7}.modes{display:none}@media(max-width:650px){.tb-section-main{padding:46px 20px}.tb-sectio",
      "n-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%}}\n.tb-section-title span{color:var(--blue,#",
      "3781fc)}\n.stats b{display:flex;align-items:center;gap:6px}.tb-performance-icon{display:block;width:18px;height:18px;flex:0 0 18px;margin:0;fill:none;stroke:currentColor}#openReport",
      "{display:inline-flex;align-items:center;gap:6px}#openReport .tb-performance-icon{width:14px;height:14px;flex-basis:14px}\n.performance-disclaimer{font-size:12px;line-height:1.7;colo",
      "r:#94a3b8;text-align:center;max-width:65ch;margin:16px auto 0}.performance-data-note{font-size:12px;line-height:1.7}\n header.tb-section-intro{text-align:center;max-width:860px;marg",
      "in:0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{display:inline-flex;align-items:center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba",
      "(210,227,255,.1);border-radius:999px;background:rgba(174,201,243,.045);color:#99a8bf;font-size:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blu",
      "r(16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb-section-title{margin:0 auto 16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;let",
      "ter-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro p{max-width:65ch;margin:0 auto;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n :host([lang=ar]) he",
      "ader.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-intro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{lett",
      "er-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n @media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-int",
      "ro .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section-intro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-widt",
      "h:34ch}}\n \n.progress i{transform-origin:left center;transform:scaleX(0)}\n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}\n:host(.t",
      "b-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen) *::after{animation-play-state:paused!important}\n\n:host{font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)",
      "}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}\n/* Smaller, readable performance cards on phones only. */\n@media(max-width:650px){\n #dashboard{width:100%;max-widt",
      "h:340px;margin:24px auto 14px;gap:14px;font-size:12px}\n #dashboard>.panel{padding:13px;border-radius:16px}\n #dashboard .head{gap:6px}\n #dashboard .head h3{font-size:13px;line-heigh",
      "t:1.4}\n #dashboard .badge{font-size:10px;padding:3px 6px}\n #dashboard .muted{font-size:11px;line-height:1.45}\n #dashboard .metric{margin:10px 0 7px}\n #dashboard .total{font-size:26",
      "px;line-height:1.2;margin:3px 0}\n #dashboard .stats{gap:8px}\n #dashboard .stats>div{padding:8px;border-radius:8px;min-width:0}\n #dashboard .stats small{font-size:10px}\n #dashboard ",
      ".stats b{font-size:18px;line-height:1.4;gap:4px}\n #dashboard .tb-performance-icon{width:14px;height:14px;flex-basis:14px}\n #dashboard .ratio{margin:7px 0;height:4px}\n #dashboard .c",
      "hart{display:block;width:100%;height:80px;margin-top:4px}\n #dashboard .warn{font-size:9px;line-height:1.5;margin:7px 0}\n #dashboard #openReport{font-size:11px;padding-top:5px}\n #da",
      "shboard .month{padding:8px 3px;gap:7px;font-size:11px;min-height:37px}\n #dashboard .month span{width:58px;flex-shrink:0}\n #dashboard .month strong{min-width:48px;font-size:11px}\n #",
      "dashboard .month .month-spark{width:38px;flex-basis:38px;height:18px}\n #dashboard .track{height:6px;min-width:20px}\n #dashboard .progress{margin:10px 0 6px}\n #dashboard .month-pagi",
      "nation{padding:8px 0 2px}\n}\n\n/* Report action matches the site's secondary glass buttons. */\n#dashboard #openReport{\n display:inline-flex;align-items:center;justify-content:center;",
      "gap:7px;\n width:fit-content;max-width:100%;min-height:36px;margin-top:10px;padding:8px 14px;\n border:1px solid var(--tb-glass-border,rgba(210,227,255,.14));border-radius:999px;\n ba",
      "ckground:var(--tb-secondary-glass,linear-gradient(135deg,rgba(255,255,255,.065),rgba(255,255,255,.02)),rgba(43,64,93,.65));\n color:#dce9ff;font:inherit;font-size:12px;font-weight:5",
      "00;line-height:1.4;text-decoration:none;\n -webkit-backdrop-filter:blur(16px) saturate(115%);backdrop-filter:blur(16px) saturate(115%);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.0",
      "75),0 5px 16px rgba(0,0,0,.08);cursor:pointer;\n}\n#dashboard #openReport:hover{background:var(--tb-secondary-glass-hover,rgba(47,73,108,.68));border-color:rgba(210,227,255,.27);colo",
      "r:#fff}\n#dashboard #openReport .tb-performance-icon{width:14px;height:14px;flex-basis:14px;margin:0}\n#dashboard .warn{color:#a7c9ff}\n@media(max-width:650px){#dashboard #openReport{",
      "min-height:34px;padding:7px 12px;font-size:11px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}}\n\n/* Performance cards: understated static borders, no illuminated ou",
      "tline. */\n#dashboard>.panel{border:1px solid rgba(168,195,229,.2)!important;box-shadow:none}\n#dashboard>.panel::before{content:none;display:none;animation:none;background:none}\n\n/*",
      " Simple viewport entrance: subtle fade and upward movement. */\n.tb-section-arrive{opacity:0;transform:translate3d(0,12px,0);transition:opacity .6s ease-out,transform .7s cubic-bezi",
      "er(.22,1,.36,1);transition-delay:var(--tb-section-arrive-delay,0ms)}\n.tb-section-arrive.is-entered{opacity:1;transform:translate3d(0,0,0)}\n@media(prefers-reduced-motion:reduce){.tb",
      "-section-arrive{opacity:1;transform:none;transition:none}}\n"
    ].join('')
  },
  {
    html: [
      "<div class=\"tb-section-main\" id=\"app\">\n<header class=\"tb-section-intro\"><div class=\"tb-section-eyebrow\">CLIENT EXPERIENCES</div><h2 class=\"tb-section-title\">Their Results. Their Fe",
      "edback.</h2><p>Explore real trading outcomes and firsthand experiences shared by our clients.</p></header>\n<section class=\"desktop\" id=\"desktop\"><div class=\"row\" id=\"d1\"></div><div",
      " class=\"row extra\" id=\"d2\"></div><div class=\"bottom\"><button class=\"more\" id=\"dm\">SHOW MORE ↓</button></div></section>\n<section class=\"phone\" id=\"phone\"><div class=\"row\" id=\"p1\"></",
      "div><div class=\"row\" id=\"p2\"></div><div class=\"row extra\" id=\"p3\"></div><div class=\"row extra\" id=\"p4\"></div><div class=\"bottom\"><button class=\"more\" id=\"pm\">SHOW MORE ↓</button></",
      "div></section>\n</div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;padding:24px 12px;background:#212e42;color:#edf0f7;font-family:Arial,sans-serif}#app{max-width:1150px;margin:auto}.heading{text-align:center",
      ";margin:12px 0 25px}.eyebrow{font-size:9px;letter-spacing:2px;color:#7eb1ff}.tb-section-title{font-size:clamp(25px,4vw,36px);margin:9px 0}.tb-section-title span{color:#7eb1ff}.sub{",
      "font-size:10px;color:#91a9c5}.row{display:flex;gap:10px;height:275px;margin-bottom:12px}.card{position:relative;isolation:isolate;overflow:hidden;display:flex;flex:1 1 0;min-width:",
      "0;flex-direction:column;justify-content:space-between;padding:14px 11px;border-radius:14px;border:1px solid #7aade678;background:linear-gradient(145deg,#305279,#24354f 75%);box-sha",
      "dow:inset 0 1px 2px #ffffff14;transition:flex .7s cubic-bezier(.22,.75,.22,1),filter .5s,opacity .5s,border-color .4s,box-shadow .4s;cursor:pointer}.card:before{content:\"\";position",
      ":absolute;inset:0;z-index:-1;background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),#98c9ff32,transparent 75%);pointer-events:none}.card.active{flex:3.3;border-colo",
      "r:#a0cdff;box-shadow:0 0 19px #4f97ea3b}.card.inactive{filter:blur(2px);opacity:.57}.person{display:flex;align-items:center;gap:8px;min-width:0}.avatar{width:34px;height:34px;flex-",
      "shrink:0;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#5d96ce,#2b4566);border:1px solid #aed4ff75;font-size:10px}.name{font-size:10px;font-we",
      "ight:bold}.role{font-size:8px;color:#a2bad5;margin-top:4px}.stars{font-size:10px;color:#a3d0ff;margin-top:12px;letter-spacing:1px}.chat{display:flex;flex-direction:column;gap:9px;m",
      "argin-top:14px;min-width:140px;opacity:0;transform:translateY(8px);transition:opacity .35s,transform .4s}.card.active .chat{opacity:1;transform:none;transition-delay:.15s}.bubble{p",
      "adding:9px;border-radius:9px;background:#395270;color:#e5effa;font-size:9px;line-height:1.5;overflow-wrap:anywhere}.bubble.sent{background:#17483e;align-self:flex-end}.vertical{pos",
      "ition:absolute;bottom:16px;left:50%;transform:translateX(-50%);writing-mode:vertical-rl;rotate:180deg;white-space:nowrap;font-size:9px;font-weight:bold;letter-spacing:1px;color:#dc",
      "ecff;pointer-events:none}.card.active .vertical{opacity:0}.foot{font-size:8px;color:#89a5c6;min-width:140px;opacity:0;margin-top:auto}.card.active .foot{opacity:1}.extra{display:no",
      "ne}.expanded .extra{display:flex;animation:reveal .5s ease both}.bottom{display:flex;align-items:center;justify-content:space-between;margin-top:8px;min-height:30px}.count{font-siz",
      "e:9px;color:#819bb8}.more{padding:7px 12px;border-radius:7px;background:linear-gradient(110deg,#2b4567,#2f5175);border:1px solid #507aa5;color:#dceeff;font-size:8px;font-weight:bol",
      "d;letter-spacing:.5px;box-shadow:0 0 5px #4587d012;transition:background .3s,border-color .3s,box-shadow .3s}.more:hover{border-color:#77a1ce;box-shadow:0 0 8px #5196ed33;backgroun",
      "d:#305882}.phone{display:none;max-width:440px;margin:auto}.phone .row{height:220px;gap:8px}.phone .card{padding:11px 9px;border-radius:13px}.phone .card.active{flex:2.2;border-colo",
      "r:#a0cdff;box-shadow:0 0 17px #4f97ea2b}.phone .card.inactive{filter:blur(1.5px);opacity:.57}.phone .person{gap:6px}.phone .avatar{width:28px;height:28px;font-size:9px}.phone .name",
      "{font-size:9px;line-height:1.3}.phone .role{font-size:7px}.phone .stars{font-size:9px;margin-top:9px}.phone .chat{min-width:112px;margin-top:9px;gap:7px}.phone .bubble{font-size:8p",
      "x;padding:8px}.phone .foot{font-size:7px;min-width:0;padding-top:7px;white-space:nowrap;opacity:1}.phone .extra{display:none}.phone.expanded .extra{display:flex;animation:reveal .5",
      "s ease both}.hint{text-align:center;font-size:8px;color:#819bb8;margin-top:10px}@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}@m",
      "edia(max-width:650px){:host{padding:12px 6px}.desktop{display:none}.phone{display:block}.heading{margin-bottom:17px}}@media(min-width:651px){.desktop{display:block}.phone{display:n",
      "one}}@media(max-width:350px){.phone .row{gap:6px;height:210px}.phone .card{padding:9px 7px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!importa",
      "nt}}\n\n:host{display:block;position:relative;min-width:0;max-width:100%;margin:0;padding:0;background:transparent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-h",
      "eight:1.5;isolation:isolate}button{font-family:inherit}a{color:#a7c9ff}.tb-section-main{width:100%;max-width:1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(",
      "30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-height:1.2;text-wrap:balance}header p{font-size:15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin",
      ":18px auto 0}header{margin-bottom:36px}img{max-width:100%}button:focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.s",
      "ignal,.floating,.panel{border-color:rgba(163,212,255,.2);background:linear-gradient(145deg,rgba(35,57,89,.94),rgba(31,48,73,.97))}.count{position:absolute;bottom:16px;right:32px}.n",
      "ote{line-height:1.7}.modes{display:none}@media(max-width:650px){.tb-section-main{padding:46px 20px}.tb-section-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.",
      "rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%}}\n.tb-section-title span{color:var(--blue,#3781fc)}\n#app{max-width:1150px}.heading .sub{font-size:13px}.name{font-",
      "size:13px}.role{font-size:10px}.bubble{font-size:12px}.foot,.vertical,.count{font-size:10px}.chat{min-width:0}.row{height:310px}.bottom .count{position:static}.more{font-size:11px;",
      "min-height:40px;padding:10px 16px}.card.inactive{filter:none;opacity:.6}.card{outline-offset:3px}.phone .bubble{font-size:11px}.phone .row{height:285px}.phone .chat{min-width:0}.ph",
      "one .name{font-size:11px}.phone .role{font-size:9px}.phone .foot{font-size:8px;white-space:normal}.hint{font-size:10px}@media(max-width:350px){.phone .row{height:300px}.phone .bubb",
      "le{font-size:10px}}\n.card{background:linear-gradient(145deg,#243c60,#20334e);border-color:rgba(129,179,255,.22)}.card.active,.phone .card.active{background:linear-gradient(145deg,#",
      "294d79,#213754);border-color:rgba(71,140,253,.65);box-shadow:0 0 18px rgba(71,140,253,.12)}.card::before{background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),rgba",
      "(71,140,253,.15),transparent 75%)}.avatar{background:linear-gradient(145deg,#3d75c1,#2b456b);border-color:rgba(129,179,255,.32)}.stars{color:#7eb1ff}.bubble{background:#2b4569;colo",
      "r:#d7e4f6}.bubble.sent{background:#2f62a2}.more{background:linear-gradient(120deg,#478cfd,#2f65fd);border-color:rgba(131,181,255,.5);color:#fff}.more:hover{background:linear-gradie",
      "nt(120deg,#5899ff,#3c73ff)}\n.card{background:linear-gradient(145deg,#233959,#1f3049);border-color:rgba(163,212,255,.2)}.card.active,.phone .card.active{background:linear-gradient(1",
      "35deg,#274a7f,#1f3049);border-color:rgba(71,140,253,.65)}.avatar{background:linear-gradient(120deg,var(--blue,#478cfd),#2f65fd);border-color:rgba(71,140,253,.5)}.stars{color:var(--",
      "blue,#3781fc)}.bubble{background:#274061;border:1px solid rgba(71,140,253,.12)}.bubble.sent{background:rgba(71,140,253,.22);border-color:rgba(71,140,253,.3)}\n/* Eight-item feedback",
      " entrance: 100ms steps, only when each card scrolls into view. */\n.tb-feedback-entrance .card{--tb-feedback-rest-opacity:1}\n.tb-feedback-entrance .card.inactive{--tb-feedback-rest-",
      "opacity:.6}\n.tb-feedback-entrance .phone .card.inactive{--tb-feedback-rest-opacity:.57}\n.tb-feedback-entrance .card.tb-feedback-pending{opacity:0;visibility:hidden;transform:transl",
      "ateY(12px);pointer-events:none}\n.tb-feedback-entrance .card.tb-feedback-entering{\n animation:tb-feedback-list-in .72s cubic-bezier(.22,1,.36,1) var(--tb-feedback-delay,0ms) both;\n ",
      "pointer-events:none;\n}\n.tb-feedback-entrance .extra{animation:none}\n@keyframes tb-feedback-list-in{\n from{opacity:0;transform:translateY(12px)}\n to{opacity:var(--tb-feedback-rest-o",
      "pacity,1);transform:translateY(0)}\n}\n@media(prefers-reduced-motion:reduce){\n .tb-feedback-entrance .card.tb-feedback-pending,.tb-feedback-entrance .card.tb-feedback-entering{\n  opa",
      "city:var(--tb-feedback-rest-opacity,1);visibility:visible;transform:none;animation:none;pointer-events:auto;\n }\n}\n\n header.tb-section-intro{text-align:center;max-width:860px;margin",
      ":0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{display:inline-flex;align-items:center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(2",
      "10,227,255,.1);border-radius:999px;background:rgba(174,201,243,.045);color:#99a8bf;font-size:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(",
      "16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb-section-title{margin:0 auto 16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;lette",
      "r-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro p{max-width:65ch;margin:0 auto;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n :host([lang=ar]) head",
      "er.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-intro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter",
      "-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n @media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro",
      " .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section-intro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:",
      "34ch}}\n \n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}\n:host(.tb-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscree",
      "n) *::after{animation-play-state:paused!important}\n\n:host{font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)",
      "}\n/* Show more responds immediately without the initial stagger delay. */\n#desktop.expanded .row.extra,#phone.expanded .row.extra{animation:none}\n#desktop .bottom,#phone .bottom{ju",
      "stify-content:flex-end}\n\n/* Simple viewport entrance: subtle fade and upward movement. */\n.tb-section-arrive{opacity:0;transform:translate3d(0,12px,0);transition:opacity .6s ease-o",
      "ut,transform .7s cubic-bezier(.22,1,.36,1);transition-delay:var(--tb-section-arrive-delay,0ms)}\n.tb-section-arrive.is-entered{opacity:1;transform:translate3d(0,0,0)}\n@media(prefers",
      "-reduced-motion:reduce){.tb-section-arrive{opacity:1;transform:none;transition:none}}\n"
    ].join('')
  }
];
const setups=[function(sectionDocument, listen, timeout, clearTimer, animationFrame, cancelFrame, observe, media){
const document=sectionDocument,addEventListener=listen,setTimeout=timeout,clearTimeout=clearTimer,requestAnimationFrame=animationFrame,cancelAnimationFrame=cancelFrame,IntersectionObserver=observe,matchMedia=media;

const items=[['Trading Education','Build a strong foundation in gold trading through practical strategies and structured learning.','<path d="M2 10L12 5l10 5-10 5-10-5ZM6 12v5q6 5 12 0v-5M22 10v7"/>'],['Market Analysis','Understand gold price movements through technical and fundamental analysis.','<path d="M3 3v18h18M6 15l5-5 4 3 6-8M16 5h5v5"/>'],['Daily Trading Signals','Receive clear trading opportunities with entry points, take-profit levels, and stop-loss guidance.','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'],['Risk Management','Learn how to manage exposure, protect your capital, and develop trading discipline.','<path d="M12 3L2 21h20L12 3ZM12 9v5"/><circle cx="12" cy="17" r=".7"/>'],['Ongoing Support','Get 24/7 support and expert guidance to help you navigate the gold market with confidence.','<path d="M3 13v-2a9 9 0 0118 0v2M3 13h4v6H5q-2 0-2-2v-4ZM21 13h-4v6h2q2 0 2-2v-4ZM17 19q0 3-5 3"/>']];
document.getElementById('services').innerHTML=items.map((s,i)=>`<section class="service ${i===0?'active':''}"><svg viewBox="0 0 24 24">${s[2]}</svg><h2><span class="service-number" dir="ltr">0${i+1}</span> ${s[0]}</h2><p>${s[1]}</p></section>`).join('');
// Responsive signal simulation adapted from the owner's supplied HTML.
(() => {
const root=document.querySelector('.tb-signal-demo');
const art=root.querySelector('.tb-demo-art'),chartGlass=root.querySelector('.tb-demo-chart-glass'),cardGlass=root.querySelector('.tb-demo-card-glass'),noteGlass=root.querySelector('.tb-demo-note-glass');
const arabic=window.document.documentElement.lang==='ar';
const copy={'TRADING BOOST SIGNAL':'إشارة تريدينغ بوست','now':'الآن','Entry':'الدخول','Stop Loss':'وقف الخسارة','Target 1':'الهدف الأول','Target 2':'الهدف الثاني','Total Pips:':'مجموع النقاط:','Market Structure':'هيكل السوق','Bearish Scenario':'سيناريو هبوطي','Bullish Scenario':'سيناريو صعودي','Not live':'غير مباشر','DEMO':'تجريبي','BUY':'شراء','SELL':'بيع','ENTRY':'الدخول','STOP':'وقف الخسارة','TP1':'الهدف 1','TP2':'الهدف 2'};
const translate=text=>arabic?(copy[text]||text):text;
const surface=(node,x,y,w,h,opacity,W,H)=>{node.style.left=x/W*100+'%';node.style.top=y/H*100+'%';node.style.width=w/W*100+'%';node.style.height=h/H*100+'%';node.style.opacity=String(opacity)};
function draw(time,m=false,mx=-500,my=-500){
const W=m?390:1080,H=m?780:570, sell=time>=8,t=(time%8)*1.5,dir=sell?-1:1,entry=sell?4176.6:4128.4;
const green='#32ac76',red='#c45e62',blue='#7eb1ff',ink='#edf0f7',soft='#8e9bb0',accent=sell?red:green;
const fmt=n=>n.toFixed(2).replace(/^(\d)(\d{3})/,'$1,$2'),cl=x=>Math.max(0,Math.min(1,x)),e=x=>cl(x)**2*(3-2*cl(x)),pr=x=>fmt(entry+x*dir);
let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" font-family="'+(arabic?'Cairo':'Plus Jakarta Sans')+'" role="img" aria-label="Trading Boost illustrative XAUUSD '+(sell?'sell':'buy')+' simulation">';
function box(x,y,w,h,r,fill,stroke='none',op=1){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" opacity="'+op+'"/>'}
function txt(x,y,str,size=15,color=ink,weight=500,anchor='start',space=0){str=translate(str);if(arabic&&/[\u0600-\u06ff]/.test(str))space=0;s+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+anchor+'" letter-spacing="'+space+'">'+str+'</text>'}
function line(a,b,c,d,col,width=1,o=1,dash=''){s+='<path d="M'+a+' '+b+' L'+c+' '+d+'" stroke="'+col+'" opacity="'+o+'" stroke-width="'+width+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>'}
function dot(x,y,r,col,op=1){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" opacity="'+op+'"/>'}
function group(x,y,o=1){s+='<g transform="translate('+x+' '+y+')" opacity="'+o+'">'}
s+='<defs><linearGradient id="panel" x1="0" y1="0" x2="0.76" y2="1"><stop stop-color="#1d293a"/><stop offset=".63" stop-color="#162131"/><stop offset="1" stop-color="#0f1827"/></linearGradient><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#141f2e"/><stop offset="1" stop-color="#0d1423"/></linearGradient></defs>';
// The website background remains visible through the glass panels.
let path=sell?[-4,-1,4,8,5,12,18,15,22.8,30,27,35,43,39,48.2]:[-5,-2,5,9,2,13,11,18,22.8,20,29,36,32,41,48.2];
const sec=time%8,open=(1-Math.cos(Math.PI*cl((sec-.12)/1.1)))/2,leave=e((sec-7.60)/.4),arrive=e(sec/.3),chart=e((sec-.45)/.65);
const phase=sec*Math.PI/2,cardFloat=m?0:5*Math.sin(phase),chartFloat=m?0:5*Math.sin(phase-1.15);
let pos=1+13*cl((sec-1.4)/5.4),j=Math.min(13,Math.floor(pos)),u=pos-j;
function price(n,v){
let a=path[n],b=path[n+1],d=Math.sign(b-a),w=[a,a-d*1.45,a+.71*(b-a),a+.52*(b-a),b],k=Math.min(3,Math.floor(v*4));
return w[k]+(w[k+1]-w[k])*e(v*4-k)}
let hit1=pos>=8,hit2=pos>=14;
let cw=m?366:600,ch=m?380:478,left=m?17:51,right=cw-(m?16:29),top=m?62:73,bottom=ch-25;
group(m?12:452+23*(1-chart),(m?384+20*(1-chart):28)+chartFloat,chart*(1-leave));
surface(chartGlass,m?12:452+23*(1-chart),(m?384+20*(1-chart):28)+chartFloat,cw,ch,chart*(1-leave),W,H);
box(0,0,cw,ch,22,'none','none');
txt(right,m?30:43,'DEMO',m?14:18,blue,700,'end');
for(let a=1;a<4;a++)line(left+(right-left)*a/4,top,left+(right-left)*a/4,bottom,'#1a283b',2);
for(let a=0;a<6;a++)line(left,top+25+a*(bottom-top-48)/5,right,top+25+a*(bottom-top-48)/5,'#1b293a',1.5);
let y=v=>top+(sell?(v+16):(54-v))*(bottom-top)/70;
let step=(right-left-(m?84:119))/14;
const cy=y(price(j,u)),pw=m?73:96,ph=m?22:28;
for(let [v,label,c] of [[0,'ENTRY',blue],[-10,'STOP',red],[22.8,'TP1',green],[48.2,'TP2',green]]){
let hit=v===22.8?hit1:v===48.2?hit2:false;
line(left,y(v),right,y(v),c,hit?2.3:1.6,.86);
let ty=y(v)-9;if(ty<cy+ph/2+16&&ty>cy-ph/2-5)ty=cy<y(v)-4?cy+ph/2+(m?15:19):cy-ph/2-6;txt(right,ty,label+(hit?' HIT':''),m?11:15,c,hit?700:500,'end',1)}
for(let n=0;n<=j;n++){
let x=left+step*(n+.5),v=n===j?u:1,a=path[n],b=price(n,v),c=dir*(b-a)>=0?green:red,all=[a,b];
for(let q=1;q<=3;q++)if(v>=q/4)all.push(price(n,q/4));
line(x,y(Math.min(...all)),x,y(Math.max(...all)),c,m?2:3);
box(x-step*.275,Math.min(y(a),y(b)),step*.55,Math.max(2,Math.abs(y(a)-y(b))),1.8,c);
if(n===j){line(left,cy,right-pw,cy,"#e1f2ff",1.3,.93,"5 4");box(right-pw,cy-ph/2,pw,ph,5,c);txt(right-pw/2,cy+(m?4:5),pr(b),m?13:16,"#060e1a",750,"middle");dot(x,y(b),m?7:5+5*(t*1.4%1),c,.23);dot(x,y(b),3.2,'#e1f7ff')}}
if(hit1)txt(left+10,m?30:43,(hit2?'TP2':'TP1')+' HIT  ·  '+pr(hit2?48.2:22.8),m?14:17,green,650);
s+='</g>';
let w=m?366:390,h=m?342:544,p=m?20:26,r=w-p;
const nh=m?66:94,nw=w-28,pulse=Math.max(0,1-sec/1.35),scale=(m?.88:.85)+open*(m?.12:.15)-.15*(1-arrive)-.05*leave;
let cx=W/2+((m?12:32)+w/2-W/2)*open,hh=nh+(h-nh)*open,topY=(H-scale*hh)/2+open*((m?9:13)-(H-h)/2);
group(cx-w*scale/2,topY-15*leave+cardFloat,arrive*(1-leave));
s+='<g transform="scale('+scale+')">';
surface(cardGlass,cx-w*scale/2+14*(1-open)*scale,topY-15*leave+cardFloat,(nw+28*open)*scale,hh*scale,e(open*3)*arrive*(1-leave),W,H);
group(14,(m?11:21)*open);
const shell=1-e((open-.12)/.86);surface(noteGlass,cx-w*scale/2+14*scale,topY-15*leave+cardFloat+(m?11:21)*open*scale,nw*scale,nh*scale,shell*arrive*(1-leave),W,H);group(0,0,shell);
box(0,0,nw,nh,18,'none','none');
box(0,0,nw,nh,18,'#3781fc','#9bd4ff',.28*pulse);s+="</g>";
const cy2=nh/2,side=m?40:50,mid=14+side/2;
box(14,cy2-side/2,side,side,side*.29,'#0b1425','#30496c');
s+='<image href="assets/trading-boost-icon.svg" x="'+(mid-side*.3)+'" y="'+(cy2-side*.3)+'" width="'+(side*.6)+'" height="'+(side*.6)+'" preserveAspectRatio="xMidYMid meet"/>';
let xx=mid+side/2+13;
txt(xx,cy2-(m?7:10),'TRADING BOOST SIGNAL',m?10:11,'#accdf6',650,'start',.65);
txt(nw-15,cy2-(m?7:10),'now',m?11:12,'#adc2dc',450,'end');
txt(xx,cy2+(m?19:24),'XAUUSD',m?21:25,ink,700);
let chip=xx+(m?105:125),yy=cy2+(m?11:15);
box(chip,yy-13,77,26,13,accent,'none',.14);
dot(chip+14,yy,m?6:4+6*(sec%1),accent,m?.2:.35*(1-sec%1));dot(chip+14,yy,3.4,accent);
txt(chip+46,yy+5,sell?'SELL':'BUY',15,accent,700,'middle');
s+='</g>';
const reveal=(d)=>{let a=e((sec-d)/.28);group(0,(1-a)*6,a)};
let labels=['Entry','Stop Loss','Target 1','Target 2'];
[0,-10,22.8,48.2].forEach((v,i)=>{
let yy=(m?99:165)+i*(m?28:42),hit=(i===2&&hit1)||(i===3&&hit2);
reveal(.65+i*.06);txt(p,yy,labels[i],m?16:22,ink);txt(r,yy,pr(v),m?17:22,hit?green:ink,700,'end');s+='</g>'});
const total=Math.round(((hit1?22.8:0)+(hit2?48.2:0))*10),ty=m?220:355;
reveal(.95);line(p,ty-(m?26:38),r,ty-(m?26:38),"#334961");
txt(p,ty,"Total Pips:",m?16:21,ink,600);txt(r,ty,(total?"+":"")+total,m?18:23,total?green:soft,700,"end");
s+='</g>';reveal(1.05);let by=m?231:379;
box(p,by,w-2*p,m?67:92,10,'none','#293b55');
txt(p+15,by+(m?24:37),'Market Structure',m?14:19);
txt(p+15,by+(m?49:68),sell?'Bearish Scenario':'Bullish Scenario',m?16:20,ink,700);
txt(p,h-(m?16:34),'Not live',m?13:17,soft);
return s+'</g></g></g></svg>'}


const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let paused=reduced.matches,clock=paused?7:0,last=performance.now(),visible=!('IntersectionObserver'in window),userPaused=false,entranceStarted=!('IntersectionObserver'in window);
let lastSvg='';const paint=()=>{const svg=draw(clock,matchMedia('(max-width:650px)').matches);if(svg!==lastSvg)art.innerHTML=lastSvg=svg;root.setAttribute('aria-pressed',String(paused));root.setAttribute('aria-label',arabic?'إيقاف أو استئناف المحاكاة التوضيحية':'Pause or resume illustrative simulation');root.removeAttribute('title')};
function run(now){const phone=matchMedia('(max-width:650px)').matches;if(!paused&&visible&&entranceStarted&&!document.hidden){if(now-last>=(phone?31:24)){clock=(clock+Math.min(now-last,100)/1000)%16;last=now;paint()}}else last=now;requestAnimationFrame(run)}
root.onclick=()=>{if(reduced.matches)return;userPaused=!userPaused;paused=userPaused;last=performance.now();paint()};
root.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();root.click()}};
if('IntersectionObserver'in window)new IntersectionObserver(entries=>{
 const entry=entries[entries.length-1];if(!entry)return;
 if(reduced.matches){visible=entry.isIntersecting;last=performance.now();return;}
 if(!entry.isIntersecting){visible=false;entranceStarted=false;clock=0;last=performance.now();paint();return;}
 if(!entranceStarted&&entry.intersectionRatio>=.35){entranceStarted=true;clock=0;last=performance.now();paint();}
 visible=entranceStarted;last=performance.now();
},{threshold:[0,.2,.35,.5],rootMargin:'0px 0px -10% 0px'}).observe(root);
reduced.addEventListener('change',event=>{paused=event.matches||userPaused;if(event.matches){clock=7;}else if(visible){entranceStarted=true;clock=0;}last=performance.now();paint()});
addEventListener('resize',paint,{passive:true});paint();requestAnimationFrame(run);
})();

const sections=[...document.querySelectorAll('.service')],timeline=document.getElementById('timeline'),track=document.getElementById('track'),progress=document.getElementById('progress');
let anchors=[],timelineTop=0,lastService=-1,timelineQueued=false;
function update(){
 const point=innerHeight*.38+scrollY-timelineTop;let index=0;
 for(let i=1;i<anchors.length;i++)if(point>=(anchors[i-1]+anchors[i])/2)index=i;
 if(index===lastService)return;lastService=index;
 progress.style.height=anchors[index]-anchors[0]+'px';
 sections.forEach((section,i)=>section.classList.toggle('active',i===index));
}
function layout(){
 const base=timeline.getBoundingClientRect().top;timelineTop=base+scrollY;
 anchors=sections.map(section=>{const box=section.querySelector('h2').getBoundingClientRect();return box.top+box.height*.5-base});
 track.style.top=anchors[0]+'px';track.style.height=anchors.at(-1)-anchors[0]+'px';lastService=-1;update();
}
function queueTimeline(){if(!timelineQueued){timelineQueued=true;requestAnimationFrame(()=>{timelineQueued=false;update()})}}
addEventListener('scroll',queueTimeline,{passive:true});addEventListener('resize',layout,{passive:true});layout();

},
function(sectionDocument, listen, timeout, clearTimer, animationFrame, cancelFrame, observe, media){
const document=sectionDocument,addEventListener=listen,setTimeout=timeout,clearTimeout=clearTimer,requestAnimationFrame=animationFrame,cancelAnimationFrame=cancelFrame,IntersectionObserver=observe,matchMedia=media;

const november=[550,120,-120,130,330,400,-100,290,300,170,160,600,520,-100,-100,100,380,-200,200,320,430,-200,-100,1360,120,-100,400];
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>clamp(v)**2*(3-2*clamp(v));
function artwork(i,t){
let s='',blue='#87bbff',white='#f3f7ff',soft='#9aafce',up='#46e1b0',down='#ff7d8f';
const rect=(x,y,w,h,r,fill,stroke='none')=>s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>',
txt=(x,y,v,z=10,c=white,b=500,a='start')=>s+='<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" font-weight="'+b+'" text-anchor="'+a+'">'+v+'</text>',
line=(x,y,X,Y,c,w=1,d='')=>s+='<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>',
circle=(x,y,r,c)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',
begin=(at)=>{let q=ease((t-at)/.36);s+='<g opacity="'+q+'" transform="translate(0 '+(1-q)*7+')">'},end=()=>s+='</g>';
txt(1,16,['Gold Market','Chart Analysis','November Results','Personal Guidance'][i],16,white,700);
if(i<2){
let a=i?[28,23,18,24,30,35,29,26,23,31,36,40,33,30,27,34,39,37,43,49,46,53]:[15,18,13,16,23,20,25,31,26,22,24,20,27,30,36,33,38,43,39,36,40,44];
let live=44+3*Math.sin(t*2.7)+1.7*Math.sin(6*t)+1.3*Math.cos(3.4*t);
let y=v=>211-v*2.14;
rect(0.7,29,178.6,196,11,'#0c1525','#243853');
txt(10,47,'XAUUSD',11,white,700);txt(170,47,i?'H1  /  EXAMPLE':'M15  /  DEMO',8,blue,650,'end');
if(!i){txt(10,74,(4100+live).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),22,white,700);txt(169,73,'USD',9,soft,600,'end')}
else {txt(10,71,'Higher lows',13,white,650);txt(169,71,'UPTREND',9,up,700,'end')}
for(let n=0;n<6;n++){line(8,88+n*22,172,88+n*22,'#192943');line(9+32*n,84,9+32*n,201,'#192943')}
let step=i?7.32:5.36;
if(!i)a.push(live);
for(let n=1;n<a.length;n++){
let p=a[n-1],q=a[n],x=6+step*n,progress=ease((t-(i&&n>17?2.15+(n-18)*.21:n*.025))/.37);
if(!progress)continue;
let z=p+(q-p)*progress,c=z>p?up:down;
line(x,y(Math.max(p,z))-3,x,y(Math.min(p,z))+4,c,1.2);
rect(x-step*.33,y(Math.max(p,z)),step*.66,Math.max(1,Math.abs(y(z)-y(p))),.7,c)}
if(!i){
let k=y(live);line(8,k,174,k,up,.8,'2 2');circle(6+step*22,k,2.7,white);
rect(128,k-7,49,14,3,up);txt(152,k+3,(4100+live).toFixed(2),9,'#051c23',750,'middle');
txt(9,217,'09:00',8,soft);txt(89,217,'12:00',8,soft,500,'middle');txt(170,217,'14:30',8,soft,500,'end');
txt(3,247,'Gold / US Dollar',11,white,600);txt(3,264,'Simulated prices · Not live',9,soft)
}else{
begin(.56);line(8,y(40),171,y(40),'#ff8e9d',1,'4 3');txt(9,y(40)-6,'Resistance  4,140',8.4,down,600);end();
begin(.95);line(8,y(16),171,y(16),blue,1,'4 3');txt(10,y(16)+14,'Support  4,116',8.4,blue,600);end();
begin(1.48);line(18,y(15),151,y(31),up,1.5);end();
begin(2.72);circle(138,y(43),6,'none');s+='<circle cx="138" cy="'+y(43)+'" r="6" stroke="'+up+'" fill="none"/>';end();
begin(2.75);txt(2,246,'Breakout confirmed',11,up,700);txt(2,262,'Candle closed above 4,140.',9,soft);end()
}
}else if(i===2){
let wins=november.filter(n=>n>0).length,loss=november.length-wins,rate=wins/november.length,total=november.reduce((a,b)=>a+b,0);
rect(1,28,178,95,11,'#122440','#294469');txt(12,46,'REPORTED PP',9,soft,650);txt(12,71,'+'+(6030).toLocaleString('en-US'),21,white,700);
txt(165,46,'WIN RATE',8,soft,600,'end');txt(165,68,(rate*100).toFixed(1)+'%',15,up,700,'end');
let q=ease((t-.22)/1.2);rect(13,85,153,6,3,'#24374e');rect(13,85,153*q,6,3,down);rect(13,85,153*q*rate,6,3,up);
txt(13,109,wins+' wins',10,up,650);txt(165,109,loss+' losses',10,down,650,'end');
txt(3,145,november.length+' signals',11,white,700);txt(177,145,'PP per signal',9,soft,500,'end');
line(3,237,177,237,'#405676');november.forEach((v,n)=>{let h=Math.abs(v)*.054*ease((t-.4-n*.055)/.5);rect(4+n*6.4,v>0?237-h:237,4.55,h,1,v>0?up:down)});

}else{
rect(1,28,178,247,10,'#0a161c');rect(1,28,178,24,8,'#1a3039');circle(14,40,3,up);txt(23,43,'Academy support',9.5,white,600);txt(170,43,'Demo chat',8,soft,500,'end');
let msgs=[["I'm new to gold trading.","Where should I start?"],["Have you traded before,","or is this your first time?"],["It's my first time."],["Let's start with risk.","I'll show you how to set","a stop loss on a demo."]];
let top=59;msgs.forEach((ls,j)=>{let own=j%2===0,x=own?23:6,w=j===2?110:151,h=ls.length*12+18;if(j===2)x=64;begin(.1+j*.86);rect(x,top,w,h,8,own?'#075849':'#202e37');ls.forEach((v,k)=>txt(x+8,top+14+k*12,v,10.4));txt(x+w-7,top+h-4,'10:2'+(4+j)+(own?'  ✓✓':''),7,own?'#8bd8ed':'#adbec9',500,'end');end();top+=h+5});
rect(8,246,163,22,10,'#1c2a33');txt(18,260,'Message',9,soft);txt(161,261,'➤',12,up,600,'end')
}
return s}

const data=[["Gold Market Expertise","Specialized knowledge and dedicated focus on XAUUSD.","<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 1v5M12 18v5M1 12h5M18 12h5\"/>","XAUUSD Focus","Gold price movements","Market insights","Gold Market"],["Analysis Before Action","Understand the reasoning behind every trading opportunity.","<path d=\"M3 3v18h18M6 16l5-6 4 3 6-9M16 4h5v5\"/>","Technical Analysis","Levels and confirmation","Technical analysis","Market Intelligence"],["Transparent Performance","Review our monthly results and access original trading reports.","<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"3\"/><path d=\"M8 16v-3m4 3V8m4 8v-6\"/>","Monthly Results","November · 27 signals","Signal performance","Risk Defined."],["Personalized Guidance","Direct support tailored to your trading journey.","<path d=\"M3 13v-2a9 9 0 0118 0v2M3 13h4v6H5q-2 0-2-2v-4ZM21 13h-4v6h2q2 0 2-2v-4ZM17 19q0 3-5 3\"/>","Personal Guidance","Support at your level","Academy support","Stay Connected."]];
let phoneFrame;
function mountPhone(i){
 cancelAnimationFrame(phoneFrame);
 $('screen').innerHTML='<div class="screen"><svg viewBox="0 0 180 280" width="100%" style="display:block" role="img" aria-label="'+data[i][0]+'"></svg></div>';
 const svg=$('screen').querySelector('svg'),start=performance.now();let last=-100;
 function render(now){
  const t=reduced.matches?4:(now-start)/1000;
  if(now-last>=33){svg.innerHTML=artwork(i,t);last=now;}
  if(!reduced.matches&&(i===0||t<4))phoneFrame=requestAnimationFrame(render);
 }
 render(start);
}
const $=id=>document.getElementById(id),cards=$('cards'),dots=$('dots'),mobile=()=>matchMedia('(max-width:650px)').matches;cards.innerHTML=data.map(d=>`<button class="card"><div class="ic"><svg viewBox="0 0 24 24">${d[2]}</svg></div><div><h3>${d[0]}</h3><p>${d[1]}</p></div><span class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg></span></button>`).join('');dots.innerHTML=data.map(d=>`<button class="dot" aria-label="Select ${d[0]}"><span></span></button>`).join('');let active=-1,locked=false,timer,unlock;function show(i,move=true){restartAuto();if(i!==active){active=i;let d=data[i];[cards,dots].forEach(parent=>[...parent.children].forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-pressed',String(j===i))}));$('status').textContent=d[5];mountPhone(i);$('device').style.transform=`rotateY(${[-12,8,-8,0][i]}deg) rotateZ(${[-6,3,-3,5][i]}deg)`;$('floating').innerHTML=`<div class="floating"><div style="display:flex;align-items:center;gap:7px"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#86b8ff" stroke-width="1.5">${d[2]}</svg><b style="font-size:10px">${d[3]}</b></div><div style="font-size:9px;color:#a7bbda;line-height:1.5;margin-top:6px">${d[4]}</div></div>`}if(mobile()&&move){locked=true;clearTimeout(unlock);cards.scrollTo({left:cards.children[i].offsetLeft-cards.children[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});unlock=setTimeout(()=>locked=false,650)}}[...cards.children].forEach((e,i)=>{e.onclick=()=>show(i);e.onpointermove=ev=>{let r=e.getBoundingClientRect();e.style.setProperty('--mx',(ev.clientX-r.left)+'px');e.style.setProperty('--my',(ev.clientY-r.top)+'px')}});[...dots.children].forEach((e,i)=>e.onclick=()=>show(i));cards.addEventListener('scroll',()=>{if(!mobile()||locked)return;clearTimeout(timer);timer=setTimeout(()=>{if(locked)return;let ds=[...cards.children].map(e=>Math.abs(e.offsetLeft-cards.children[0].offsetLeft-cards.scrollLeft));show(ds.indexOf(Math.min(...ds)),false)},90)},{passive:true});cards.addEventListener('touchstart',()=>{locked=false;clearTimeout(unlock)},{passive:true});let autoTimer,demoVisible=!('IntersectionObserver'in window);const reduced=matchMedia('(prefers-reduced-motion: reduce)');function restartAuto(){clearTimeout(autoTimer);if(!document.hidden&&!reduced.matches&&demoVisible)autoTimer=setTimeout(()=>{if(window.TB_SCROLL_ACTIVE){restartAuto();return;}show((active+1)%data.length)},3000)}document.addEventListener('visibilitychange',restartAuto);reduced.addEventListener('change',restartAuto);if('IntersectionObserver'in window)new IntersectionObserver(entries=>{demoVisible=entries.some(entry=>entry.isIntersecting);restartAuto()},{rootMargin:'100px 0px'}).observe(document.querySelector('.scene'));show(0);

},
function(sectionDocument, listen, timeout, clearTimer, animationFrame, cancelFrame, observe, media){
const document=sectionDocument,addEventListener=listen,setTimeout=timeout,clearTimeout=clearTimer,requestAnimationFrame=animationFrame,cancelAnimationFrame=cancelFrame,IntersectionObserver=observe,matchMedia=media;

const data=[['March',3140,[270,65,150,140,160,320,-20,-70,250,100,100,60,-40,-65,-40,360,440,100,500,260,100]],['April',3800,[-60,-120,-80,200,80,200,700,200,150,500,160,250,100,150,150,230,150,80,100,-35,-40,460,110,150,90,80]],['July',2370,[450,500,40,700,200,570,-90]],['August',1310,[200,-120,100,520,370,-70,100,-80,170,120]],['October',3830,[-90,-100,-60,90,160,-100,200,150,180,70,150,120,100,-150,-110,-90,270,160,-30,100,110,-100,70,100,100,100,100,-150,-60,200,150,200,350,100,100,200,200,-100]],['November',6030,[550,170,200,120,160,320,-120,600,430,130,520,-200,330,-100,-100,400,-100,1360,-100,100,120,290,380,-100,300,-200,400]],['December',2000,[120,100,350,250,70,150,240,-10,50,250,80,150,200]]];

document.querySelectorAll('.panel').forEach(panel=>{panel.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduced)return;const r=panel.getBoundingClientRect();panel.style.setProperty('--tb-mx',(e.clientX-r.left)+'px');panel.style.setProperty('--tb-my',(e.clientY-r.top)+'px');panel.style.setProperty('--tb-spot','1')});panel.addEventListener('pointerleave',()=>panel.style.setProperty('--tb-spot','0'))});
data.forEach((d,i)=>d.sourceIndex=i);data.sort((a,b)=>b[1]-a[1]);
const list=document.getElementById('months'),overview=document.getElementById('overview'),progress=document.getElementById('progress'),pagination=document.getElementById('monthPagination');let active=6,elapsed=0,last=performance.now(),frame,visible=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let paused=reduced;const fmt=n=>n.toLocaleString('en-US');
const sparkline=s=>{const a=[0];s.forEach(v=>a.push(a[a.length-1]+v));const lo=Math.min(...a),hi=Math.max(...a),range=hi-lo||1;return a.map((v,j)=>`${(2+j*46/(a.length-1)).toFixed(1)},${(20-(v-lo)/range*16).toFixed(1)}`).join(' ')};
list.innerHTML=data.map(([m,n,s],i)=>`<button class="month" type="button"><span>${m}</span><div class="track"><i style="width:${n/Math.max(...data.map(d=>d[1]))*100}%;animation-delay:${i*.1}s"></i></div><svg class="month-spark" viewBox="0 0 50 22" aria-hidden="true"><polyline points="${sparkline(s)}" fill="none" stroke="#9fc8f5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>+${fmt(n)}</strong></button>`).join('');pagination.innerHTML=data.map(([m],i)=>`<button type="button" aria-label="Show ${m}" title="${m}"></button>`).join('');
function render(i){active=i;elapsed=0;cancelAnimationFrame(frame);const [m,n,s]=data[i],wins=s.filter(x=>x>0).length,loss=s.filter(x=>x<0).length,acc=[0];s.forEach(x=>acc.push(acc.at(-1)+x));const lo=Math.min(...acc),hi=Math.max(...acc),range=hi-lo||1,y=x=>73-(x-lo)/range*60,pts=acc.map((x,j)=>`${30+j*270/s.length},${y(x)}`),sum=acc.at(-1);document.getElementById('monthBadge').textContent=m;[...list.children].forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-pressed',String(j===i))});[...pagination.children].forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-pressed',String(j===i))});overview.innerHTML=`<div class="metric reveal"><div><div class="muted">Reported pips</div><div class="total">+<span data-count="${n}">${fmt(n)}</span></div></div><div style="text-align:right"><div class="muted">Total signals</div><b style="font-size:21px">${s.length}</b></div></div><div class="stats"><div><small>Positive Signals</small><b><svg class="tb-performance-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M7 5h12v12"/></svg><span data-count="${wins}">${wins}</span></b></div><div><small>Losing Signals</small><b><svg class="tb-performance-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M7 19h12V7"/></svg><span data-count="${loss}">${loss}</span></b></div></div><div class="ratio"><i style="width:${wins/s.length*100}%;background:#39bd8c"></i><i style="width:${loss/s.length*100}%;background:#e36c7c"></i></div><div class="muted">Cumulative signal pips</div><svg class="chart" viewBox="0 0 310 90" role="img" aria-label="${m} cumulative listed signal pips"><defs><linearGradient id="compactArea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#488fff" stop-opacity=".4"/><stop offset="1" stop-color="#488fff" stop-opacity="0"/></linearGradient></defs>${[0,.5,1].map(t=>`<path d="M30 ${73-t*60}H300" stroke="#293a50" stroke-dasharray="3 4"/><text x="25" y="${76-t*60}" text-anchor="end" style="font-size:8px">${Math.round(lo+t*range)}</text>`).join('')}<path class="area" d="M30 ${y(0)} L${pts.join(' L')} L300 ${y(0)}Z" fill="url(#compactArea)"/><polyline class="line" pathLength="1" points="${pts.join(' ')}" fill="none" stroke="#69aaff" stroke-width="2.2"/><circle cx="300" cy="${y(sum)}" r="3" fill="#b5d8ff"/><text x="30" y="87" style="font-size:8px">Start</text><text x="300" y="87" text-anchor="end" style="font-size:8px">Signal ${s.length}</text></svg>${sum!==n?`<div class="warn">Listed signals: ${fmt(sum)} pips. Reported total differs.</div>`:''}`;if(!reduced){let start=performance.now();function count(t){let q=Math.min(1,(t-start)/850);overview.querySelectorAll('[data-count]').forEach(e=>e.textContent=fmt(Math.round(+e.dataset.count*(1-(1-q)**3))));if(q<1)frame=requestAnimationFrame(count)}frame=requestAnimationFrame(count)}}
function stop(){paused=true;elapsed=0;progress.style.transform='scaleX(0)'}function select(i){if(i===active){elapsed=0;return}render(i)}
[...list.children].forEach((e,i)=>e.onclick=()=>{stop();select(i)});[...pagination.children].forEach((e,i)=>e.onclick=()=>{stop();select(i)});new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting)}).observe(document.querySelector('.tb-section-main'));function tick(t){if(!paused&&!document.hidden&&visible&&!window.TB_SCROLL_ACTIVE){elapsed+=Math.min(t-last,100);if(elapsed>=3500)select((active+1)%data.length)}last=t;if(visible&&!paused)progress.style.transform='scaleX('+Math.min(1,elapsed/3500).toFixed(4)+')';requestAnimationFrame(tick)}render(0);requestAnimationFrame(tick);

const photos=["assets/reports/signal-report-1.jpg", "assets/reports/signal-report-2.jpg", "assets/reports/signal-report-3.jpg", "assets/reports/signal-report-4.jpg", "assets/reports/signal-report-5.jpg", "assets/reports/signal-report-6.jpg", "assets/reports/signal-report-7.jpg"];
document.getElementById("openReport").onclick=()=>{window.open(photos[data[active].sourceIndex],"_blank","noopener")};

// A one-time entrance when this content scrolls into view.
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const targets=[...document.querySelectorAll('.tb-section-intro,#dashboard>.panel')];
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-entered');reveal.unobserve(entry.target);}
 },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
 targets.forEach((node,i)=>{node.style.setProperty('--tb-section-arrive-delay',Math.min(i,2)*80+'ms');node.classList.add('tb-section-arrive');reveal.observe(node);});
 reduced.addEventListener('change',event=>{if(event.matches){reveal.disconnect();targets.forEach(node=>node.classList.add('is-entered'));}});
})();
},
function(sectionDocument, listen, timeout, clearTimer, animationFrame, cancelFrame, observe, media){
const document=sectionDocument,addEventListener=listen,setTimeout=timeout,clearTimeout=clearTimer,requestAnimationFrame=animationFrame,cancelAnimationFrame=cancelFrame,IntersectionObserver=observe,matchMedia=media;

(()=>{
const data=[['Trading Journey','ما شاء الله عنكم انا فتت معكم و اخدتها كاملة متل ما خبرتني اصبر عالربح و طلعت عامل فيها ٣٠$ من راس مال ١٠٠$ 🔥🥹شكرا','','assets/feedback/feedback-1.jpg','Trade update shared with the community',''],['Market Analysis','كوووتش هاد منه بس صباح الارباح هاد صباح الرواق و المشاوير😂النتايج كلها قوية الحمد للّه كله ١٠٠ نقطة و ٣٠٠ نقطة و ٥٠٠ نقطة اذا منضل هيك بخطب عالصيف🔥🔥😂','','assets/feedback/feedback-2.jpg','Trade update shared with the community',''],['Community Support','شفلي هالنتايج كوتش اللّه يبارك فيكم النتايج معكم دايما متل ما تعودنا و عنجد المتابعة من عندكم متل ما خبرتني باي وقت بحكيك بتساعدني دايماً 👀👀♥️','','assets/feedback/feedback-3.jpg','Trade history shared by the client',''],['Trading Guidance','يسعدلي صباحك كوتش انا هيدي الصفقة فتت فيها معك بس ما اخدتها كلها مشيت عالتعليمات حجزت ربحي من ٣٥٠ نقطة لان رصيدي صغير بس ما شاء الله نتائج حلوة كتير','','assets/feedback/feedback-4-full.jpg','Trade update shared with the community','assets/feedback/feedback-4-full.jpg'],['Member Experience','كوتش بعد اهداف اليوم اخدت ال tp متلكم بس حبيت فرجيك قبل شو كنت فايت هلا يمكن انت نصحتني ما اعمل هيك بس انا عالثقة فتت الصفقة كذا مرة و الحمد لله طلعنا عربح مش ع خسارة🤝','','assets/feedback/feedback-5-full.jpg','Trade history shared by the client','assets/feedback/feedback-5-full.jpg']];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function card(i,m){let[n,a,b,img,cap,full]=data[i],k=String(i+1).padStart(2,'0');return `<article class="card ${m?'pcard':''}" data-i="${i}"><div><div class="person"><div class="avatar">${k}</div><div><div class="name">Client Experience</div><div class="role">Community Member</div></div></div><div class="stars">★★★★★</div><div class="chat"><div class="bubble" dir="auto">${esc(a)}</div><div class="bubble sent">${img?`<img data-zoom data-full="${esc(full||img)}" tabindex="0" role="button" src="${esc(img)}" alt="${esc(cap||'')} — enlarge" loading="lazy" style="display:block;width:100%;height:clamp(78px,22vw,104px);object-fit:contain;background:#161616;border-radius:9px"><span style="display:block;margin-top:6px;font-size:11px;opacity:.8">${esc(cap||'')}</span>`:esc(b)}</div></div></div><div class="feedback-closed-label" aria-hidden="true">FEEDBACK-${k}</div></article>`}
function fill(id,ids,m){document.getElementById(id).innerHTML=ids.map(i=>card(i,m)).join('')}
const N=data.length,rg=(x,y)=>Array.from({length:Math.max(0,Math.min(y,N)-x)},(_,k)=>x+k);fill('d1',rg(0,4),false);fill('d2',rg(4,8),false);fill('p1',rg(0,2),true);fill('p2',rg(2,4),true);fill('p3',rg(4,6),true);fill('p4',rg(6,8),true);
function zoom(img,e){
 const card=img.closest('.card');
 if(!card?.classList.contains('active'))return;
 e.stopPropagation();e.preventDefault();
 const w=window.document,viewer=w.createElement('dialog'),panel=w.createElement('div'),closeButton=w.createElement('button'),big=w.createElement('img');
 viewer.setAttribute('aria-label','Client feedback photo');
 const pointerOpened=e.detail>0;
 img.dataset.pointerFocus=String(pointerOpened);
 viewer.dataset.pointerFocus=String(pointerOpened);
 viewer.className='tb-feedback-photo-viewer';
 const focusStyle=w.createElement('style');
 focusStyle.textContent='.tb-feedback-photo-viewer[data-pointer-focus="true"] button:focus{outline:none!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}.tb-feedback-photo-viewer button:focus-visible{outline:2px solid #b9c9df;outline-offset:3px}';
 viewer.append(focusStyle);
 viewer.addEventListener('keydown',()=>{viewer.dataset.pointerFocus='false';img.dataset.pointerFocus='false'});
 img.addEventListener('keydown',()=>{img.dataset.pointerFocus='false'},{once:true});

 viewer.style.cssText='position:fixed;inset:0;width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;padding:16px;border:0;border-radius:0;background:rgba(3,7,14,.92);color:#edf0f7;overflow:auto;box-shadow:none';
 panel.style.cssText='min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px';
 closeButton.type='button';closeButton.textContent='×';closeButton.setAttribute('aria-label','Close photo');
 closeButton.style.cssText='display:grid;place-items:center;flex:none;width:44px;height:44px;padding:0;align-self:center;border-radius:50%;background:rgba(18,30,50,.8);border:1px solid rgba(130,175,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.08);color:#edf0f7;font:28px/1 Arial,sans-serif;cursor:pointer';
 big.src=img.dataset.full;big.alt=img.alt;
 big.style.cssText='display:block;max-width:min(94vw,900px);width:auto;height:auto;max-height:calc(100dvh - 100px);object-fit:contain;border-radius:12px;flex:none';
 panel.append(closeButton,big);viewer.append(panel);w.body.append(viewer);
 const oldOverflow=w.body.style.overflow;w.body.style.overflow='hidden';
 const close=()=>viewer.close();
 closeButton.onclick=close;
 viewer.addEventListener('click',event=>{if(event.target===viewer||event.target===panel)close()});
 viewer.addEventListener('close',()=>{w.body.style.overflow=oldOverflow;viewer.remove();if(img.isConnected&&card.classList.contains('active'))img.focus({preventScroll:true})},{once:true});
 viewer.showModal();closeButton.focus({preventScroll:true});
}
document.querySelectorAll('[data-zoom]').forEach(i=>{i.onclick=e=>zoom(i,e);i.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')zoom(i,e)}});
const ds=[...document.querySelectorAll('#desktop .card')],ps=[...document.querySelectorAll('#phone .card')];let da=0,pa=0,de=false,pe=false,dt,pt,dh=null,ph=null,dp=0,pp=0,visible=true;
function draw(cards,i){cards.forEach(c=>{c.querySelectorAll('[data-zoom]').forEach(img=>{img.tabIndex=+c.dataset.i===i?0:-1});c.setAttribute('aria-pressed',String(+c.dataset.i===i));let a=+c.dataset.i;c.classList.toggle('active',a===i);c.classList.toggle('inactive',a!==i)})}
function schedule(mode){let d=mode==='d',timer=d?dt:pt,hover=d?dh:ph,pause=d?dp:pp;clearTimeout(timer);if(document.hidden||!visible||hover!==null||matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setTimeout(()=>{if(d){da=(da+1)%(de?N:4);draw(ds,da)}else{pa=(pa+1)%(pe?N:4);draw(ps,pa)}schedule(mode)},Math.max(4000,pause-Date.now()));if(d)dt=timer;else pt=timer}
function choose(mode,i){if(mode==='d'){da=i;dp=Date.now()+8000;draw(ds,da)}else{pa=i;pp=Date.now()+8000;draw(ps,pa)}schedule(mode)}
ds.forEach(c=>{let i=+c.dataset.i;c.onclick=()=>choose('d',i);c.onpointerenter=e=>{if(e.pointerType==='mouse'){dh=i;da=i;draw(ds,da);schedule('d')}};c.onpointerleave=e=>{if(e.pointerType==='mouse'){dh=null;schedule('d')}}});
ps.forEach(c=>{let i=+c.dataset.i;c.onclick=()=>choose('p',i);c.onpointerenter=e=>{if(e.pointerType==='mouse'){ph=i;pa=i;draw(ps,pa);schedule('p')}};c.onpointerleave=e=>{if(e.pointerType==='mouse'){ph=null;schedule('p')}}});
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;let c=e.target.closest('.card');if(!c)return;let b=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-b.left+'px');c.style.setProperty('--my',e.clientY-b.top+'px')});
function expand(d){
 for(const card of (d?ds:ps))if(Number(card.dataset.i)>=4){card.dataset.feedbackEntered='true';card.classList.remove('tb-feedback-pending','tb-feedback-entering');card.inert=false;}
 if(d){de=!de;document.getElementById('desktop').classList.toggle('expanded',de);document.getElementById('dm').textContent=de?'SHOW LESS ↑':'SHOW MORE ↓';if(!de&&da>3)da=0;draw(ds,da);schedule('d')}else{pe=!pe;document.getElementById('phone').classList.toggle('expanded',pe);document.getElementById('pm').textContent=pe?'SHOW LESS ↑':'SHOW MORE ↓';if(!pe&&pa>3)pa=0;draw(ps,pa);schedule('p')}}
document.getElementById('dm').onclick=()=>expand(true);document.getElementById('pm').onclick=()=>expand(false);
document.addEventListener('visibilitychange',()=>{schedule('d');schedule('p')});
if('IntersectionObserver'in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;schedule('d');schedule('p')}).observe(document.getElementById('app'));
[...ds,...ps].forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.addEventListener('keydown',e=>{if(e.target===c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();c.click()}})});draw(ds,da);draw(ps,pa);schedule('d');schedule('p');
})();


// Run after the existing eight feedback cards are created in each responsive layout.
(() => {
 const ds=[...document.querySelectorAll('#desktop .card')],ps=[...document.querySelectorAll('#phone .card')];
 const cards=[...ds,...ps],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 document.getElementById('app').classList.add('tb-feedback-entrance');
 const finish=card=>{
  card.classList.remove('tb-feedback-pending','tb-feedback-entering');
  card.inert=false;card.dataset.feedbackEntered='true';
 };
 const entrance=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   if(entry.target.dataset.feedbackEntered==='true'){entrance.unobserve(entry.target);continue;}
   const card=entry.target;entrance.unobserve(card);
   card.classList.remove('tb-feedback-pending');
   card.classList.add('tb-feedback-entering');
  }
 },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
 cards.forEach(card=>{
  card.style.setProperty('--tb-feedback-delay',Number(card.dataset.i)*100+'ms');
  card.classList.add('tb-feedback-pending');card.inert=true;
  const done=event=>{if(event.target===card&&event.animationName==='tb-feedback-list-in')finish(card)};
  card.addEventListener('animationend',done);card.addEventListener('animationcancel',done);
  entrance.observe(card);
 });
 reduced.addEventListener('change',event=>{
  if(event.matches){entrance.disconnect();cards.forEach(finish);}
 });
})();


// A one-time entrance when this content scrolls into view.
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const targets=[...document.querySelectorAll('.tb-section-intro')];
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-entered');reveal.unobserve(entry.target);}
 },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
 targets.forEach((node,i)=>{node.style.setProperty('--tb-section-arrive-delay',Math.min(i,2)*80+'ms');node.classList.add('tb-section-arrive');reveal.observe(node);});
 reduced.addEventListener('change',event=>{if(event.matches){reveal.disconnect();targets.forEach(node=>node.classList.add('is-entered'));}});
})();
}];
class TradingBoostSection extends HTMLElement{
 connectedCallback(){
  if(this._cleanup)return;
  const index=Number(this.getAttribute('section'))-1,template=templates[index];if(!template)return;
  const root=this.shadowRoot||this.attachShadow({mode:'open'});root.innerHTML='<style>'+template.css+glassStyles+"\n/* Fewer than eight feedbacks: a lone last card keeps normal card width. */\n#phone .row:empty,#desktop .row:empty{display:none!important}\n#desktop .row .card:only-child:not(.active){flex:0 1 calc(25% - 6px)}\n#desktop .row .card:only-child.active{flex:0 1 calc((100% - 30px)*3.3/6.3)}\n#phone .row .card:only-child:not(.active){flex:0 1 calc((100% - 8px)/3.2)}\n#phone .row .card:only-child.active{flex:0 1 calc((100% - 8px)*2.2/3.2)}\n\n/* Performance panel outlines match Contact, including the corner highlights. */\n:host #dashboard>.panel{\n border:1px solid rgba(130,175,255,.24)!important;\n border-top-color:rgba(115,169,255,.52)!important;border-inline-start-color:rgba(115,169,255,.55)!important;\n border-inline-end-color:rgba(115,169,255,.42)!important;border-bottom-color:rgba(115,169,255,.38)!important;\n box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 18px 42px rgba(0,0,0,.28);\n}\n:host #dashboard>.panel::before{\n content:'';display:block;position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;\n background:linear-gradient(135deg,rgba(113,175,255,.95),rgba(74,139,255,.65) 13%,transparent 32%,transparent 68%,rgba(74,139,255,.65) 87%,rgba(113,175,255,.95));\n -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;\n filter:drop-shadow(0 0 4px rgba(70,139,255,.55));animation:none;\n}\n/* Restore the original phone screen background. */\n:host .scene .glass{background:linear-gradient(150deg,#152239,#090e18 75%)}\n\n/* Remove the circled report controls from Performance. */\n:host #dashboard .warn,:host #dashboard #openReport{display:none!important}\n\n/* Feedback: photo above message, Cairo in both language views. */\n:host([section=\"4\"]) .card,:host([section=\"4\"]) .card *{font-family:Cairo,sans-serif}\n:host([section=\"4\"]) .card .chat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start;gap:12px;direction:ltr}\n:host([section=\"4\"]) .card .chat>.bubble{min-width:0;width:100%;margin:0;align-self:start}\n:host([section=\"4\"]) .card .chat>.bubble.sent{grid-column:1;grid-row:1}\n:host([section=\"4\"]) .card .chat>.bubble:not(.sent){grid-column:2;grid-row:1}\n:host([section=\"4\"]) .card .chat>.bubble.sent img{width:100%;height:auto!important;max-height:180px;object-fit:contain}\n@media(max-width:650px){:host([section=\"4\"]) .card .chat{gap:8px}:host([section=\"4\"]) .card .chat>.bubble{padding:8px;font-size:11px;line-height:1.8}}\n\n/* All feedback image boxes share feedback 01's sizing. */\n:host([section=\"4\"]) .card .chat>.bubble.sent{height:auto;min-height:0;max-height:none;padding:9px;overflow:visible}\n:host([section=\"4\"]) .card .chat>.bubble.sent img{width:100%;height:auto!important;aspect-ratio:3/2;max-height:180px;object-fit:contain;object-position:center}\n:host([section=\"4\"]) .card .chat>.bubble.sent span{line-height:1.45}\n@media(max-width:650px){:host([section=\"4\"]) .card .chat>.bubble.sent{padding:8px}}\n\n/* Phone feedback boxes meet at the bottom without stretching. */\n@media(max-width:650px){\n :host([section=\"4\"]) .card .chat{align-items:end}\n :host([section=\"4\"]) .card .chat>.bubble,\n :host([section=\"4\"]) .card .chat>.bubble.sent{align-self:end}\n}\n\n/* Vertical identifiers appear only on closed feedback cards. */\n:host([section=\"4\"]) .feedback-closed-label{position:absolute;left:50%;bottom:20px;transform:translateX(-50%) rotate(180deg);writing-mode:vertical-rl;white-space:nowrap;font-family:Cairo,sans-serif;font-size:11px;font-weight:600;letter-spacing:.08em;color:#c7d9f2;pointer-events:none;opacity:1;transition:opacity .2s}\n:host([section=\"4\"]) .card.active .feedback-closed-label{opacity:0}\n@media(max-width:650px){:host([section=\"4\"]) .feedback-closed-label{font-size:10px;bottom:18px}}\n\n/* Keep the centered label crisp over identically blurred closed-card content. */\n:host([section=\"4\"]) .card.inactive{filter:none}\n:host([section=\"4\"]) .card.inactive>div:not(.feedback-closed-label){filter:blur(1.5px)}\n:host([section=\"4\"]) .feedback-closed-label{top:50%;bottom:auto;left:50%;transform:translate(-50%,-50%) rotate(180deg);z-index:3;filter:none;color:#e1ebfa;opacity:1}\n:host([section=\"4\"]) .card.active .feedback-closed-label{opacity:0}\n@media(max-width:650px){:host([section=\"4\"]) .feedback-closed-label{top:50%;bottom:auto}}\n\n:host([section=\"4\"]) .feedback-closed-label{font-size:15px}\n@media(max-width:650px){:host([section=\"4\"]) .feedback-closed-label{font-size:13px}}\n\n/* Slightly lower the vertical closed-card labels. */\n:host([section=\"4\"]) .feedback-closed-label{top:calc(50% + 10px)}/* One shared image and text size for every feedback card. */:host([section='4']) #desktop .card .chat>.bubble{font-size:14px;line-height:1.8}:host([section='4']) #desktop .card .chat>.bubble.sent img{height:158px!important;max-height:none;aspect-ratio:auto}:host([section='4']) #desktop .card .chat>.bubble.sent span{font-size:11px}@media(max-width:650px){:host([section='4']) #phone .card .chat{grid-template-columns:minmax(0,1fr);gap:6px}:host([section='4']) #phone .card .chat>.bubble.sent{grid-column:1;grid-row:1;padding:5px;transform:none;margin:0}:host([section='4']) #phone .card .chat>.bubble:not(.sent){grid-column:1;grid-row:2;font-size:11px;line-height:1.55;padding:6px 8px}:host([section='4']) #phone .card .chat>.bubble.sent img{height:80px!important;max-height:none;aspect-ratio:auto;object-position:center}:host([section='4']) #phone .card .chat>.bubble.sent span{display:none!important}}\n\n/* Invisible images in closed cards cannot receive clicks. */\n:host([section=\"4\"]) .card:not(.active) .chat{pointer-events:none}\n:host([section=\"4\"]) .card.active [data-zoom]{pointer-events:auto;cursor:zoom-in}\n\n/* Pointer-opened photos do not retain a keyboard-style blue ring. */\n:host([section=\"4\"]) [data-zoom]{-webkit-tap-highlight-color:transparent}\n:host([section=\"4\"]) [data-zoom][data-pointer-focus=\"true\"]:focus{outline:none!important;box-shadow:none!important}\n"+'</style>'+template.html;
  let alive=true;const abort=new AbortController(),timers=new Set(),frames=new Set(),observers=[];
  const listen=(type,fn,options={})=>window.addEventListener(type,fn,{...options,signal:abort.signal});
  const timeout=(fn,delay)=>{const id=window.setTimeout(()=>{timers.delete(id);if(alive)fn()},delay);timers.add(id);return id};
  const clearTimer=id=>{window.clearTimeout(id);timers.delete(id)};
  const animationFrame=fn=>{if(!alive)return 0;const id=window.requestAnimationFrame(t=>{frames.delete(id);if(alive)fn(t)});frames.add(id);return id};
  const cancelFrame=id=>{window.cancelAnimationFrame(id);frames.delete(id)};
  const observe=function(fn,options){const observer=new window.IntersectionObserver(fn,options);observers.push(observer);return observer};
  const media=query=>{const result=window.matchMedia(query);return new Proxy(result,{get:(m,k)=>k==='addEventListener'?(type,fn)=>m.addEventListener(type,fn,{signal:abort.signal}):typeof m[k]==='function'?m[k].bind(m):m[k]})};
  const sectionDocument={getElementById:id=>root.getElementById(id),querySelector:s=>root.querySelector(s),querySelectorAll:s=>root.querySelectorAll(s),get hidden(){return window.document.hidden},documentElement:window.document.documentElement,addEventListener:(type,fn,options={})=>(type==='pointermove'?root:window.document).addEventListener(type,fn,{...options,signal:abort.signal})};
  if('IntersectionObserver'in window){const motionObserver=new observe(entries=>{for(const entry of entries)this.classList.toggle('tb-offscreen',!entry.isIntersecting)},{rootMargin:'160px 0px'});motionObserver.observe(this);}
  let stopTranslation=()=>{};
  this._cleanup=()=>{alive=false;abort.abort();timers.forEach(window.clearTimeout);frames.forEach(window.cancelAnimationFrame);observers.forEach(o=>o.disconnect());stopTranslation()};
  setups[index](sectionDocument,listen,timeout,clearTimer,animationFrame,cancelFrame,observe,media);
  stopTranslation=window.TB_TRANSLATE_HOME_SECTION?.(root)||(()=>{});
  // Fonts and responsive layout can shift the supplied timeline anchors.
  window.document.fonts?.ready.then(()=>{if(alive)window.dispatchEvent(new Event('resize'))});
 }
 disconnectedCallback(){this._cleanup?.();this._cleanup=null}
}
customElements.define('tb-home-section',TradingBoostSection);
window.TB_HOME_SECTIONS=()=>'<tb-home-section id="academy" section="1" role="region" aria-label="Beyond the charts"></tb-home-section><tb-home-section id="about" section="2" role="region" aria-label="A different standard"></tb-home-section><tb-home-section id="performance" section="3" role="region" aria-label="Performance beyond promises"></tb-home-section><tb-home-section id="community" section="4" role="region" aria-label="Client feedback"></tb-home-section>';
})();
