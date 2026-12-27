(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  var EN = {
    skip: "Skip to content",
    navHow: "How it works", navAi: "Our AI", navSafety: "Safety", navTeam: "Behind Eight", navFaq: "FAQ", navCta: "Join the beta",
    heroEyebrow: "Closed beta · Argentina",
    heroTitle: "Sometimes you just need someone to&nbsp;listen.",
    heroLede: "Eight is an app for eight-minute text conversations with a real person who listens. No advice you didn’t ask for, no followers, nothing to explain.",
    heroCta: "Join the beta", heroSecondary: "How it works",
    tagline: "8 minutes. Someone listens.",
    chatStart: "Conversation started · 8 min",
    chat1: "Today was a long day. I’m not sure where to start.",
    chat2: "No rush, we have time. Start wherever you like.",
    chat3: "I think I just needed to say it out loud. Well, in writing.",
    chat4: "I’m here. I’m listening.",
    composer: "Write a message…",
    unsentKicker: "The message you never sent",
    unsentTitle: "You type it. You delete it. You put the phone down.",
    unsentBody: "It happens more often than it seems: you have something to say, but you don’t want to worry anyone, explain yourself, or hear advice you didn’t ask for.",
    vigName: "Unsent message",
    vigThought: "I don’t want to bother anyone…",
    unsentQuestion: "What if you could talk without having to explain anything?",
    vigSr: "Animation: someone types a message, deletes it and thinks “I don’t want to bother anyone…”.",
    howKicker: "How it works",
    howTitle: "Choose how you want to be today.",
    howBody: "Open Eight, pick an option and in a moment you’re talking. That’s it.",
    howTalkT: "Talk", howTalkS: "I want to be heard",
    howTalkB: "We connect you with someone from the community who chose to listen. You have eight minutes to share whatever you want, however you want.",
    howListenT: "Listen", howListenS: "I want to listen to someone",
    howListenB: "You offer your attention to another person. You don’t need answers: being present and reading with care is enough.",
    howAiT: "AI listener", howAiS: "When you’d rather write to an AI",
    howAiB: "An artificial-intelligence listener built by Eight, with no AI services from other companies. It always introduces itself as AI, never pretends to be a person and never diagnoses.",
    howNote: "Text only: no voice, no video, no photos. The other person only sees your name. Your country and age range, only if you choose.",
    minKicker: "The 8 minutes",
    minTitle: "A short time, designed to feel light.",
    minBody: "Eight minutes is enough to say what’s weighing on you and feel heard. When it ends, it ends: no loose threads, no obligation to come back.",
    minNo1: "No followers.", minNo2: "No judgement.", minNo3: "No strings.",
   
    demoLabel: "See both sides of a talk", demoTalk: "Talk", demoListen: "Listen",
    demoTalkNote: "You talk: eight minutes to say what’s on your mind. Each message is checked before it arrives.",
    demoListenNote: "You listen: eight minutes to be there for someone. Each message is checked before it arrives.",
    recKicker: "Reciprocity",
    recTitle: "Today someone listens to you, tomorrow you listen.",
    recBody: "We all need to be heard sometimes. On Eight, listening goes both ways.",
    rec1T: "A short check-in",
    rec1B: "When it ends, each person shares in a few taps how the conversation felt, right away or up to 7 days later. That helps look after the community.",
    aiKicker: "Our AI",
    aiTitle: "An AI of our own, made to listen.",
    aiBody: "The AI listener doesn’t rely on other companies’ AI services or APIs: it’s an AI we build and train at Eight. It has one goal: to help you get clearer and feel heard. Never to talk you into anything.",
    ai1T: "Made in-house", ai1B: "We develop and train it ourselves, on our own hardware. What you write to it isn’t sent to outside AI companies.",
    ai2T: "Always with limits", ai2B: "It introduces itself as AI and doesn’t diagnose. Every message goes through safety checks before and after the reply, and those checks can’t be switched off.",
    ai4T: "It learns with permission", ai4B: "It improves with what the team teaches it and with conversations from people who have that option turned on, without names or personal details. You can turn it off anytime.",
    rec2T: "“Your people”, only if you both want",
    rec2B: "If you clicked, you can talk again. Only with mutual consent, kept in a private list nobody else sees.",
    rec3T: "Listening well adds up",
    rec3B: "When you listen with care, you earn credits to talk with the AI listener another time.",
    filmKicker: "In 30 seconds", filmTitle: "See what Eight is.",
    filmAlt: "30-second video: someone types a message and deletes it; then opens Eight and talks for eight minutes with a person who listens.",
    teamKicker: "Behind Eight", teamTitle: "How we look after your data and how we moderate.",
    teamBody: "What happens on the other side, plainly: who sees what and how decisions are made.",
    dataTitle: "How we handle your data",
    data1: "Other people only see your name. Your country and age range, only if you choose.",
    data2: "Your email and date of birth are never shown to other people.",
    data3: "Usage metrics never include the content of your messages.",
    data4: "Only the Eight team sees your account data, for safety, moderation and support. It isn’t sold or shared.",
    data5: "You can delete your account from the app whenever you want.",
    data6: "Eight’s AI runs on Eight’s servers: what you write to it isn’t sent to outside AI companies.",
    data7: "With the “Use my conversations to improve Eight’s AI” option on, your conversations can help train it, without names or personal details, and only if everyone in the conversation has it on too. You can change it in Account → Privacy.",
    modTitle: "How we moderate",
    mod1: "Every message goes through an automatic check before it reaches the other person.",
    mod2: "Reports and blocked messages go to a queue the team reviews, oldest first.",
    mod3: "Decisions go from lightest to strongest: dismiss, warn, strike, restrict or suspend. The strongest ones ask for confirmation.",
    mod4: "Buying something in Eight never removes a strike or a sanction.",
    mod5: "Every team action is recorded in an audit log: who did it and when.",
    staffKicker: "For the team", staffTitle: "Are you part of the Eight team?",
    staffBody: "The backoffice is the internal tool to moderate and see how Eight is doing. You sign in only with a staff account (admin or analyst) and two-step verification. The AI section is admin-only.",
    staff1: "Overview: do people feel heard?", staff2: "Moderation: reports and automatic blocks.", staff3: "Users: an account’s profile, by email.", staff4: "Audit: every decision, recorded.",
    staff5: "AI: team rules, a lab to try replies and see which check stepped in, and knowledge material.",
    staff6: "Trainings and models: with limits for the graphics card, and activating a version asks for two-step verification again.",
    staffCta: "Open the backoffice",
    staffAlt: "45-second video with sample data: signing in with two-step verification, the overview, the moderation queue, an account’s profile and the audit log.",
    safeKicker: "Safety",
    safeTitle: "A space that’s genuinely looked after.",
    safeBody: "Eight is not an anonymous random chat. It’s a moderated community with authenticated accounts.",
    safe1T: "Moderated before delivery", safe1B: "Every message is reviewed before it reaches the other person.",
    safe2T: "Report and block", safe2B: "If something feels wrong, you can report or block at any time, right from the conversation.",
    safe3T: "Verified accounts, 18+ only", safe3B: "Everyone has an authenticated account and is an adult.",
    safe4T: "Only what’s needed", safe4B: "The other person only sees your name. Showing your country and age range is optional.",
    isntTitle: "What Eight is not",
    isnt1: "It’s not therapy or a medical device.",
    isnt2: "It’s not an emergency service.",
    isnt3: "It’s not a social network: no followers, no feed, no likes.",
    isnt4: "It’s not a dating app.",
    isntHelp: "In the app’s Help section you can call your country’s emergency services or your important numbers in one tap. If you’re in danger, call emergency services right away.",
    faqKicker: "FAQ",
    faqTitle: "What you might be wondering.",
    q1: "Does Eight replace therapy?",
    a1: "No. Eight is not therapy, not a health service, and nobody will diagnose you. It’s a space to talk and feel heard. If you need professional support, it’s best to see a health professional.",
    q2: "Is it anonymous?",
    a2: "To other people, yes: they only see your name, plus your country and age range only if you choose to show them. But it’s not a random chat without an account: every account is verified and over 18. Eight keeps your account data for safety and moderation; only the Eight team can see it and it never leaves there.",
    q3: "Why eight minutes?",
    a3: "Because it’s long enough to say something that matters, and short enough that starting doesn’t feel like a big deal. A clear limit also looks after the person listening.",
    q4: "What is the AI listener?",
    a4: "It’s an artificial-intelligence listener for when you’d rather write to an AI. It always introduces itself as AI, never pretends to be a person and never diagnoses. It’s Eight’s own AI: we don’t use other companies’ AI services, so what you write to it doesn’t go to them. If there are signs of a crisis, it points you to the Help section. You can use it with credits you earn by listening to others.",
    q5: "What if I’m going through a really hard time?",
    a5: "Eight is not an emergency service and can’t replace professional help. In the app’s Help section you can call your country’s emergency services, or the people you marked as important, in one tap. Eight never alerts anyone on its own. If you’re in danger, call emergency services right away.",
    q6: "When and where can I use it?",
    q7: "What data does Eight keep, and who sees it?", a7: "To use Eight you need an account with your email and date of birth. Only the Eight team uses that data, for safety, moderation and support; it isn’t shown to other people, sold or shared. The details will be in the Privacy Policy (draft, coming soon).",
    q8: "Do you use my conversations to train the AI?",
    a8: "There’s an option for that in Account → Privacy: “Use my conversations to improve Eight’s AI”. You can turn it off anytime. Only conversations where everyone has the option on, and with no crisis situation, are used, and names, phone numbers, IDs, addresses and other personal details are removed first. If you turn it off or delete your account, your conversations leave the training data; anything already used in an earlier training can’t be undone.",
    a6: "Eight is in closed beta, starting in Argentina, in Spanish (English is available too). Follow this page to hear when we open more spots.",
    betaKicker: "Closed beta",
    betaTitle: "Join the beta.",
    betaBody: "We’re opening spots little by little, starting in Argentina. Leave your email and we’ll let you know.",
    emailLabel: "Your email",
    betaBtn: "Join the beta",
    betaFine: "18+ only. This page doesn’t store your email.",
    legal1: "Privacy", legal2: "Terms", legal3: "Community guidelines",
    draft: "(draft — coming soon)",
    footFine: "Eight is not a health or emergency service. App for adults 18+. © 2026 Eight.",
    /* attributes */
    navLabel: "Sections", langLabel: "Language", phoneLabel: "Example of a conversation on Eight",
    dialLabel: "6 minutes and 12 seconds left",
    emailPh: "you@email.com", legalLabel: "Legal documents", brandLabel: "Eight — home"
  };
  var META = {
    es: { title: document.title, desc: "", thanks: "¡Gracias por tu interés! Por ahora la beta es cerrada: no guardamos tu email.", invalid: "Revisá el email: parece que falta algo.",
      typed: "Hola… ¿tenés un minuto? Hoy fue un día raro y no sé" },
    en: { title: "Eight — 8 minutes. Someone listens.", desc: "Eight is an app for eight-minute text conversations with a real person who listens. Moderated, 18+. Closed beta in Argentina.",
      thanks: "Thanks for your interest! The beta is closed for now — we don't store your email.", invalid: "Check your email — something seems to be missing.",
      typed: "Hi… do you have a minute? Today was a strange day and I don’t" }
  };
  var descEl = document.querySelector('meta[name="description"]');
  META.es.desc = descEl ? descEl.getAttribute("content") : "";

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var attrNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-attr]"));
  var ES = {};
  nodes.forEach(function (n) { var k = n.getAttribute("data-i18n"); if (!(k in ES)) ES[k] = n.innerHTML; });
  attrNodes.forEach(function (n) {
    n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":"); if (!(p[1] in ES)) ES[p[1]] = n.getAttribute(p[0]);
    });
  });

  var lang = "es";
  var langHooks = []; // run after every language change, once the new text is in place
  function apply(l) {
    lang = l === "en" ? "en" : "es";
    var dict = lang === "en" ? EN : ES;
    nodes.forEach(function (n) { var k = n.getAttribute("data-i18n"); if (dict[k] != null) n.innerHTML = dict[k]; });
    attrNodes.forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); if (dict[p[1]] != null) n.setAttribute(p[0], dict[p[1]]);
      });
    });
    doc.setAttribute("lang", lang === "en" ? "en" : "es");
    document.title = META[lang].title;
    if (descEl) descEl.setAttribute("content", META[lang].desc);
    var brand = document.querySelector(".nav .brand");
    if (brand) brand.setAttribute("aria-label", lang === "en" ? EN.brandLabel : "Eight — inicio");
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var msg = document.getElementById("betaMsg");
    if (msg && msg.textContent) msg.textContent = msg.classList.contains("is-error") ? META[lang].invalid : META[lang].thanks;
    restartVignette();
    langHooks.slice().forEach(function (fn) { fn(); });
  }

  function stored() { try { return localStorage.getItem("eight-lang"); } catch (e) { return null; } }
  function store(l) { try { localStorage.setItem("eight-lang", l); } catch (e) { /* ignore */ } }

  var qs = null;
  try { qs = new URLSearchParams(location.search).get("lang"); } catch (e) { qs = null; }
  var initial = (qs === "en" || qs === "es") ? qs : (stored() || "es");

  Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
    b.addEventListener("click", function () { var l = b.getAttribute("data-lang"); store(l); changeLang(l); });
  });

  /* Text crossfade between languages. Never on first load; the last click always wins. */
  var wanted = null;
  function changeLang(l) {
    wanted = l;
    if (reduce || !document.startViewTransition) { apply(l); return; }
    var vt = document.startViewTransition(function () { if (wanted !== lang) apply(wanted); });
    fading = vt;
    var over = function () { if (fading === vt) fading = null; };
    // A newer click skips the running fade; that rejection is expected.
    vt.finished.then(over, over);
    [vt.ready, vt.updateCallbackDone].forEach(function (p) { p.catch(function () {}); });
  }
  // While it fades, the browser sends every press to <html>. Cut the fade short and hand the click to what is under it.
  var fading = null, pressed = false;
  document.addEventListener("pointerdown", function () { pressed = !!fading; if (fading) fading.skipTransition(); }, true);
  document.addEventListener("click", function (ev) {
    if (!pressed || ev.target !== doc) return;
    pressed = false;
    var under = document.elementFromPoint(ev.clientX, ev.clientY);
    var control = under && under.closest("a, button, summary, input");
    if (control) { control.focus({ preventScroll: true }); control.click(); }
  }, true);
  requestAnimationFrame(function () { requestAnimationFrame(function () { doc.classList.add("is-ready"); }); });

  /* Sticky nav border */
  var nav = document.querySelector(".nav");
  function onScroll() { if (nav) nav.classList.toggle("is-stuck", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* Scroll work: every read first, then every write, once per frame */
  var scrollJobs = [], scrollQueued = false;
  function runScrollJobs() {
    scrollQueued = false;
    scrollJobs.forEach(function (j) { j.read(); });
    scrollJobs.forEach(function (j) { j.write(); });
  }
  function queueScroll() { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(runScrollJobs); } }
  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", queueScroll);

  /* Current section: a line under its link. A section without a link belongs to the one above;
     before "How it works" and from the beta on there is none. */
  var links = document.querySelector(".nav__links");
  if (links) {
    var line = document.createElement("span");
    line.className = "nav__line"; line.setAttribute("aria-hidden", "true");
    links.appendChild(line);
    var stops = Array.prototype.map.call(links.querySelectorAll("a"), function (a) {
      return { link: a, section: document.querySelector(a.getAttribute("href")) };
    }).filter(function (s) { return s.section; });
    stops.push({ link: null, section: document.getElementById("beta") });
    var current = null, box = null, placed = "";
    scrollJobs.push({
      read: function () {
        var mark = window.innerHeight * 0.4;
        current = null;
        stops.forEach(function (s) { if (s.section.getBoundingClientRect().top <= mark) current = s.link; });
        box = current && current.offsetWidth ? { x: current.offsetLeft, w: current.offsetWidth } : null;
      },
      write: function () {
        stops.forEach(function (s) {
          if (!s.link) return;
          if (s.link === current) s.link.setAttribute("aria-current", "true"); else s.link.removeAttribute("aria-current");
        });
        var next = box ? "translateX(" + box.x + "px) scaleX(" + box.w + ")" : "";
        if (next === placed) return;
        if (box) {
          // Coming from nowhere it fades in at its place instead of sliding from the last one.
          if (!placed) { line.style.transition = "none"; line.style.transform = next; void line.offsetWidth; line.style.transition = ""; }
          line.style.transform = next;
        }
        line.classList.toggle("is-on", !!box);
        placed = next;
      }
    });
    langHooks.push(queueScroll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueScroll);
  }

  /* Hero hills: each layer drifts a little less than the page */
  var hero = document.querySelector(".hero"), heroBg = document.querySelector(".hero__bg");
  if (hero && heroBg && !reduce) {
    var hills = Array.prototype.slice.call(heroBg.querySelectorAll("path")), rates = [0.03, 0.06, 0.1];
    var heroY = 0, unit = 1, lastShift = null;
    scrollJobs.push({
      read: function () {
        heroY = Math.min(Math.max(window.scrollY, 0), hero.offsetTop + hero.offsetHeight);
        // Page px to SVG units; half the travel on phones.
        unit = 520 / (heroBg.getBoundingClientRect().height || 520) * (window.innerWidth <= 640 ? 0.5 : 1);
      },
      write: function () {
        var shift = heroY * unit;
        if (shift === lastShift) return;
        lastShift = shift;
        hills.forEach(function (p, i) { p.style.transform = "translateY(" + (-shift * rates[i]).toFixed(2) + "px)"; });
      }
    });
  }
  queueScroll();

  /* Reveal on scroll. Once an element is in, every trace of the entrance is removed,
     so its own hover transition is the one that counts. */
  function enter(el) {
    var timer;
    function done(ev) {
      if (ev && (ev.target !== el || ev.propertyName !== "transform")) return;
      clearTimeout(timer);
      el.removeEventListener("transitionend", done);
      el.classList.remove("reveal", "is-in");
      el.style.transitionDelay = "";
    }
    el.addEventListener("transitionend", done);
    timer = setTimeout(done, 700 + (parseFloat(el.style.transitionDelay) || 0));
    el.classList.add("is-in");
  }
  var revealTargets = document.querySelectorAll(".sec-head, .card, .step, .features li, .isnt, .faq__list, .beta__copy, .ink, .unsent__copy, .vignette, .team__card, .staff");
  if (hasIO && !reduce) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { ro.unobserve(e.target); enter(e.target); } });
    }, { rootMargin: "0px 0px 10% 0px" });
    Array.prototype.forEach.call(revealTargets, function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (el.matches(".card, .step, .features li") ? (Array.prototype.indexOf.call(el.parentNode.children, el) * 60) : 0) + "ms";
      ro.observe(el);
    });
  }

  /* Phone conversation: messages arrive one by one, once. The hidden state is added here,
     so without JS (or with reduced motion) all four are simply there. */
  var chatBody = document.querySelector(".chat__body");
  if (chatBody && hasIO && !reduce) {
    var bubbles = Array.prototype.slice.call(chatBody.querySelectorAll(".bubble"));
    var typing = document.createElement("span"), waitingFor = null;
    typing.className = "typing"; typing.setAttribute("aria-hidden", "true");
    typing.innerHTML = "<i></i><i></i><i></i>";
    chatBody.appendChild(typing);
    bubbles.forEach(function (b) { b.classList.add("is-waiting"); });
    var placeTyping = function () { if (waitingFor) typing.style.top = waitingFor.offsetTop + "px"; };
    var arrive = function (n) {
      var b = bubbles[n];
      if (!b) { langHooks.splice(langHooks.indexOf(placeTyping), 1); setTimeout(function () { typing.remove(); }, 400); return; }
      var them = b.classList.contains("bubble--them");
      if (them) { waitingFor = b; placeTyping(); typing.classList.add("is-on"); }
      setTimeout(function () {
        waitingFor = null; typing.classList.remove("is-on");
        b.classList.remove("is-waiting");
        setTimeout(function () { arrive(n + 1); }, 400);
      }, them ? 900 : 700);
    };
    langHooks.push(placeTyping);
    var cho = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { cho.disconnect(); arrive(0); }
    }, { threshold: 0.35 });
    cho.observe(document.querySelector(".phone"));
  }

  /* Videos: each section shows only once its file exists (assets/video/…). */
  var BACKOFFICE_URL = ""; // e.g. "https://admin.example.com" when the backoffice is hosted; empty hides the button
  var boBtn = document.querySelector("[data-backoffice]");
  if (boBtn && BACKOFFICE_URL) { boBtn.href = BACKOFFICE_URL; boBtn.rel = "noopener"; boBtn.hidden = false; }
  Array.prototype.forEach.call(document.querySelectorAll("video[data-video]"), function (v) {
    var box = v.closest("[data-video-wrap]") || v.closest("section");
    v.addEventListener("loadedmetadata", function () {
      if (box) box.hidden = false;
      var staff = v.closest(".staff"); if (staff) staff.classList.add("has-video");
      if (v.hasAttribute("data-autoplay") && !reduce && hasIO) {
        var vo = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); } });
        }, { threshold: 0.4 });
        vo.observe(v);
      }
    }, { once: true });
    v.src = v.getAttribute("data-video");
  });

  /* Unsent message vignette */
  var vText = document.getElementById("vigText");
  var vThought = document.getElementById("vigThought");
  var vQ = document.getElementById("vigQuestion");
  var vTimer = null, vVisible = false, vRun = 0;

  function finalVignette() {
    if (vText) vText.textContent = "";
    if (vThought) vThought.classList.add("is-on");
    if (vQ) vQ.classList.add("is-on");
  }
  function restartVignette() {
    clearTimeout(vTimer); vRun++;
    if (reduce || !hasIO) { finalVignette(); return; }
    if (vVisible) playVignette();
  }
  function playVignette() {
    var run = ++vRun, msg = META[lang].typed, i = 0;
    clearTimeout(vTimer);
    vText.textContent = ""; vThought.classList.remove("is-on");
    function step(fn, ms) { vTimer = setTimeout(function () { if (run === vRun) fn(); }, ms); }
    function type() {
      if (i <= msg.length) { vText.textContent = msg.slice(0, i++); step(type, 45 + Math.random() * 70 + (msg.charAt(i - 2) === "…" || msg.charAt(i - 2) === "?" ? 420 : 0)); }
      else step(del, 1300);
    }
    function del() {
      if (i > 0) { vText.textContent = msg.slice(0, --i); step(del, 22); }
      else step(think, 500);
    }
    function think() { vThought.classList.add("is-on"); step(ask, 1400); }
    function ask() { vQ.classList.add("is-on"); step(playVignette, 6500); }
    step(type, 600);
  }
  if (vText && vThought && vQ && hasIO && !reduce) {
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var was = vVisible; vVisible = e.isIntersecting;
        if (vVisible && !was) playVignette();
        if (!vVisible) { clearTimeout(vTimer); vRun++; }
      });
    }, { threshold: 0.35 });
    vo.observe(document.querySelector(".vignette"));
  }

  /* Demo: ocho minutos contados en ocho segundos */
  var talk = document.getElementById("talkDemo");
  if (talk) {
    var MINUTES = 8, MEET = 9, LOOP = 13; // en segundos: fin del reloj, encuentro y vuelta completa
    var talkTime = document.getElementById("talkTime");
    var talkLines = Array.prototype.slice.call(talk.querySelectorAll("[data-at]"));
    var talkRadios = Array.prototype.slice.call(talk.querySelectorAll("[data-set]"));
    var talkTimer = 0, second = 0;
    talk.classList.add("is-js");

    var renderTalk = function () {
      talkTime.textContent = Math.max(0, MINUTES - second) + ":00";
      talk.toggleAttribute("data-running", second > 0 && second <= MINUTES);
      talk.toggleAttribute("data-met", second >= MEET);
      talkLines.forEach(function (l) {
        var at = Number(l.getAttribute("data-at"));
        l.toggleAttribute("data-sent", second >= at);
        l.toggleAttribute("data-checked", second > at);
      });
    };
    var stopTalk = function () { clearInterval(talkTimer); };
    var playTalk = function () {
      stopTalk();
      if (reduce) return;
      talk.setAttribute("data-live", "");
      talkTimer = setInterval(function () { second = (second + 1) % LOOP; renderTalk(); }, 1000);
    };
    // Cambiar de lado empieza la charla de nuevo, desde 8:00.
    var selectSide = function (b, focus) {
      talkRadios.forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); x.tabIndex = x === b ? 0 : -1; });
      if (focus) b.focus();
      var role = b.getAttribute("data-set");
      if (talk.getAttribute("data-role") === role) return;
      talk.setAttribute("data-role", role);
      Array.prototype.forEach.call(talk.querySelectorAll("[data-note]"), function (n) { n.hidden = n.getAttribute("data-note") !== role; });
      if (reduce) return;
      second = 0; renderTalk(); playTalk();
    };
    talkRadios.forEach(function (b, i) {
      b.addEventListener("click", function () { selectSide(b); });
      b.addEventListener("keydown", function (e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        selectSide(talkRadios[(i + step + talkRadios.length) % talkRadios.length], true);
      });
    });
    if (hasIO) {
      new IntersectionObserver(function (entries) {
        if (entries[entries.length - 1].isIntersecting) playTalk(); else stopTalk();
      }).observe(talk);
    }
  }

  /* Questions: the height follows the click and can turn around halfway.
     Enter and Space reach here too: on a <summary> they fire a click. */
  if (!reduce && Element.prototype.animate) {
    Array.prototype.forEach.call(document.querySelectorAll(".faq__list details"), function (d) {
      var summary = d.querySelector("summary"), anim = null;
      summary.addEventListener("click", function (ev) {
        ev.preventDefault();
        var opening = !d.open || d.classList.contains("is-closing");
        var from = d.getBoundingClientRect().height;
        if (anim) { anim.onfinish = null; anim.cancel(); }
        d.classList.toggle("is-closing", !opening);
        if (opening) d.open = true;
        var full = d.getBoundingClientRect().height;
        var to = opening ? full : parseFloat(getComputedStyle(summary).height) + d.offsetHeight - d.clientHeight;
        d.style.overflow = "hidden";
        anim = d.animate({ height: [from + "px", to + "px"] }, { duration: 350, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" });
        anim.onfinish = function () {
          if (!opening) d.open = false;
          d.classList.remove("is-closing");
          d.style.overflow = "";
          anim.cancel(); anim = null;
        };
      });
    });
  }

  /* Beta form: purely local, stores nothing, sends nothing */
  var form = document.getElementById("betaForm");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var input = document.getElementById("email"), msg = document.getElementById("betaMsg");
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
      msg.classList.toggle("is-error", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      msg.textContent = ok ? META[lang].thanks : META[lang].invalid;
      if (!reduce && msg.animate) msg.animate({ opacity: [0, 1] }, { duration: 250, easing: "ease" });
      if (ok) { input.value = ""; } else { input.focus(); }
    });
  }

  /* Side margins: two strangers cross paths, keep each other company along an 8, and go on.
     Decorative. Only from 1360 px, only beside the text column. */
  (function () {
    var main = document.getElementById("main"), heroEl = document.querySelector(".hero");
    var wide = window.matchMedia && window.matchMedia("(min-width: 1360px)");
    if (!main || !heroEl || !wide || !hasIO || !("ResizeObserver" in window)) return;

    var PAIRS = 3, AIR = 20, OUT = 200;       // OUT: hidden strip above and below where pairs recycle
    var MEET = 8, JOIN = 2.4, TRAIL = 8;      // seconds
    var EIGHT_W = 11, EIGHT_H = 30, GAP = 0.9; // half width, half height, distance between the two along the path
    var REACH = 180, LEAN = 6, RING = 1.8;
    var TAU = Math.PI * 2;

    var css = getComputedStyle(doc);
    var COLORS = [css.getPropertyValue("--sage").trim(), css.getPropertyValue("--sand").trim()];
    var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.className = "sides"; canvas.setAttribute("aria-hidden", "true");
    heroEl.insertAdjacentElement("afterend", canvas);

    var W = 0, H = 0, loop = 1, sides = null, quiet = [], mouse = null;
    var raf = 0, last = 0, on = false, seen = false;
    var ro = null, io = null;

    function rand(a, b) { return a + Math.random() * (b - a); }
    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
    function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

    /* ---- setup ---- */
    function circle(i, p) {
      return { i: i, r: rand(5, 8), fx: rand(0.2, 0.8), home: i ? 75 : -75, x: 0, y: 0, a: rand(0, TAU), v: 11,
        t: rand(0, 60), p: rand(0, TAU), glow: 0, lx: 0, ly: 0, ring: -1, heard: false, trail: [], pair: p };
    }
    function settle(p, side) {
      p.state = "alone"; p.t = 0;
      p.two.forEach(function (c) {
        c.x = side.x0 + 12 + c.fx * (side.x1 - side.x0 - 24); c.y = c.home;
        c.glow = 0; c.trail = []; c.ring = -1; c.v = 11;
      });
      if (side.meeting === p) { side.meeting = null; side.rest = rand(4, 8); }
    }
    function build() {
      sides = [0, 1].map(function (s) {
        var side = { x0: 0, x1: 0, meeting: null, rest: rand(2, 5) + s * 4, pairs: [] };
        for (var n = 0; n < PAIRS; n++) {
          var p = { at: (n + 0.35 + s * 0.45) / PAIRS, turn: null, wait: 0 };
          p.two = [circle(0, p), circle(1, p)];
          side.pairs.push(p);
        }
        return side;
      });
    }
    function measure() {
      var mr = main.getBoundingClientRect(), col = document.querySelector("#como > .wrap");
      var cr = col.getBoundingClientRect(), cs = getComputedStyle(col);
      var w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var fresh = !sides, resized = w !== W || h !== H;
      if (fresh) build();
      W = w; H = h; loop = H + OUT * 2;
      sides[0].x0 = 0; sides[0].x1 = cr.left - mr.left + parseFloat(cs.paddingLeft) - AIR;
      sides[1].x0 = cr.right - mr.left - parseFloat(cs.paddingRight) + AIR; sides[1].x1 = W;
      if (fresh || resized) sides.forEach(function (s) { s.pairs.forEach(function (p) { p.turn = null; settle(p, s); }); });
      quiet = ["seguridad", "faq"].map(function (id) {
        var r = document.getElementById(id).getBoundingClientRect();
        return [r.top - mr.top, r.bottom - mr.top];
      });
      if (reduce) queueStill();
    }

    /* ---- where things are ---- */
    // 1 in the open, 0.5 beside Safety and the questions, with a soft edge
    function calm(y) {
      var q = 1;
      quiet.forEach(function (z) { q = Math.min(q, 1 - 0.5 * smooth(Math.min(y - z[0] + 80, z[1] - y + 80) / 80)); });
      return q;
    }
    // Pairs are anchored to the page, not to the window; out of sight they come back at the other end.
    function anchor(p, side, top) {
      var raw = p.at * loop + top + OUT, turn = Math.floor(raw / loop);
      if (p.turn !== turn) { if (p.turn !== null) settle(p, side); p.turn = turn; }
      p.vy = raw - turn * loop - OUT;
      p.free = calm(p.vy - top - 130) === 1 && calm(p.vy - top + 130) === 1;
    }
    function eight(phase, out) { out.x = Math.sin(phase * 2) * EIGHT_W; out.y = -Math.cos(phase) * EIGHT_H; return out; }

    /* ---- movement ---- */
    function drift(c, side, tx, ty, pull, dt) {
      c.t += dt;
      var dx = tx - c.x, dy = ty - c.y, far = clamp((Math.sqrt(dx * dx + dy * dy) - 40) / 40, 0, 1) * 0.8 + pull;
      var wall = Math.max(0, 1 - (c.x - side.x0 - c.r) / 34, 1 - (side.x1 - c.r - c.x) / 34);
      if (wall > 0) { dx = (side.x0 + side.x1) / 2 - c.x; far = Math.max(far, wall * 1.6); }
      var d = Math.atan2(dy, dx) - c.a; d = Math.atan2(Math.sin(d), Math.cos(d));
      var turn = 0.34 * Math.sin(c.t * 0.31 + c.p) + 0.22 * Math.sin(c.t * 0.53 + c.p * 2) + clamp(d, -1, 1) * far;
      c.a += clamp(turn, -0.9, 0.9) * dt;
      c.v += (11 + 3 * Math.sin(c.t * 0.17 + c.p) - c.v) * (1 - Math.exp(-dt * 1.2));
      c.x = clamp(c.x + Math.cos(c.a) * c.v * dt, side.x0 + c.r, side.x1 - c.r);
      c.y = clamp(c.y + Math.sin(c.a) * c.v * dt, -165, 165);
    }
    function homeX(c, side) { return side.x0 + 12 + c.fx * (side.x1 - side.x0 - 24); }

    var e = { x: 0, y: 0 };
    function begin(p, side) {
      var a = p.two[0], b = p.two[1], best = Infinity;
      p.state = "together"; p.t = 0;
      p.cx = clamp((a.x + b.x) / 2, side.x0 + EIGHT_W + 10, side.x1 - EIGHT_W - 10);
      p.cy = (a.y + b.y) / 2;
      // Join the 8 at the point and in the direction that asks for the smallest detour.
      for (var k = 0; k < 48; k++) {
        var ph = (k % 24) / 24 * TAU, dir = k < 24 ? 1 : -1, cost = 0;
        p.two.forEach(function (c) {
          eight(ph + dir * (0.6 * JOIN * TAU / MEET - c.i * GAP), e);
          cost += Math.pow(p.cx + e.x - c.x, 2) + Math.pow(p.cy + e.y - c.y, 2);
        });
        if (cost < best) { best = cost; p.phase = ph; p.dir = dir; }
      }
    }
    function part(p, side) {
      p.state = "alone"; p.two.forEach(function (c) { c.fx = rand(0.2, 0.8); });
      side.meeting = null; side.rest = rand(9, 16);
    }
    function movePair(p, side, dt) {
      var a = p.two[0], b = p.two[1];
      p.t += dt;
      if (p.state !== "alone" && !p.free) part(p, side);
      if (p.state === "nearing") {
        drift(a, side, b.x, b.y, 0.8, dt); drift(b, side, a.x, a.y, 0.8, dt);
        if (Math.hypot(a.x - b.x, a.y - b.y) < 44) begin(p, side);
        else if (p.t > 40) part(p, side);
      } else if (p.state === "together") {
        var w = smooth(p.t / JOIN);
        p.two.forEach(function (c) {
          var ox = c.x, oy = c.y;
          if (w < 1) { c.fxp = c.fxp || { x: c.x, y: c.y }; c.fxp.x += Math.cos(c.a) * c.v * dt * (1 - w); c.fxp.y += Math.sin(c.a) * c.v * dt * (1 - w); }
          eight(p.phase + p.dir * (p.t * TAU / MEET - c.i * GAP), e);
          var tx = p.cx + e.x, ty = p.cy + e.y;
          c.x = w < 1 ? c.fxp.x + (tx - c.fxp.x) * w : tx;
          c.y = w < 1 ? c.fxp.y + (ty - c.fxp.y) * w : ty;
          c.x = clamp(c.x, side.x0 + c.r, side.x1 - c.r);
          // Keep heading and speed, so parting is just carrying on.
          if (w === 1 && dt > 0) { c.a = Math.atan2(c.y - oy, c.x - ox); c.v = Math.hypot(c.x - ox, c.y - oy) / dt; }
          var tail = c.trail[c.trail.length - 1];
          if (!tail || p.t - tail.t > 0.06) c.trail.push({ x: c.x, y: c.y, t: p.t, age: 0, w: w });
        });
        if (p.t >= JOIN + MEET) part(p, side);
      } else {
        p.two.forEach(function (c) { drift(c, side, homeX(c, side), c.home, 0, dt); });
      }
      p.two.forEach(function (c) {
        if (p.state !== "together") c.fxp = null;
        c.glow += ((p.state === "together" ? 1 : 0) - c.glow) * (1 - Math.exp(-dt * 1.1));
        c.trail.forEach(function (q) { q.age += dt; });
        while (c.trail.length && c.trail[0].age > TRAIL) c.trail.shift();
        if (c.ring >= 0) { c.ring += dt; if (c.ring > RING) c.ring = -1; }
      });
    }
    function step(dt, top, from) {
      var near = null, best = REACH;
      sides.forEach(function (side) {
        side.rest -= dt;
        side.pairs.forEach(function (p) { anchor(p, side, top); });
        if (!side.meeting && side.rest <= 0) {
          var ready = side.pairs.filter(function (p) { return p.free && p.vy > from + 90 && p.vy < H - 90; });
          if (ready.length) {
            ready.sort(function (a, b) { return a.wait - b.wait; });
            side.meeting = ready[0]; ready[0].wait++; ready[0].state = "nearing"; ready[0].t = 0;
          }
        }
        side.pairs.forEach(function (p) {
          movePair(p, side, dt);
          p.two.forEach(function (c) {
            c.d = mouse ? Math.hypot(mouse.x - c.x, mouse.y - (p.vy + c.y)) : Infinity;
            if (c.d < best) { best = c.d; near = c; }
            if (c.d > REACH + 20) c.heard = false;
          });
        });
      });
      sides.forEach(function (side) {
        side.pairs.forEach(function (p) {
          p.two.forEach(function (c) {
            var lx = 0, ly = 0, k = 1 - Math.exp(-dt * 2.5);
            if (c === near) {
              var pull = LEAN * smooth((REACH - c.d) / 90) / Math.max(c.d, LEAN);
              lx = (mouse.x - c.x) * pull; ly = (mouse.y - p.vy - c.y) * pull;
              if (!c.heard) { c.heard = true; c.ring = 0; }
            }
            c.lx += (lx - c.lx) * k; c.ly += (ly - c.ly) * k;
          });
        });
      });
    }

    /* ---- drawing ---- */
    function draw(top, bottom, from) {
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.beginPath();
      sides.forEach(function (s) { ctx.rect(s.x0, 0, s.x1 - s.x0, Math.max(0, bottom - from)); });
      ctx.clip();
      ctx.translate(0, -from); // from here on, window coordinates
      sides.forEach(function (side) {
        side.pairs.forEach(function (p) {
          if (p.vy < -OUT || p.vy > H + OUT) return;
          p.two.forEach(function (c) {
            var y = p.vy + c.y + c.ly, x = c.x + c.lx, q = calm(y - top);
            ctx.strokeStyle = ctx.fillStyle = COLORS[c.i];
            ctx.lineWidth = 1.3;
            for (var n = 1; n < c.trail.length; n++) {
              var u = c.trail[n - 1], v = c.trail[n];
              ctx.globalAlpha = 0.6 * q * v.w * smooth(1 - v.age / TRAIL);
              ctx.beginPath(); ctx.moveTo(u.x, p.vy + u.y); ctx.lineTo(v.x, p.vy + v.y); ctx.stroke();
            }
            if (c.ring >= 0) {
              var g = c.ring / RING;
              ctx.globalAlpha = 0.5 * q * (1 - g) * (1 - g);
              ctx.beginPath(); ctx.arc(x, y, c.r + 26 * (1 - Math.pow(1 - g, 3)), 0, TAU); ctx.stroke();
            }
            ctx.globalAlpha = (0.45 + 0.35 * c.glow) * q;
            ctx.beginPath(); ctx.arc(x, y, c.r, 0, TAU); ctx.fill();
          });
        });
      });
      ctx.restore();
      ctx.globalAlpha = 1;
    }
    function frame(now) {
      raf = 0;
      if (!on || !seen) return;
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
      var mr = main.getBoundingClientRect(), from = canvas.getBoundingClientRect().top;
      step(dt, mr.top, from);
      draw(mr.top, mr.bottom, from);
      raf = requestAnimationFrame(frame);
    }
    function wake() { if (on && seen && !reduce && !raf) { last = 0; raf = requestAnimationFrame(frame); } }

    // Reduced motion: a still drawing that only follows the page.
    function queueStill() { if (on && !raf) raf = requestAnimationFrame(still); }
    function still() {
      raf = 0;
      if (!on || !sides) return;
      var mr = main.getBoundingClientRect(), from = canvas.getBoundingClientRect().top;
      sides.forEach(function (side) { side.pairs.forEach(function (p) { anchor(p, side, mr.top); }); });
      draw(mr.top, mr.bottom, from);
    }

    /* ---- on and off ---- */
    function onMove(ev) { mouse = ev.pointerType === "mouse" ? { x: ev.clientX, y: ev.clientY } : null; }
    function onLeave() { mouse = null; }
    function toggle() {
      if (wide.matches === on) return;
      on = wide.matches;
      if (on) {
        ro = new ResizeObserver(measure); ro.observe(main); ro.observe(canvas);
        measure();
        if (reduce) { window.addEventListener("scroll", queueStill, { passive: true }); return; }
        io = new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; wake(); });
        io.observe(canvas);
        main.addEventListener("pointermove", onMove, { passive: true });
        main.addEventListener("pointerleave", onLeave);
      } else {
        ro.disconnect(); if (io) io.disconnect();
        cancelAnimationFrame(raf); raf = 0; seen = false; mouse = null;
        window.removeEventListener("scroll", queueStill);
        main.removeEventListener("pointermove", onMove);
        main.removeEventListener("pointerleave", onLeave);
      }
    }
    langHooks.push(function () { if (on) measure(); });
    if (wide.addEventListener) wide.addEventListener("change", toggle); else wide.addListener(toggle);
    toggle();
  })();

  apply(initial);
})();
