/* Adapted from the four HTML sections supplied by the website owner.
   Shadow DOM contains each section's original selectors and keyframes. */
(()=>{'use strict';
const glassStyles=[
      "/* Trading Boost: translucent surfaces, crisp content, original section behavior. */\n.card:not(.scene *),.chart:not(.scene *),.signal:not(.scene *),.floating:not(.scene *),.panel:n",
      "ot(.scene *),.glass:not(.scene *) {\n background:linear-gradient(135deg,rgba(255,255,255,.055),rgba(255,255,255,.012)),rgba(10,23,42,.82);\n border-color:rgba(210,227,255,.14);\n box-",
      "shadow:inset 0 1px 0 rgba(255,255,255,.065),0 10px 30px rgba(0,0,0,.12);\n}\n.card:not(.scene *).active,.phone .card:not(.scene *).active {\n background:linear-gradient(135deg,rgba(55",
      ",129,252,.15),rgba(255,255,255,.025)),rgba(12,31,55,.72);\n border-color:rgba(115,169,255,.46);\n box-shadow:inset 0 1px 0 rgba(230,241,255,.12),0 10px 30px rgba(0,0,0,.14);\n}\n.bubbl",
      "e:not(.scene *),.bubble:not(.scene *).sent,.avatar:not(.scene *),.badge:not(.scene *),.more:not(.scene *),.month:not(.scene *).active,#openReport {\n border-color:rgba(210,227,255,.",
      "15);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.07);\n}\n.bubble:not(.scene *) {background:rgba(24,43,69,.62)}\n.bubble:not(.scene *).sent {background:rgba(55,129,252,.2)}\n.more:not(",
      ".scene *) {background:linear-gradient(120deg,rgba(55,129,252,.78),rgba(25,81,252,.65));color:#fff}\n.more:not(.scene *):hover {background:linear-gradient(120deg,rgba(75,145,255,.86)",
      ",rgba(41,99,255,.76))}\n#openReport {background:rgba(165,198,245,.045)}\n@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {\n .card:not(.scene *),.chart:",
      "not(.scene *),.signal:not(.scene *),.floating:not(.scene *),.panel:not(.scene *),.glass:not(.scene *) {\n  background:linear-gradient(135deg,rgba(255,255,255,.055),rgba(255,255,255,",
      ".012)),rgba(10,23,42,.48);\n  -webkit-backdrop-filter:blur(24px) saturate(115%);backdrop-filter:blur(24px) saturate(115%);\n }\n .card:not(.scene *).active,.phone .card:not(.scene *).",
      "active {\n  background:linear-gradient(135deg,rgba(55,129,252,.15),rgba(255,255,255,.025)),rgba(12,31,55,.5);\n }\n .bubble:not(.scene *),.bubble:not(.scene *).sent,.avatar:not(.scene",
      " *),.badge:not(.scene *),.more:not(.scene *),.month:not(.scene *).active,#openReport,.stats>div:not(.scene *) {\n  -webkit-backdrop-filter:blur(12px) saturate(110%);backdrop-filter:",
      "blur(12px) saturate(110%);\n }\n}\n@media(max-width:650px){\n .card:not(.scene *),.chart:not(.scene *),.signal:not(.scene *),.floating:not(.scene *),.panel:not(.scene *),.glass:not(.sc",
      "ene *) {\n  -webkit-backdrop-filter:blur(14px) saturate(110%);backdrop-filter:blur(14px) saturate(110%);\n }\n .bubble:not(.scene *),.bubble:not(.scene *).sent,.avatar:not(.scene *),.",
      "badge:not(.scene *),.more:not(.scene *),.month:not(.scene *).active,#openReport,.stats>div:not(.scene *) {\n  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);\n }\n}\n\n/* S",
      "how more matches Explore our Academy, including its hover and blur. */\n.more:not(.scene *){\n background:var(--tb-secondary-glass,linear-gradient(135deg,rgba(255,255,255,.065),rgba(",
      "255,255,255,.02)),rgba(20,36,58,.65));\n color:#e9f1ff;border-color:var(--tb-glass-border,rgba(210,227,255,.14));\n -webkit-backdrop-filter:blur(16px) saturate(115%);backdrop-filter:",
      "blur(16px) saturate(115%);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 5px 16px rgba(0,0,0,.08);\n}\n.more:not(.scene *):hover{background:var(--tb-secondary-glass-hover,rgba(2",
      "6,47,76,.68));border-color:rgba(210,227,255,.27);color:#fff}\n@media(max-width:650px){.more:not(.scene *){-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}}\n\n:host{font",
      "-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}\n\n/* Match the account guide's white-to-blue heading treatment. */\n:host",
      " header.tb-section-intro .tb-section-title{\n background-image:var(--tb-title-gradient,linear-gradient(105deg,#edf0f7 0%,#edf0f7 40%,var(--blue,#3781fc) 100%));background-color:#edf",
      "0f7;\n -webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;\n}\n:host header.tb-section-intro .tb-section-title span{background:non",
      "e;color:inherit;-webkit-text-fill-color:inherit}\n"
    ].join('');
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
      "\n*{box-sizing:border-box}:host{margin:0;background:#080b12;color:#edf0f7;font-family:Arial,sans-serif}.tb-section-main{max-width:1150px;margin:auto;padding:65px 40px}.tb-section-ti",
      "tle{font-size:clamp(36px,6vw,64px);letter-spacing:-2px;margin:0 0 15px}.tb-section-title span{color:#7eb1ff;display:inline-block;animation:reveal .8s .2s both}header p{color:#adb7c",
      "9;max-width:650px;line-height:1.7}header{margin-bottom:40px;animation:reveal .8s both}.layout{display:grid;grid-template-columns:46% 54%;gap:0}.timeline{position:relative;padding-l",
      "eft:36px;padding-right:45px}.track{position:absolute;left:5px;width:1px;background:#26334b}.progress{position:absolute;width:2px;background:#388aff;box-shadow:0 0 12px #388aff;tran",
      "sition:height .28s cubic-bezier(.2,.85,.25,1)}.dot{position:absolute;bottom:-5px;left:-4px;width:10px;height:10px;border-radius:50%;background:#e5f4ff;box-shadow:0 0 8px #71c7ff,0 ",
      "0 22px #388aff}.service{padding:8px 0 40px;margin-bottom:20px;opacity:.46;transition:opacity .35s}.service.active{opacity:1}.service svg{width:26px;height:26px;stroke:#7eb1ff;fill:",
      "none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.number{font-size:10px;letter-spacing:1.5px;color:#7eb1ff;margin-top:9px}h2{font-size:25px;margin:8px 0 10px;letter",
      "-spacing:-.5px}.service p{font-size:15px;line-height:1.65;color:#b0bbce;margin:0}.active h2{animation:reveal .45s both}.visual{position:sticky;top:18vh;height:340px;align-self:star",
      "t;display:flex;align-items:center;justify-content:center}.chartwrap{position:relative;width:90%;height:300px}.chart{position:absolute;right:0;top:0;width:94%;height:270px;backgroun",
      "d:linear-gradient(145deg,#101724,#0c1019);border:1px solid #25344e;border-radius:14px;overflow:hidden}.charthead{display:flex;justify-content:space-between;padding:14px;font:bold 1",
      "2px monospace}.signal{position:absolute;left:0;bottom:0;width:57%;max-width:220px;border:1px solid #30435f;background:linear-gradient(145deg,#172132,#0c111b);border-radius:12px;pad",
      "ding:14px;box-shadow:0 15px 30px #0008;animation:float 6s infinite ease-in-out}.level{display:flex;justify-content:space-between;font-size:12px;padding:7px 0}.small{font-size:10px;",
      "color:#82b6ff}.note{font-size:10px;color:#8e9bb0;margin-top:10px}.count{position:fixed;bottom:15px;right:20px;color:#7eb1ff;font-size:12px;background:#101724;padding:9px 13px;borde",
      "r-radius:20px}@keyframes reveal{from{opacity:0;transform:translateY(8px);filter:blur(3px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}@keyframes float{50%{transform:transl",
      "ateY(-6px)}}@media(max-width:650px){.tb-section-main{padding:35px 20px}.layout{grid-template-columns:1fr}.visual{grid-row:1;position:relative;top:0;height:310px;margin-bottom:25px}",
      ".timeline{padding-right:0}.chartwrap{max-width:420px}h2{font-size:22px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n.candle{transfo",
      "rm-box:fill-box;transform-origin:center bottom;animation:candleGrow 650ms cubic-bezier(.18,.8,.25,1) both;animation-delay:var(--delay)}@keyframes candleGrow{from{transform:scaleY(.",
      "025);opacity:0}to{transform:scaleY(1);opacity:1}}@media(prefers-reduced-motion:reduce){.candle{transform:none;opacity:1}}\n:host{display:block;position:relative;min-width:0;max-widt",
      "h:100%;margin:0;padding:0;background:transparent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-height:1.5;isolation:isolate}button{font-family:inherit}a{color:#",
      "a7c9ff}.tb-section-main{width:100%;max-width:1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-hei",
      "ght:1.2;text-wrap:balance}header p{font-size:15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin:18px auto 0}header{margin-bottom:36px}img{max-width:100%}button",
      ":focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.signal,.floating,.panel{border-color:rgba(167,217,255,.2);backgro",
      "und:linear-gradient(145deg,rgba(11,28,53,.94),rgba(6,17,33,.97))}.count{position:absolute;bottom:16px;right:32px}.note{line-height:1.7}.modes{display:none}@media(max-width:650px){.",
      "tb-section-main{padding:46px 20px}.tb-section-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%",
      "}}\n.tb-section-title span{color:var(--blue,#3781fc)}\n header.tb-section-intro{text-align:center;max-width:860px;margin:0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{dis",
      "play:inline-flex;align-items:center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(210,227,255,.1);border-radius:999px;background:rgba(180,204,240",
      ",.045);color:#99a8bf;font-size:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb",
      "-section-title{margin:0 auto 16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;letter-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro ",
      "p{max-width:65ch;margin:0 auto;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n .service .service-number{display:inline-block;color:#fff;font-size:1em;font-weight:",
      "inherit;letter-spacing:0;white-space:nowrap;margin-inline-end:.55em}\n :host([lang=ar]) header.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-",
      "intro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n",
      " @media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section",
      "-intro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:34ch}.service h2{font-size:20px;line-height:1.4}}\n \nheader{text-align:start}header p{marg",
      "in-inline:0}.visual{top:120px}.service p{max-width:100%}.layout{grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr)}#end{display:none}#services>.service:last-child{margin-bottom",
      ":0;padding-bottom:0}.tb-section-main{padding-bottom:70px}@media(max-width:650px){.layout{grid-template-columns:minmax(0,1fr)}.visual{top:0}.tb-section-main{padding-bottom:46px}}\n/*",
      " On phones, show the signal/chart illustration after the five help steps. */\n@media(max-width:650px){.layout>.timeline{grid-row:1}.layout>.visual{grid-row:2;margin-top:32px;margin-",
      "bottom:0}}\n\n/* Keep the existing .chart/.signal glass palette; only geometry and motion are replaced. */\n.layout>.visual{height:auto;min-width:0;display:block}\n.tb-signal-demo{posi",
      "tion:relative;width:100%;aspect-ratio:1080/570;direction:ltr;cursor:pointer;isolation:isolate;outline-offset:5px}\n.tb-signal-demo .tb-demo-surface{position:absolute;inset:auto;marg",
      "in:0;max-width:none;min-width:0;min-height:0;padding:0;z-index:0;pointer-events:none;animation:none;border-radius:12px;overflow:hidden}\n.tb-demo-art{position:absolute;inset:0;z-ind",
      "ex:1;pointer-events:none}\n.tb-demo-art svg{display:block;width:100%;height:100%;overflow:visible}\n@media(max-width:650px){.tb-signal-demo{aspect-ratio:390/740}.tb-signal-demo .tb-d",
      "emo-surface{border-radius:20px}.layout>.visual{height:auto;margin-top:32px;margin-bottom:0}}\n\n/* Arabic desktop: text timeline on the right, illustration on the left. */\n@media(min",
      "-width:651px){\n :host([lang=ar]) .layout{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);direction:ltr}\n :host([lang=ar]) .layout>.timeline{grid-column:2;grid-row:1;padding-",
      "right:36px;padding-left:45px}\n :host([lang=ar]) .layout>.visual{grid-column:1;grid-row:1}\n :host([lang=ar]) .timeline>.track{right:5px;left:auto}\n}\n\n/* Mirror the Arabic phone time",
      "line while keeping the illustration after the steps. */\n@media(max-width:650px){\n :host([lang=ar]) .layout>.timeline{padding-right:36px;padding-left:0}\n :host([lang=ar]) .timeline>",
      ".track{right:5px;left:auto}\n}\n\n.service.active h2{animation:none}.service{transition:opacity .45s cubic-bezier(.22,1,.36,1)}.progress{transition:height .4s cubic-bezier(.22,1,.36,1",
      ")}\n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}\n:host(.tb-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen) *::",
      "after{animation-play-state:paused!important}\n\n/* Compact phone illustration with a clear gap between its two glass panels. */\n@media(max-width:650px){.tb-signal-demo{width:92%;max-",
      "width:300px;aspect-ratio:390/780;margin-inline:auto}}\n\n:host{font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-ser",
      "if)}"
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
      "s=\"time\">9:41</div><div class=\"status\">▮▮ ◔ ▰</div><div class=\"profile\"><div class=\"avatar\"><img src=\"assets/trading-boost-icon.svg\" alt=\"Trading Boost logo\"></div><div><b>Trading ",
      "Boost</b><small id=\"status\"></small></div></div><div id=\"screen\"></div><div class=\"home\"></div></div></div></div></div><div id=\"floating\" style=\"display:contents\"></div></div><div ",
      "class=\"features\"><div class=\"hint\">SWIPE TO EXPLORE ↔</div><div class=\"cards\" id=\"cards\"></div><div class=\"pagination\" id=\"dots\"></div></div></div></div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;background:#080b12;color:#edf0f7;font-family:Arial,sans-serif}.tb-section-main{max-width:1100px;margin:auto;padding:65px 24px;overflow:hidde",
      "n}header{text-align:center;position:relative;z-index:2}.tb-section-title{font-size:clamp(32px,5vw,56px);letter-spacing:-2px;margin:0}.tb-section-title span{color:#7eb1ff;display:in",
      "line-block;animation:reveal .8s .18s both}header p{color:#adb7c9;line-height:1.7;font-size:14px;animation:reveal .8s .3s both}.stage{display:grid;grid-template-columns:46% 54%;alig",
      "n-items:center;position:relative;padding:25px 0}.rings{position:absolute;width:590px;height:590px;left:23%;top:50%;transform:translate(-50%,-50%);pointer-events:none;background:rad",
      "ial-gradient(circle,#2469d326,transparent 65%)}.scene{height:470px;position:relative;display:grid;place-items:center;perspective:1100px}.device{position:relative;width:205px;height",
      ":418px;border-radius:34px;padding:2px;background:linear-gradient(125deg,#e4eaf2,#66758a 17%,#29313d 38%,#b6c0cf 56%,#4a5667 78%,#aab6c7);box-shadow:0 24px 45px #0009,2px 2px 0 #566",
      "273;z-index:2;transition:transform .75s cubic-bezier(.2,.8,.2,1)}.glass{height:100%;border:1.5px solid #030508;border-radius:32px;overflow:hidden;position:relative;background:linea",
      "r-gradient(150deg,#152239,#090e18 75%);padding:36px 9px 12px}.side{position:absolute;width:2px;left:-2px;border-radius:2px;background:#8997aa}.island{position:absolute;top:8px;left",
      ":50%;transform:translateX(-50%);width:53px;height:14px;border-radius:20px;background:#020305}.island:after{content:'';position:absolute;right:5px;top:4px;width:6px;height:6px;borde",
      "r-radius:50%;background:radial-gradient(circle,#364b6a,#05060b 75%)}.time{position:absolute;top:11px;left:13px;font-size:9px;font-weight:bold}.status{position:absolute;right:10px;t",
      "op:11px;font-size:9px}.home{position:absolute;bottom:6px;left:31%;width:38%;height:3px;background:#c4d1e3;border-radius:5px}.profile{display:flex;align-items:center;gap:7px;margin-",
      "bottom:12px}.avatar{width:35px;height:35px;border:1px solid #30496c;border-radius:50%;background:#0b1425;display:grid;place-items:center;flex-shrink:0}.avatar img{width:90%;height:",
      "90%;object-fit:contain}.profile b{font-size:11px}.profile small{display:block;font-size:8px;color:#92a8c8;margin-top:3px}.features{position:relative;min-width:0}.card{position:rela",
      "tive;isolation:isolate;display:flex;align-items:center;gap:13px;width:100%;text-align:left;border:1px solid #26364f;background:linear-gradient(120deg,#111b2bf0,#0c111cf5);border-ra",
      "dius:12px;padding:19px 15px;margin:12px 0;color:white;overflow:hidden;cursor:pointer;transition:border-color .35s,box-shadow .35s}.card:before{content:'';position:absolute;inset:0;",
      "z-index:-1;background:radial-gradient(circle at var(--mx,20%) var(--my,50%),#377fff35,transparent 65%);opacity:0;transition:opacity .4s}.card:hover:before,.card.active:before{opaci",
      "ty:1}.card:hover,.card.active{border-color:#619dff}.card.active{box-shadow:0 0 20px #3279ef20}.ic{width:43px;height:43px;flex-shrink:0;display:grid;place-items:center;border-radius",
      ":10px;border:1px solid #304a70;background:#14243d;transition:all .4s}.ic svg{width:23px;height:23px;stroke:#83b5ff;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:r",
      "ound}.active .ic{background:linear-gradient(145deg,#397eea,#17448e);border-color:#7ab4ff;box-shadow:0 0 18px #377fff50}.active .ic svg{stroke:white}.card h3{font-size:15px;margin:0",
      " 0 5px}.card p{font-size:12px;color:#adb7c9;line-height:1.5;margin:0}.arrow{margin-left:auto;color:#6584ad;transition:transform .4s}.active .arrow{color:#a8ccff;transform:rotate(-3",
      "5deg)}.screen{animation:screen .65s both}.reveal,.active h3{animation:reveal .6s both}.floating{position:absolute;z-index:3;bottom:35px;right:3%;width:145px;background:linear-gradi",
      "ent(135deg,#203450f5,#101a2cf5);border:1px solid #42628e;border-radius:11px;padding:12px;box-shadow:0 12px 30px #0008;animation:float .7s both}.candle{transform-box:fill-box;transf",
      "orm-origin:center bottom;animation:grow .6s both}.panel{background:linear-gradient(135deg,#1a2a41,#111c2e);border:1px solid #304664;border-radius:9px;padding:9px;margin-bottom:7px}",
      ".scan{animation:scan 3s ease-in-out infinite}.shield{stroke-dasharray:220;animation:draw 1.3s both}.riskbar{transform-origin:left;animation:bar 1s both}.bubble{animation:float .6s ",
      "both}.typing span{display:inline-block;width:4px;height:4px;border-radius:50%;background:#89baff;margin:2px;animation:typing 1.2s infinite}.pagination{display:flex;align-items:cent",
      "er;justify-content:center;gap:8px;padding:12px 0 0}.dot{border:0;background:none;padding:14px 5px;cursor:pointer}.dot span{display:block;width:6px;height:6px;border-radius:20px;bac",
      "kground:#34445d;transition:width .55s cubic-bezier(.34,1.56,.64,1),background .35s,box-shadow .4s;position:relative;overflow:hidden}.dot.active span{width:32px;background:linear-gr",
      "adient(90deg,#377bdf,#91c4ff);box-shadow:0 0 10px #4a91ff88}.dot.active span:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#fff9,transpare",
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
      "arent,#c9e6ff09 18%,#e5f3ff35 50%,#b5d9ff0c 82%,transparent);animation:glassSweep 3s linear infinite}.active .ic svg{animation:iconPulse 1.6s ease-in-out infinite}.active h3{backgr",
      "ound:linear-gradient(100deg,#fff 25%,#8bbfff 50%,#fff 75%);background-size:250% 100%;background-clip:text;color:transparent;animation:textSweep 3s linear infinite}.wa{background:#0",
      "b141a;padding:6px;border-radius:8px;background-image:radial-gradient(circle at 12px 12px,transparent 6px,#ffffff09 7px,transparent 8px)}.wa .bubble{padding:6px;font-size:9px;line-h",
      "eight:1.4;margin:6px 0;border-radius:6px}.wa small{display:block;text-align:right;font-size:7px;color:#aab9bd}.wa .out{background:#005c4b;margin-left:12px}.wa .in{background:#202c3",
      "3;margin-right:12px}@keyframes glassSweep{0%{transform:translate(-50%,-50%) translate(180px,-230px) rotate(38deg);opacity:0}8%{opacity:1}82%{opacity:1}90%,100%{transform:translate(",
      "-50%,-50%) translate(-180px,230px) rotate(38deg);opacity:0}}@keyframes levitate{50%{translate:0 -9px}}@keyframes avatarPulse{50%{box-shadow:0 0 12px #7eb1ff66}}@keyframes iconPulse",
      "{50%{transform:rotate(-7deg) scale(1.12)}}@keyframes textSweep{to{background-position:-250% 0}}@media(prefers-reduced-motion:reduce){.glass:after{animation:none;display:none}}\n.gla",
      "ss.reset-sweep:after{animation:none}\n/* Subtle card text reveal, synchronized with active card */\n@keyframes cardTextReveal{from{opacity:0;transform:translateY(5px)}to{opacity:1;tr",
      "ansform:translateY(0)}}\n.card.active h3{animation:cardTextReveal .48s ease-out both}\n.card.active p{animation:cardTextReveal .48s .12s ease-out both}\n@media(prefers-reduced-motion:",
      "reduce){.card.active h3,.card.active p{animation:none!important;opacity:1;transform:none}}\n\n:host{display:block;position:relative;min-width:0;max-width:100%;margin:0;padding:0;back",
      "ground:transparent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-height:1.5;isolation:isolate}button{font-family:inherit}a{color:#a7c9ff}.tb-section-main{width:",
      "100%;max-width:1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-height:1.2;text-wrap:balance}head",
      "er p{font-size:15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin:18px auto 0}header{margin-bottom:36px}img{max-width:100%}button:focus-visible,a:focus-visible",
      ",[tabindex]:focus-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.signal,.floating,.panel{border-color:rgba(167,217,255,.2);background:linear-gradient(145deg,rgb",
      "a(11,28,53,.94),rgba(6,17,33,.97))}.count{position:absolute;bottom:16px;right:32px}.note{line-height:1.7}.modes{display:none}@media(max-width:650px){.tb-section-main{padding:46px 2",
      "0px}.tb-section-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%}}\n.tb-section-title span{colo",
      "r:var(--blue,#3781fc)}\n.card.active h3{color:#edf0f7;background:none}.cards{max-width:100%}.scene{direction:ltr}.device{flex-shrink:0}.arrow{display:grid;place-items:center;flex:0 ",
      "0 16px;width:16px;height:16px}.arrow svg{display:block;width:16px;height:16px}.active .arrow{transform:translate(1px,-1px)}@media(max-width:650px){.tb-section-main{padding-top:46px",
      ";padding-bottom:46px}}\n header.tb-section-intro{text-align:center;max-width:860px;margin:0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{display:inline-flex;align-items:c",
      "enter;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(210,227,255,.1);border-radius:999px;background:rgba(180,204,240,.045);color:#99a8bf;font-size",
      ":11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb-section-title{margin:0 auto 1",
      "6px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;letter-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro p{max-width:65ch;margin:0 auto",
      ";color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n :host([lang=ar]) header.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-int",
      "ro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n @m",
      "edia(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section-in",
      "tro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:34ch}}\n \n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:",
      "translateY(0)}}\n:host(.tb-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen) *::after{animation-play-state:paused!important}\n\n@keyframes screen{from{opacity:0;transfo",
      "rm:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n/* Compact the phone mockup and its floating information layer on phones only. */\n@media(max-width:650px){\n .stage>.scene{",
      "height:330px;max-width:300px;margin-inline:auto}\n .scene>.device{scale:.88;transform-origin:center}\n .scene .floating{width:115px;padding:10px;right:2%;bottom:22px}\n .stage>.rings{",
      "width:360px;height:360px;top:155px}\n}\n\n /* Give the compact phone a real layout footprint, independent of its JS rotation. */\n .tb-phone-footprint,.tb-phone-scale{display:contents}",
      "\n @media(max-width:650px){\n  .stage>.scene{height:300px;max-width:280px;margin-inline:auto}\n  .scene .tb-phone-footprint{display:block;position:relative;width:132.8px;height:271.2p",
      "x;perspective:1100px}\n  .scene .tb-phone-scale{display:block;width:166px;height:339px;transform:scale(.8);transform-origin:top left}\n  .scene .tb-phone-scale>.device{width:166px;he",
      "ight:339px;scale:1}\n  .scene .floating{width:108px;padding:9px;right:1%;bottom:12px}\n  .stage>.rings{width:320px;height:320px;top:140px}\n }\n \n:host{font-family:var(--tb-font-en,Out",
      "fit,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}\n/* Give the phone illustration and feature list their own breathing room. */\n@media(min-width:901px",
      "){\n .stage{grid-template-columns:minmax(0,46fr) minmax(0,54fr);column-gap:36px}\n .stage>.features{min-width:0}\n}\n"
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
      "note performance-data-note\">Reported signal results are not independently verified account returns. April, October and November totals require reconciliation.</p><p class=\"performa",
      "nce-disclaimer\">Past performance does not guarantee future results.</p></div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;background:#080b12;color:#edf0f7;font:15px Arial,sans-serif}.tb-section-main{max-width:1120px;margin:auto;padding:60px 22px}.tb-section-titl",
      "e,h2{text-align:center;letter-spacing:-1px}.tb-section-title{font-size:clamp(30px,5vw,48px);margin:0}.tb-section-title span,h2 span{color:#7eb1ff}p{color:#adb7c9;line-height:1.6}he",
      "ader p{text-align:center}.dashboard{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:32px 0}.panel{background:linear-gradient(145deg,#131f32,#0b111d);border:1px solid #26",
      "3751;border-radius:16px;padding:22px;min-width:0}h3{font-size:15px;margin:0 0 18px}.total{font-size:36px;font-weight:bold;letter-spacing:-1px;margin:6px 0}.muted{color:#adb7c9;font",
      "-size:12px}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:13px 5px;border-bottom:1px solid #25344a}td:last-child,th:last-child{text-align:right;white-space",
      ":nowrap}td:last-child{color:#91c4ff}th{font-size:12px;color:#adb7c9}.track{height:7px;border-radius:8px;background:#24354e;min-width:35px}.track i{display:block;height:100%;border-",
      "radius:8px;background:linear-gradient(90deg,#2455a5,#77b5ff);transform-origin:left;animation:grow 1.2s both}svg{width:100%;height:auto;margin-top:16px}svg text{font-size:10px;fill:",
      "#a9c1df}.line{stroke-dasharray:650;stroke-dashoffset:650;animation:draw 2s forwards}.area{animation:fade 1.5s both}@keyframes grow{from{transform:scaleX(0)}}@keyframes draw{to{stro",
      "ke-dashoffset:0}}@keyframes fade{from{opacity:0}}.gallery{height:560px;--paineis-folga:8px;--paineis-raio:12px;--paineis-largura:0px;--paineis-tempo:.65s}.report{background:#101724",
      ";border:1px solid #30496c}.report:before{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,#081323dd,#0b172a88),var(--photo) center/cover;transition:opacity .4s}",
      ".report[data-ativo]:before{opacity:0}.report[data-ativo]{border-color:#7eb1ff}.gallery .report [data-detalhe]{inset:0;padding:8px;display:flex;flex-direction:column;align-items:cen",
      "ter;justify-content:center;gap:6px}.report img{width:100%;min-height:0;flex:1;object-fit:contain}.report a{color:#b5d7ff;font-size:12px;text-decoration:none;padding:5px}.gallery[da",
      "ta-ef-vertical]{height:740px}.note{font-size:12px;text-align:center}.modes{text-align:center;margin-bottom:25px}.modes button{background:#172c47;color:white;border:1px solid #30496",
      "c;border-radius:7px;padding:8px 15px;cursor:pointer}.tb-section-main.phone{max-width:390px;padding:25px 12px}.tb-section-main.phone .dashboard{grid-template-columns:1fr}@media(max-",
      "width:650px){.dashboard{grid-template-columns:1fr}.tb-section-main{padding:30px 15px}.panel{padding:15px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transitio",
      "n:none!important}.line{stroke-dashoffset:0}}\n\n#openReport{background:none;border:0;color:#a5cfff;font:inherit;font-size:12px;cursor:pointer;padding:8px 0 0} .dashboard{margin-botto",
      "m:12px} .month{padding-block:7px} .panel{padding:16px} \n.dashboard{gap:12px;margin:24px 0}.panel{padding:15px}.panel h3{margin:0;font-size:14px}.head,.metric,.stats,.foot{display:f",
      "lex;justify-content:space-between;align-items:center;gap:8px}.metric{margin:12px 0 8px}.total{font-size:30px;margin:2px 0}.stats>div{flex:1;padding:7px 10px;border-radius:8px;backg",
      "round:#10251f;border:1px solid #24503f;color:#50d6a1}.stats>div+div{background:#281922;border-color:#58313e;color:#ef7c8a}.stats b{display:block;font-size:21px}.stats small{font-si",
      "ze:11px}.ratio{display:flex;height:4px;border-radius:5px;overflow:hidden;margin:8px 0}.month{display:flex;align-items:center;gap:10px;width:100%;padding:8px 6px;background:transpar",
      "ent;color:#e3edff;border:1px solid transparent;border-bottom-color:#24344a;border-radius:5px;cursor:pointer;text-align:left}.month.active{background:#1a3151;border-color:#365e90;bo",
      "x-shadow:inset 2px 0 #7eb1ff}.month .track{flex:1}.month .month-spark{display:block;width:50px;height:22px;flex:0 0 50px;margin:0;overflow:visible;opacity:.9}.month.active .month-s",
      "park polyline{stroke:#c2e0ff;filter:drop-shadow(0 0 3px rgba(105,170,255,.45))}.month strong{min-width:64px}.month strong{min-width:54px;text-align:right;color:#a5cfff}.month span{",
      "width:65px}.chart{height:90px;margin:3px 0 0}.progress{height:3px;background:#24354e;margin:12px 0 8px}.progress i{display:block;height:100%;background:#7eb1ff}.foot button{backgro",
      "und:none;border:0;color:#a5cfff;cursor:pointer}.month-pagination{display:flex;align-items:center;justify-content:center;gap:9px;padding:11px 0 2px}.month-pagination button{width:6p",
      "x;height:6px;min-width:6px;padding:0;border:0;border-radius:99px;background:#536b87;cursor:pointer;transition:width .45s cubic-bezier(.22,.8,.25,1),background .4s,box-shadow .4s}.m",
      "onth-pagination button.active{width:27px;background:#7eb1ff;box-shadow:0 0 7px #75b4ff,0 0 15px #438ffb70}.month-pagination button:focus-visible{outline:2px solid #9ccaff;outline-o",
      "ffset:4px}.badge{color:#a5cfff;border:1px solid #35577f;border-radius:5px;padding:4px 7px;font-size:11px}.warn{font-size:10px;color:#dcb17b}.line{stroke-dasharray:1;stroke-dashoffs",
      "et:1}.reveal{animation:fade .5s both}.month:focus-visible,.foot button:focus-visible{outline:2px solid #7eb1ff}\n/* Added effects for the user's exact index (1).html base */\n.panel{",
      "position:relative;isolation:isolate;overflow:hidden;border-color:transparent!important}\n.panel:before{content:\"\";position:absolute;inset:0;z-index:-1;border-radius:inherit;padding:",
      "1.35px;background:conic-gradient(from var(--tb-border-angle,0deg),#263b57 0deg,#263b57 145deg,#477fc0 205deg,#c2e0ff 245deg,#5599e8 285deg,#263b57 360deg);-webkit-mask:linear-gradi",
      "ent(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;animation:tbBorderRotate 7s linear infinite}\n.panel:after{",
      "content:\"\";position:absolute;inset:0;z-index:0;border-radius:inherit;pointer-events:none;background:radial-gradient(230px circle at var(--tb-mx,50%) var(--tb-my,50%),rgba(91,157,23",
      "5,.20),transparent 78%);opacity:var(--tb-spot,0);transition:opacity .25s}\n.panel>*{position:relative;z-index:1}\n.month .track{overflow:hidden;position:relative}\n.month .track i{pos",
      "ition:relative;overflow:hidden}\n.month.active .track i:after{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,transparent 0%,rgba(230,245,255,.8) 48%,transpar",
      "ent 100%);transform:translateX(-120%);animation:tbMonthShimmer 1.8s ease-in-out infinite}\n.progress{overflow:hidden;position:relative}\n.progress i{position:relative;transition:widt",
      "h .12s linear}\n.progress i:after{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,transparent,rgba(230,245,255,.65),transparent);transform:translateX(-120%);a",
      "nimation:tbProgressShimmer 2.2s ease-in-out infinite}\n@keyframes tbBorderRotate{to{--tb-border-angle:360deg}}\n@property --tb-border-angle{syntax:\"<angle>\";initial-value:0deg;inheri",
      "ts:false}\n@keyframes tbMonthShimmer{to{transform:translateX(130%)}}\n@keyframes tbProgressShimmer{to{transform:translateX(130%)}}\n@media(prefers-reduced-motion:reduce){.panel:before",
      ",.month.active .track i:after,.progress i:after{animation:none!important}}\n\n:host{display:block;position:relative;min-width:0;max-width:100%;margin:0;padding:0;background:transpare",
      "nt;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-height:1.5;isolation:isolate}button{font-family:inherit}a{color:#a7c9ff}.tb-section-main{width:100%;max-width:1",
      "150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-height:1.2;text-wrap:balance}header p{font-size:1",
      "5px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin:18px auto 0}header{margin-bottom:36px}img{max-width:100%}button:focus-visible,a:focus-visible,[tabindex]:focu",
      "s-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.signal,.floating,.panel{border-color:rgba(167,217,255,.2);background:linear-gradient(145deg,rgba(11,28,53,.94),",
      "rgba(6,17,33,.97))}.count{position:absolute;bottom:16px;right:32px}.note{line-height:1.7}.modes{display:none}@media(max-width:650px){.tb-section-main{padding:46px 20px}.tb-section-",
      "title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.rings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%}}\n.tb-section-title span{color:var(--blue,#37",
      "81fc)}\n.stats b{display:flex;align-items:center;gap:6px}.tb-performance-icon{display:block;width:18px;height:18px;flex:0 0 18px;margin:0;fill:none;stroke:currentColor}#openReport{d",
      "isplay:inline-flex;align-items:center;gap:6px}#openReport .tb-performance-icon{width:14px;height:14px;flex-basis:14px}\n.performance-disclaimer{font-size:12px;line-height:1.7;color:",
      "#94a3b8;text-align:center;max-width:65ch;margin:16px auto 0}.performance-data-note{font-size:12px;line-height:1.7}\n header.tb-section-intro{text-align:center;max-width:860px;margin",
      ":0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{display:inline-flex;align-items:center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(2",
      "10,227,255,.1);border-radius:999px;background:rgba(180,204,240,.045);color:#99a8bf;font-size:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(",
      "16px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb-section-title{margin:0 auto 16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;lette",
      "r-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro p{max-width:65ch;margin:0 auto;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n :host([lang=ar]) head",
      "er.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-intro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter",
      "-spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n @media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro",
      " .tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section-intro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:",
      "34ch}}\n \n.progress i{transform-origin:left center;transform:scaleX(0)}\n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}\n:host(.tb-",
      "offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen) *::after{animation-play-state:paused!important}\n\n:host{font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:",
      "host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}\n/* Smaller, readable performance cards on phones only. */\n@media(max-width:650px){\n #dashboard{width:100%;max-width:",
      "340px;margin:24px auto 14px;gap:14px;font-size:12px}\n #dashboard>.panel{padding:13px;border-radius:16px}\n #dashboard .head{gap:6px}\n #dashboard .head h3{font-size:13px;line-height:",
      "1.4}\n #dashboard .badge{font-size:10px;padding:3px 6px}\n #dashboard .muted{font-size:11px;line-height:1.45}\n #dashboard .metric{margin:10px 0 7px}\n #dashboard .total{font-size:26px",
      ";line-height:1.2;margin:3px 0}\n #dashboard .stats{gap:8px}\n #dashboard .stats>div{padding:8px;border-radius:8px;min-width:0}\n #dashboard .stats small{font-size:10px}\n #dashboard .s",
      "tats b{font-size:18px;line-height:1.4;gap:4px}\n #dashboard .tb-performance-icon{width:14px;height:14px;flex-basis:14px}\n #dashboard .ratio{margin:7px 0;height:4px}\n #dashboard .cha",
      "rt{display:block;width:100%;height:80px;margin-top:4px}\n #dashboard .warn{font-size:9px;line-height:1.5;margin:7px 0}\n #dashboard #openReport{font-size:11px;padding-top:5px}\n #dash",
      "board .month{padding:8px 3px;gap:7px;font-size:11px;min-height:37px}\n #dashboard .month span{width:58px;flex-shrink:0}\n #dashboard .month strong{min-width:48px;font-size:11px}\n #da",
      "shboard .month .month-spark{width:38px;flex-basis:38px;height:18px}\n #dashboard .track{height:6px;min-width:20px}\n #dashboard .progress{margin:10px 0 6px}\n #dashboard .month-pagina",
      "tion{padding:8px 0 2px}\n}\n\n/* Report action matches the site's secondary glass buttons. */\n#dashboard #openReport{\n display:inline-flex;align-items:center;justify-content:center;ga",
      "p:7px;\n width:fit-content;max-width:100%;min-height:36px;margin-top:10px;padding:8px 14px;\n border:1px solid var(--tb-glass-border,rgba(210,227,255,.14));border-radius:999px;\n back",
      "ground:var(--tb-secondary-glass,linear-gradient(135deg,rgba(255,255,255,.065),rgba(255,255,255,.02)),rgba(20,36,58,.65));\n color:#dce9ff;font:inherit;font-size:12px;font-weight:500",
      ";line-height:1.4;text-decoration:none;\n -webkit-backdrop-filter:blur(16px) saturate(115%);backdrop-filter:blur(16px) saturate(115%);\n box-shadow:inset 0 1px 0 rgba(255,255,255,.075",
      "),0 5px 16px rgba(0,0,0,.08);cursor:pointer;\n}\n#dashboard #openReport:hover{background:var(--tb-secondary-glass-hover,rgba(26,47,76,.68));border-color:rgba(210,227,255,.27);color:#",
      "fff}\n#dashboard #openReport .tb-performance-icon{width:14px;height:14px;flex-basis:14px;margin:0}\n#dashboard .warn{color:#a7c9ff}\n@media(max-width:650px){#dashboard #openReport{min",
      "-height:34px;padding:7px 12px;font-size:11px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}}\n"
    ].join('')
  },
  {
    html: [
      "<div class=\"tb-section-main\" id=\"app\">\n<header class=\"tb-section-intro\"><div class=\"tb-section-eyebrow\">CLIENT EXPERIENCES</div><h2 class=\"tb-section-title\">Their Results. Their Fe",
      "edback.</h2><p>Explore real trading outcomes and firsthand experiences shared by our clients.</p></header>\n<section class=\"desktop\" id=\"desktop\"><div class=\"row\" id=\"d1\"></div><div",
      " class=\"row extra\" id=\"d2\"></div><div class=\"bottom\"><button class=\"more\" id=\"dm\">SHOW MORE ↓</button></div></section>\n<section class=\"phone\" id=\"phone\"><div class=\"row\" id=\"p1\"></",
      "div><div class=\"row\" id=\"p2\"></div><div class=\"row extra\" id=\"p3\"></div><div class=\"row extra\" id=\"p4\"></div><div class=\"bottom\"><button class=\"more\" id=\"pm\">SHOW MORE ↓</button></",
      "div><div class=\"hint\" id=\"hint\">AUTOMATIC HIGHLIGHT · EVERY 4 SECONDS</div></section>\n</div>"
    ].join(''),
    css: [
      "\n*{box-sizing:border-box}:host{margin:0;padding:24px 12px;background:#080e19;color:#edf0f7;font-family:Arial,sans-serif}#app{max-width:1150px;margin:auto}.heading{text-align:center",
      ";margin:12px 0 25px}.eyebrow{font-size:9px;letter-spacing:2px;color:#7eb1ff}.tb-section-title{font-size:clamp(25px,4vw,36px);margin:9px 0}.tb-section-title span{color:#7eb1ff}.sub{",
      "font-size:10px;color:#91a9c5}.row{display:flex;gap:10px;height:275px;margin-bottom:12px}.card{position:relative;isolation:isolate;overflow:hidden;display:flex;flex:1 1 0;min-width:",
      "0;flex-direction:column;justify-content:space-between;padding:14px 11px;border-radius:14px;border:1px solid #75a9e078;background:linear-gradient(145deg,#1b3a5c,#0c1728 75%);box-sha",
      "dow:inset 0 1px 2px #ffffff14;transition:flex .7s cubic-bezier(.22,.75,.22,1),filter .5s,opacity .5s,border-color .4s,box-shadow .4s;cursor:pointer}.card:before{content:\"\";position",
      ":absolute;inset:0;z-index:-1;background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),#9acbff32,transparent 75%);pointer-events:none}.card.active{flex:3.3;border-colo",
      "r:#a3d0ff;box-shadow:0 0 19px #418fe53b}.card.inactive{filter:blur(2px);opacity:.57}.person{display:flex;align-items:center;gap:8px;min-width:0}.avatar{width:34px;height:34px;flex-",
      "shrink:0;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#518dc3,#152b45);border:1px solid #b4d9ff75;font-size:10px}.name{font-size:10px;font-we",
      "ight:bold}.role{font-size:8px;color:#a2bad5;margin-top:4px}.stars{font-size:10px;color:#a3d0ff;margin-top:12px;letter-spacing:1px}.chat{display:flex;flex-direction:column;gap:9px;m",
      "argin-top:14px;min-width:140px;opacity:0;transform:translateY(8px);transition:opacity .35s,transform .4s}.card.active .chat{opacity:1;transform:none;transition-delay:.15s}.bubble{p",
      "adding:9px;border-radius:9px;background:#263a50;color:#e5effa;font-size:9px;line-height:1.5;overflow-wrap:anywhere}.bubble.sent{background:#17483e;align-self:flex-end}.vertical{pos",
      "ition:absolute;bottom:16px;left:50%;transform:translateX(-50%);writing-mode:vertical-rl;rotate:180deg;white-space:nowrap;font-size:9px;font-weight:bold;letter-spacing:1px;color:#dc",
      "ecff;pointer-events:none}.card.active .vertical{opacity:0}.foot{font-size:8px;color:#89a5c6;min-width:140px;opacity:0;margin-top:auto}.card.active .foot{opacity:1}.extra{display:no",
      "ne}.expanded .extra{display:flex;animation:reveal .5s ease both}.bottom{display:flex;align-items:center;justify-content:space-between;margin-top:8px;min-height:30px}.count{font-siz",
      "e:9px;color:#819bb8}.more{padding:7px 12px;border-radius:7px;background:linear-gradient(110deg,#142b46,#193957);border:1px solid #426b91;color:#dceeff;font-size:8px;font-weight:bol",
      "d;letter-spacing:.5px;box-shadow:0 0 5px #347bc612;transition:background .3s,border-color .3s,box-shadow .3s}.more:hover{border-color:#719bc3;box-shadow:0 0 8px #438de933;backgroun",
      "d:#1b4267}.phone{display:none;max-width:440px;margin:auto}.phone .row{height:220px;gap:8px}.phone .card{padding:11px 9px;border-radius:13px}.phone .card.active{flex:2.2;border-colo",
      "r:#a3d0ff;box-shadow:0 0 17px #418fe52b}.phone .card.inactive{filter:blur(1.5px);opacity:.57}.phone .person{gap:6px}.phone .avatar{width:28px;height:28px;font-size:9px}.phone .name",
      "{font-size:9px;line-height:1.3}.phone .role{font-size:7px}.phone .stars{font-size:9px;margin-top:9px}.phone .chat{min-width:112px;margin-top:9px;gap:7px}.phone .bubble{font-size:8p",
      "x;padding:8px}.phone .foot{font-size:7px;min-width:0;padding-top:7px;white-space:nowrap;opacity:1}.phone .extra{display:none}.phone.expanded .extra{display:flex;animation:reveal .5",
      "s ease both}.hint{text-align:center;font-size:8px;color:#819bb8;margin-top:10px}@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}@m",
      "edia(max-width:650px){:host{padding:12px 6px}.desktop{display:none}.phone{display:block}.heading{margin-bottom:17px}}@media(min-width:651px){.desktop{display:block}.phone{display:n",
      "one}}@media(max-width:350px){.phone .row{gap:6px;height:210px}.phone .card{padding:9px 7px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!importa",
      "nt}}\n\n:host{display:block;position:relative;min-width:0;max-width:100%;margin:0;padding:0;background:transparent;color:var(--text,#edf0f7);font-family:inherit;font-size:15px;line-h",
      "eight:1.5;isolation:isolate}button{font-family:inherit}a{color:#a7c9ff}.tb-section-main{width:100%;max-width:1150px;margin:auto;padding:70px 32px}.tb-section-title{font-size:clamp(",
      "30px,3.6vw,46px);font-weight:500;letter-spacing:-.035em;line-height:1.2;text-wrap:balance}header p{font-size:15px;line-height:1.85;color:var(--muted,#adb7c9);max-width:740px;margin",
      ":18px auto 0}header{margin-bottom:36px}img{max-width:100%}button:focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:2px solid #a7c9ff;outline-offset:4px}.card,.chart,.s",
      "ignal,.floating,.panel{border-color:rgba(167,217,255,.2);background:linear-gradient(145deg,rgba(11,28,53,.94),rgba(6,17,33,.97))}.count{position:absolute;bottom:16px;right:32px}.no",
      "te{line-height:1.7}.modes{display:none}@media(max-width:650px){.tb-section-main{padding:46px 20px}.tb-section-title{font-size:28px;letter-spacing:-.025em}header p{font-size:14px}.r",
      "ings{max-width:none}.dashboard{min-width:0}.scene{max-width:100%}}\n.tb-section-title span{color:var(--blue,#3781fc)}\n#app{max-width:1150px}.heading .sub{font-size:13px}.name{font-s",
      "ize:13px}.role{font-size:10px}.bubble{font-size:12px}.foot,.vertical,.count{font-size:10px}.chat{min-width:0}.row{height:310px}.bottom .count{position:static}.more{font-size:11px;m",
      "in-height:40px;padding:10px 16px}.card.inactive{filter:none;opacity:.6}.card{outline-offset:3px}.phone .bubble{font-size:11px}.phone .row{height:285px}.phone .chat{min-width:0}.pho",
      "ne .name{font-size:11px}.phone .role{font-size:9px}.phone .foot{font-size:8px;white-space:normal}.hint{font-size:10px}@media(max-width:350px){.phone .row{height:300px}.phone .bubbl",
      "e{font-size:10px}}\n.card{background:linear-gradient(145deg,#0c203d,#071527);border-color:rgba(126,177,255,.22)}.card.active,.phone .card.active{background:linear-gradient(145deg,#1",
      "2345b,#08192e);border-color:rgba(55,129,252,.65);box-shadow:0 0 18px rgba(55,129,252,.12)}.card::before{background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),rgba(",
      "55,129,252,.15),transparent 75%)}.avatar{background:linear-gradient(145deg,#2b65b3,#142a4a);border-color:rgba(126,177,255,.32)}.stars{color:#7eb1ff}.bubble{background:#142b48;color",
      ":#d7e4f6}.bubble.sent{background:#194e8e}.more{background:linear-gradient(120deg,#3781fc,#1951fc);border-color:rgba(128,179,255,.5);color:#fff}.more:hover{background:linear-gradien",
      "t(120deg,#4b91ff,#2963ff)}\n.card{background:linear-gradient(145deg,#0b1c35,#061121);border-color:rgba(167,217,255,.2)}.card.active,.phone .card.active{background:linear-gradient(13",
      "5deg,#103163,#061121);border-color:rgba(55,129,252,.65)}.avatar{background:linear-gradient(120deg,var(--blue,#3781fc),#1951fc);border-color:rgba(55,129,252,.5)}.stars{color:var(--b",
      "lue,#3781fc)}.bubble{background:#10243e;border:1px solid rgba(55,129,252,.12)}.bubble.sent{background:rgba(55,129,252,.22);border-color:rgba(55,129,252,.3)}\n/* Eight-item feedback ",
      "entrance: 100ms steps, only when each card scrolls into view. */\n.tb-feedback-entrance .card{--tb-feedback-rest-opacity:1}\n.tb-feedback-entrance .card.inactive{--tb-feedback-rest-o",
      "pacity:.6}\n.tb-feedback-entrance .phone .card.inactive{--tb-feedback-rest-opacity:.57}\n.tb-feedback-entrance .card.tb-feedback-pending{opacity:0;visibility:hidden;transform:transla",
      "teY(12px);pointer-events:none}\n.tb-feedback-entrance .card.tb-feedback-entering{\n animation:tb-feedback-list-in .72s cubic-bezier(.22,1,.36,1) var(--tb-feedback-delay,0ms) both;\n p",
      "ointer-events:none;\n}\n.tb-feedback-entrance .extra{animation:none}\n@keyframes tb-feedback-list-in{\n from{opacity:0;transform:translateY(12px)}\n to{opacity:var(--tb-feedback-rest-op",
      "acity,1);transform:translateY(0)}\n}\n@media(prefers-reduced-motion:reduce){\n .tb-feedback-entrance .card.tb-feedback-pending,.tb-feedback-entrance .card.tb-feedback-entering{\n  opac",
      "ity:var(--tb-feedback-rest-opacity,1);visibility:visible;transform:none;animation:none;pointer-events:auto;\n }\n}\n\n header.tb-section-intro{text-align:center;max-width:860px;margin:",
      "0 auto 46px}\n header.tb-section-intro .tb-section-eyebrow{display:inline-flex;align-items:center;justify-content:center;padding:8px 20px;margin:0 auto 22px;border:1px solid rgba(21",
      "0,227,255,.1);border-radius:999px;background:rgba(180,204,240,.045);color:#99a8bf;font-size:11px;font-weight:500;line-height:1.4;letter-spacing:.14em;-webkit-backdrop-filter:blur(1",
      "6px);backdrop-filter:blur(16px)}\n header.tb-section-intro .tb-section-title{margin:0 auto 16px;color:#f4f6fb;font-size:clamp(28px,3.6vw,44px);font-weight:600;line-height:1.2;letter",
      "-spacing:-.035em;text-wrap:balance}\n header.tb-section-intro p{max-width:65ch;margin:0 auto;color:#aeb9cc;font-size:15px;line-height:1.75;text-align:center}\n :host([lang=ar]) heade",
      "r.tb-section-intro{direction:rtl;text-align:center}\n :host([lang=ar]) header.tb-section-intro .tb-section-eyebrow,:host([lang=ar]) header.tb-section-intro .tb-section-title{letter-",
      "spacing:0}\n :host([lang=ar]) header.tb-section-intro .tb-section-title{line-height:1.4}\n @media(max-width:650px){header.tb-section-intro{margin-bottom:32px}header.tb-section-intro ",
      ".tb-section-eyebrow{font-size:10px;padding:7px 16px;margin-bottom:18px}header.tb-section-intro .tb-section-title{font-size:28px}header.tb-section-intro p{font-size:14px;max-width:3",
      "4ch}}\n \n@keyframes reveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}\n:host(.tb-offscreen) *,:host(.tb-offscreen) *::before,:host(.tb-offscreen",
      ") *::after{animation-play-state:paused!important}\n\n:host{font-family:var(--tb-font-en,Plus Jakarta Sans,sans-serif)}:host([lang=ar]){font-family:var(--tb-font-ar,Cairo,sans-serif)}",
      "\n/* Synchronize mobile feedback expansion and content transitions. */\n@media(max-width:650px){\n #phone .card{contain:layout style;transition:flex .4s cubic-bezier(.22,1,.36,1),opac",
      "ity .3s ease-out;touch-action:pan-y;-webkit-tap-highlight-color:transparent}\n #phone .card .chat{transition:opacity .22s ease-out,transform .3s cubic-bezier(.22,1,.36,1);transition",
      "-delay:0s}\n #phone .card.active .chat{transition-delay:0s}\n #phone .card .foot{transition:opacity .22s ease-out}\n}\n@media(prefers-reduced-motion:reduce){#phone .card,#phone .card .",
      "chat,#phone .card .foot{transition:none!important}}\n\n/* Show more responds immediately without the initial stagger delay. */\n#desktop.expanded .row.extra,#phone.expanded .row.extra",
      "{animation:none}\n#desktop .bottom,#phone .bottom{justify-content:flex-end}\n"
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
const copy={'TRADING BOOST SIGNAL':'إشارة تريدينغ بوست','now':'الآن','Entry':'الدخول','Stop Loss':'وقف الخسارة','Target 1':'الهدف الأول','Target 2':'الهدف الثاني','Total Pips:':'مجموع النقاط:','Market Structure':'هيكل السوق','Bearish Scenario':'سيناريو هبوطي','Bullish Scenario':'سيناريو صعودي','Illustrative · Not live':'توضيحي · غير مباشر','DEMO':'تجريبي','BUY':'شراء','SELL':'بيع','ENTRY':'الدخول','STOP':'وقف الخسارة','TP1':'الهدف 1','TP2':'الهدف 2'};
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
const sec=time%8,open=(1-Math.cos(Math.PI*cl((sec-.56)/1.26)))/2,leave=e((sec-7.60)/.4),arrive=e(sec/.43),chart=e((sec-1.62)/.58);
const phase=sec*Math.PI/2,cardFloat=(m?3:5)*Math.sin(phase),chartFloat=(m?3:5)*Math.sin(phase-(m?.55:1.15));
let pos=1+13*cl((sec-2.24)/4.65),j=Math.min(13,Math.floor(pos)),u=pos-j;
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
if(n===j){line(left,cy,right-pw,cy,"#e1f2ff",1.3,.93,"5 4");box(right-pw,cy-ph/2,pw,ph,5,c);txt(right-pw/2,cy+(m?4:5),pr(b),m?13:16,"#060e1a",750,"middle");dot(x,y(b),5+5*(t*1.4%1),c,.23);dot(x,y(b),3.2,'#e1f7ff')}}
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
dot(chip+14,yy,4+6*(sec%1),accent,.35*(1-sec%1));dot(chip+14,yy,3.4,accent);
txt(chip+46,yy+5,sell?'SELL':'BUY',15,accent,700,'middle');
s+='</g>';
const reveal=(d)=>{let a=e((sec-d)/.35);group(0,(1-a)*6,a)};
let labels=['Entry','Stop Loss','Target 1','Target 2'];
[0,-10,22.8,48.2].forEach((v,i)=>{
let yy=(m?99:165)+i*(m?28:42),hit=(i===2&&hit1)||(i===3&&hit2);
reveal(1.17+i*.068);txt(p,yy,labels[i],m?16:22,ink);txt(r,yy,pr(v),m?17:22,hit?green:ink,700,'end');s+='</g>'});
const total=Math.round(((hit1?22.8:0)+(hit2?48.2:0))*10),ty=m?220:355;
reveal(1.51);line(p,ty-(m?26:38),r,ty-(m?26:38),"#334961");
txt(p,ty,"Total Pips:",m?16:21,ink,600);txt(r,ty,(total?"+":"")+total,m?18:23,total?green:soft,700,"end");
s+='</g>';reveal(1.64);let by=m?231:379;
box(p,by,w-2*p,m?67:92,10,'none','#293b55');
txt(p+15,by+(m?24:37),'Market Structure',m?14:19);
txt(p+15,by+(m?49:68),sell?'Bearish Scenario':'Bullish Scenario',m?16:20,ink,700);
txt(p,h-(m?16:34),'Illustrative · Not live',m?13:17,soft);
return s+'</g></g></g></svg>'}


const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let paused=reduced.matches,clock=paused?7:0,last=performance.now(),visible=!('IntersectionObserver'in window),userPaused=false;
const paint=()=>{art.innerHTML=draw(clock,matchMedia('(max-width:650px)').matches);root.setAttribute('aria-pressed',String(paused));root.setAttribute('aria-label',arabic?'إيقاف أو استئناف المحاكاة التوضيحية':'Pause or resume illustrative simulation');root.removeAttribute('title')};
function run(now){if(!paused&&visible&&!window.TB_SCROLL_ACTIVE){if(now-last>=24){clock=(clock+Math.min(now-last,100)/1000)%16;last=now;paint()}}else last=now;requestAnimationFrame(run)}
root.onclick=()=>{if(reduced.matches)return;userPaused=!userPaused;paused=userPaused;last=performance.now();paint()};
root.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();root.click()}};
if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);last=performance.now()},{threshold:.05}).observe(root);
reduced.addEventListener('change',event=>{paused=event.matches||userPaused;if(event.matches)clock=7;last=performance.now();paint()});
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

const data=[['Gold Market Expertise','Specialized knowledge and dedicated focus on XAUUSD.','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/>','XAUUSD Focus','Dedicated market expertise','Market insights','Gold Market'],['Analysis Before Action','Understand the reasoning behind every trading opportunity.','<path d="M3 3v18h18M6 16l5-6 4 3 6-9M16 4h5v5"/>','Market Intelligence','Research before decisions','Research & analysis','Market Intelligence'],['Transparent Performance','Real monthly results with access to original reports.','<path d="M12 2l9 4v6q0 6-9 10Q3 18 3 12V6l9-4ZM8 12l3 3 5-6"/>','Risk Management','Clarity before every setup','Risk awareness','Risk Defined.'],['Personalized Guidance','Direct support tailored to your trading journey.','<path d="M3 13v-2a9 9 0 0118 0v2M3 13h4v6H5q-2 0-2-2v-4ZM21 13h-4v6h2q2 0 2-2v-4ZM17 19q0 3-5 3"/>','Personal Guidance','Learn. Understand. Improve.','Academy support','Stay Connected.']];
function chart(){let p=[4121,4124,4122,4127,4130,4125,4124,4128,4133,4131,4137,4142,4138,4136,4141,4140,4148,4152,4147,4143,4146,4151,4156,4153,4158,4162],y=n=>145-(n-4110)*2.25;return `<div style="background:#0c111c;border:1px solid #253246;border-radius:7px;overflow:hidden"><div style="padding:7px 6px;font-size:9px;display:flex;justify-content:space-between"><b>XAUUSD</b><span style="color:#93a6bf">1H · USD</span></div><div style="font-size:7px;color:#26a69a;padding:0 6px">4,162.00 &nbsp; +0.96%</div><svg viewBox="0 0 166 185" width="100%">${[4110,4125,4140,4155,4170].map(n=>`<path d="M0 ${y(n)}H130" stroke="#253143" stroke-width=".5"/><text x="133" y="${y(n)+2}" fill="#8494ac" font-size="6">${n}</text>`).join('')}${[25,50,75,100,125].map(x=>`<path d="M${x} 0V170" stroke="#253143" stroke-width=".5"/>`).join('')}${p.slice(1).map((c,i)=>{let o=p[i],x=5+i*4.9,col=c>=o?'#26a69a':'#ef5350',h=3+(i*13%17);return `<g class="candle" style="animation-delay:${i*.035}s"><path d="M${x} ${y(Math.max(o,c)+2+i%3)}V${y(Math.min(o,c)-2-i%3)}" stroke="${col}" stroke-width=".8"/><rect x="${x-1.55}" y="${Math.min(y(o),y(c))}" width="3.1" height="${Math.max(1.4,Math.abs(y(o)-y(c)))}" fill="${col}"/></g><rect x="${x-1.55}" y="${170-h}" width="3.1" height="${h}" fill="${col}" opacity=".4"/>`}).join('')}<path d="M0 ${y(4162)}H130" stroke="#26a69a" stroke-dasharray="2 2" stroke-width=".7"/><rect x="130" y="${y(4162)-5}" width="36" height="10" fill="#16877f"/><text x="148" y="${y(4162)+2}" text-anchor="middle" fill="white" font-size="6">4162.00</text><g fill="#8494ac" font-size="6"><text x="4" y="181">08:00</text><text x="47" y="181">12:00</text><text x="92" y="181">16:00</text></g></svg></div>`}
function analysis(){return `<div class="panel" style="text-align:center"><svg viewBox="0 0 140 60" width="100%"><g fill="none" stroke="#38577f" stroke-width=".6"><path d="M10 8H130V52H10ZM10 23H130M10 38H130M40 8V52M70 8V52M100 8V52"/><circle cx="70" cy="30" r="22"/><circle cx="70" cy="30" r="12"/></g><g fill="#69aaff"><circle cx="44" cy="25" r="2"/><circle cx="86" cy="42" r="3"/><circle cx="104" cy="19" r="2"/></g><path class="scan" d="M10 8H130" stroke="#69aaff" stroke-width="1.5"/></svg><div style="font-size:8px;color:#8abaff">MARKET RESEARCH</div></div>${[['01','Market Context','USD · CPI · Fed policy'],['02','Technical Levels','Example: 4,125 / 4,165'],['03','Confirmation','Structure · candle close']].map((a,i)=>`<div class="panel reveal" style="display:flex;gap:7px;align-items:center;animation-delay:${.2+i*.18}s"><span style="font-size:10px;color:#69aaff">${a[0]}</span><div><b style="font-size:9px">${a[1]}</b><div style="font-size:7px;color:#9cb0ce;margin-top:3px">${a[2]}</div></div></div>`).join('')}`}
function risk(){return `<div style="text-align:center"><svg viewBox="0 0 120 88" width="95"><path class="shield" d="M60 7L88 19V44Q88 65 60 80Q32 65 32 44V19Z" fill="#183254" stroke="#78b2ff" stroke-width="1.7"/><path class="shield" d="M47 43L56 52L74 33" fill="none" stroke="#9dcbff" stroke-width="3" stroke-linecap="round"/></svg><div style="font-size:10px;color:#b4d4ff;margin-bottom:10px">Risk comes first.</div></div><div class="panel"><div style="font-size:8px;color:#8da5c6">EXAMPLE: $1,000 ACCOUNT · $10 RISK</div><div style="display:flex;justify-content:space-between;margin:7px 0;font-size:10px"><span style="color:#ef858a">1R Risk</span><span style="color:#62d6aa">2R Target</span></div><div style="display:flex;gap:3px;height:6px"><div class="riskbar" style="width:33%;background:#e56b78;border-radius:3px"></div><div class="riskbar" style="width:67%;background:#39b68a;border-radius:3px"></div></div></div>${['Define your stop-loss','Understand potential losses','No guaranteed returns'].map((s,i)=>`<div class="reveal" style="font-size:8px;padding:6px 3px;color:#a9bdd8;animation-delay:${.4+i*.13}s">✓ &nbsp;${s}</div>`).join('')}`}
function chat(){return `<div class="wa"><div style="background:#202c33;padding:7px;font-size:10px">‹ &nbsp; WhatsApp-style support &nbsp; ⋮</div><div style="text-align:center;font-size:7px;color:#aab9bd;margin:7px">Today · Demo chat</div><div class="bubble out" style="animation-delay:0s">How do I identify support on gold?<small>10:24 <span style="color:#53bdeb">✓✓</span></small></div><div class="bubble in" style="animation-delay:.35s">Start with previous session lows and price reactions.<small>10:25</small></div><div class="bubble out" style="animation-delay:.7s">Should I enter immediately?<small>10:26 <span style="color:#53bdeb">✓✓</span></small></div><div class="bubble in" style="animation-delay:1.1s">Look for confirmation and define risk first.<small>10:26</small></div><div class="typing"><span></span><span style="animation-delay:.2s"></span><span style="animation-delay:.4s"></span></div><div style="background:#202c33;border-radius:15px;padding:6px;color:#8696a0;font-size:8px">☺ &nbsp; Message &nbsp; ◉</div></div>`}
const $=id=>document.getElementById(id),cards=$('cards'),dots=$('dots'),mobile=()=>matchMedia('(max-width:650px)').matches;cards.innerHTML=data.map(d=>`<button class="card"><div class="ic"><svg viewBox="0 0 24 24">${d[2]}</svg></div><div><h3>${d[0]}</h3><p>${d[1]}</p></div><span class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg></span></button>`).join('');dots.innerHTML=data.map(d=>`<button class="dot" aria-label="Select ${d[0]}"><span></span></button>`).join('');let active=-1,locked=false,timer,unlock;function show(i,move=true){restartAuto();if(i!==active){active=i;let d=data[i];[cards,dots].forEach(parent=>[...parent.children].forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-pressed',String(j===i))}));$('status').textContent=d[5];$('screen').innerHTML=`<div class="screen"><h2>${d[6]}</h2>${[chart,analysis,risk,chat][i]()}<div class="note">${i===0?'Simulated data · Not live':'Illustrative content'}</div></div>`;$('device').style.transform=`rotateY(${[-12,8,-8,0][i]}deg) rotateZ(${[-6,3,-3,5][i]}deg)`;$('floating').innerHTML=`<div class="floating"><div style="display:flex;align-items:center;gap:7px"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#86b8ff" stroke-width="1.5">${d[2]}</svg><b style="font-size:10px">${d[3]}</b></div><div style="font-size:9px;color:#a7bbda;line-height:1.5;margin-top:6px">${d[4]}</div></div>`}if(mobile()&&move){locked=true;clearTimeout(unlock);cards.scrollTo({left:cards.children[i].offsetLeft-cards.children[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});unlock=setTimeout(()=>locked=false,650)}}[...cards.children].forEach((e,i)=>{e.onclick=()=>show(i);e.onpointermove=ev=>{let r=e.getBoundingClientRect();e.style.setProperty('--mx',(ev.clientX-r.left)+'px');e.style.setProperty('--my',(ev.clientY-r.top)+'px')}});[...dots.children].forEach((e,i)=>e.onclick=()=>show(i));cards.addEventListener('scroll',()=>{if(!mobile()||locked)return;clearTimeout(timer);timer=setTimeout(()=>{if(locked)return;let ds=[...cards.children].map(e=>Math.abs(e.offsetLeft-cards.children[0].offsetLeft-cards.scrollLeft));show(ds.indexOf(Math.min(...ds)),false)},90)},{passive:true});cards.addEventListener('touchstart',()=>{locked=false;clearTimeout(unlock)},{passive:true});let autoTimer,demoVisible=!('IntersectionObserver'in window);const reduced=matchMedia('(prefers-reduced-motion: reduce)');function restartAuto(){clearTimeout(autoTimer);if(!document.hidden&&!reduced.matches&&demoVisible)autoTimer=setTimeout(()=>{if(window.TB_SCROLL_ACTIVE){restartAuto();return;}show((active+1)%data.length)},3000)}document.addEventListener('visibilitychange',restartAuto);reduced.addEventListener('change',restartAuto);if('IntersectionObserver'in window)new IntersectionObserver(entries=>{demoVisible=entries.some(entry=>entry.isIntersecting);restartAuto()},{rootMargin:'100px 0px'}).observe(document.querySelector('.scene'));show(0);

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

const photos=["assets/reports/signal-report-1.webp", "assets/reports/signal-report-2.webp", "assets/reports/signal-report-3.webp", "assets/reports/signal-report-4.webp", "assets/reports/signal-report-5.webp", "assets/reports/signal-report-6.webp", "assets/reports/signal-report-7.webp"];
document.getElementById("openReport").onclick=()=>{window.open(photos[data[active].sourceIndex],"_blank","noopener")};
},
function(sectionDocument, listen, timeout, clearTimer, animationFrame, cancelFrame, observe, media){
const document=sectionDocument,addEventListener=listen,setTimeout=timeout,clearTimeout=clearTimer,requestAnimationFrame=animationFrame,cancelAnimationFrame=cancelFrame,IntersectionObserver=observe,matchMedia=media;

(()=>{
const data=[['Market Analysis','The market analysis is clear and easy to follow.','Thank you for your feedback!'],['Trading Guidance','I appreciate the structured explanations.','Glad to have you with us!'],['Community Support','The team is approachable and helpful.','We appreciate your trust!'],['Trading Journey','A valuable learning experience.','Keep learning and growing!'],['Market Insights','I enjoy the detailed market context.','Thanks for sharing!'],['Member Experience','The communication is clear and helpful.','We appreciate your support!'],['Learning Journey','The explanations help me understand the market.','Happy to hear that!'],['Trading Community','A welcoming place to exchange ideas.','Thank you for being here!']];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function card(i,m){let[n,a,b]=data[i],k=String(i+1).padStart(2,'0');return `<article class="card ${m?'pcard':''}" data-i="${i}"><div><div class="person"><div class="avatar">${k}</div><div><div class="name">${esc(n)}</div><div class="role">Community Member</div></div></div><div class="stars">★★★★★</div><div class="chat"><div class="bubble">${esc(a)}</div><div class="bubble sent">${esc(b)}</div></div></div><div class="${m?'foot':'vertical'}">${m?'EXPERIENCE':esc(n.toUpperCase())} · ${k}</div>${m?'':`<div class="foot">CLIENT EXPERIENCE · ${k}</div>`}</article>`}
function fill(id,ids,m){document.getElementById(id).innerHTML=ids.map(i=>card(i,m)).join('')}
fill('d1',[0,1,2,3],false);fill('d2',[4,5,6,7],false);fill('p1',[0,1],true);fill('p2',[2,3],true);fill('p3',[4,5],true);fill('p4',[6,7],true);
const ds=[...document.querySelectorAll('#desktop .card')],ps=[...document.querySelectorAll('#phone .card')];let da=0,pa=0,de=false,pe=false,dt,pt,dh=null,ph=null,dp=0,pp=0,visible=true;
function draw(cards,i){cards.forEach(c=>{c.setAttribute('aria-pressed',String(+c.dataset.i===i));let a=+c.dataset.i;c.classList.toggle('active',a===i);c.classList.toggle('inactive',a!==i)})}
function schedule(mode){let d=mode==='d',timer=d?dt:pt,hover=d?dh:ph,pause=d?dp:pp;clearTimeout(timer);if((d&&matchMedia('(max-width:650px)').matches)||(!d&&!matchMedia('(max-width:650px)').matches))return;if(document.hidden||!visible||hover!==null||matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setTimeout(()=>{if(d){da=(da+1)%(de?8:4);draw(ds,da)}else{pa=(pa+1)%(pe?8:4);draw(ps,pa)}schedule(mode)},Math.max(4000,pause-Date.now()));if(d)dt=timer;else pt=timer}
function choose(mode,i){if(mode==='d'){da=i;dp=Date.now()+8000;draw(ds,da)}else{pa=i;pp=Date.now()+8000;draw(ps,pa)}document.getElementById('hint').textContent='PAUSED TO READ · RESUMES AUTOMATICALLY';schedule(mode)}
ds.forEach(c=>{let i=+c.dataset.i;c.onclick=()=>choose('d',i);c.onpointerenter=e=>{if(e.pointerType==='mouse'){dh=i;da=i;draw(ds,da);schedule('d')}};c.onpointerleave=e=>{if(e.pointerType==='mouse'){dh=null;schedule('d')}}});
ps.forEach(c=>{let i=+c.dataset.i;c.onclick=()=>choose('p',i);c.onpointerenter=e=>{if(e.pointerType==='mouse'){ph=i;pa=i;draw(ps,pa);schedule('p')}};c.onpointerleave=e=>{if(e.pointerType==='mouse'){ph=null;schedule('p')}}});
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;let c=e.target.closest('.card');if(!c)return;let b=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-b.left+'px');c.style.setProperty('--my',e.clientY-b.top+'px')});
function expand(d){
 // Explicit expansion is immediate; viewport entrance delays apply only to initial cards.
 for(const card of (d?ds:ps))if(Number(card.dataset.i)>=4){
  card.dataset.feedbackEntered='true';card.classList.remove('tb-feedback-pending','tb-feedback-entering');card.inert=false;
 }
 if(d){de=!de;document.getElementById('desktop').classList.toggle('expanded',de);document.getElementById('dm').textContent=de?'SHOW LESS ↑':'SHOW MORE ↓';if(!de&&da>3)da=0;draw(ds,da);schedule('d')}else{pe=!pe;document.getElementById('phone').classList.toggle('expanded',pe);document.getElementById('pm').textContent=pe?'SHOW LESS ↑':'SHOW MORE ↓';if(!pe&&pa>3)pa=0;draw(ps,pa);schedule('p')}}
document.getElementById('dm').onclick=()=>expand(true);document.getElementById('pm').onclick=()=>expand(false);
document.addEventListener('visibilitychange',()=>{schedule('d');schedule('p')});matchMedia('(max-width:650px)').addEventListener('change',()=>{schedule('d');schedule('p')});
if('IntersectionObserver'in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;schedule('d');schedule('p')}).observe(document.getElementById('app'));
[...ds,...ps].forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}})});draw(ds,da);draw(ps,pa);schedule('d');schedule('p');

// Run after the existing eight feedback cards are created in each responsive layout.
(() => {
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
 },{threshold:.01,rootMargin:'0px 0px 64px 0px'});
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

})();

}];
class TradingBoostSection extends HTMLElement{
 connectedCallback(){
  if(this._cleanup)return;
  const index=Number(this.getAttribute('section'))-1,template=templates[index];if(!template)return;
  const root=this.shadowRoot||this.attachShadow({mode:'open'});root.innerHTML='<style>'+template.css+glassStyles+'</style>'+template.html;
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
