const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const scene = $("#scene");
const VIDEO = "0LyA9dlN_UI";

/* ---------- 插圖（程式畫的） ---------- */
const INK = "#1C2F45";
function boy(mood) {
  const hot = ["cry", "rage"].includes(mood), skin = hot ? "#F6B8A0" : "#F8D2B4";
  const P = (d, w = 5, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const arm = d => P(d, 27, "#2D8F96"), hand = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${skin}"/>`;
  const arms = {
    calm: arm("M118 232 L104 296") + hand(103, 308) + arm("M202 232 L216 296") + hand(217, 308),
    happy: arm("M118 232 L104 296") + hand(103, 308) + arm("M202 232 L240 186") + hand(247, 176),
    tired: arm("M118 232 L78 268 L116 296") + hand(122, 298) + arm("M202 232 L242 268 L204 296") + hand(198, 298),
    upset: arm("M118 234 L108 274 L176 270") + arm("M202 234 L212 276 L146 284") + hand(136, 284),
    cry: arm("M118 232 L74 250 L98 178") + hand(101, 166) + arm("M202 232 L246 250 L222 178") + hand(219, 166),
    rage: arm("M118 232 L70 210 L52 158") + hand(49, 146) + arm("M202 232 L250 210 L268 158") + hand(271, 146),
    run: arm("M118 232 L76 254 L96 286") + hand(103, 292) + arm("M202 232 L248 244 L262 206") + hand(265, 194)
  }[mood];
  const eyes = {
    calm: `<circle cx="136" cy="136" r="6" fill="${INK}"/><circle cx="184" cy="136" r="6" fill="${INK}"/>`,
    happy: P("M127 138 Q136 127 145 138") + P("M175 138 Q184 127 193 138"),
    tired: P("M126 136 L146 136") + P("M174 136 L194 136") + P("M125 121 L144 116", 4) + P("M195 121 L176 116", 4),
    upset: `<circle cx="137" cy="139" r="6" fill="${INK}"/><circle cx="183" cy="139" r="6" fill="${INK}"/>` + P("M124 120 L147 128") + P("M196 120 L173 128"),
    cry: P("M126 132 Q136 143 146 132") + P("M174 132 Q184 143 194 132") + `<path d="M130 146 q-7 22 0 30 q9 -8 4 -30z M190 146 q7 22 0 30 q-9 -8 -4 -30z" fill="#5FB3D9"/>`,
    rage: P("M126 128 L145 137 L126 145") + P("M194 128 L175 137 L194 145"),
    run: `<circle cx="140" cy="136" r="6" fill="${INK}"/><circle cx="188" cy="136" r="6" fill="${INK}"/>`
  }[mood];
  const mouth = {
    calm: P("M146 166 Q160 175 174 166"),
    happy: `<path d="M142 160 Q160 188 178 160z" fill="#A5324A"/>`,
    tired: P("M147 171 Q160 163 173 171"),
    upset: P("M144 173 Q152 162 160 170 T176 169"),
    cry: `<ellipse cx="160" cy="170" rx="17" ry="13" fill="#A5324A"/>`,
    rage: `<ellipse cx="160" cy="168" rx="21" ry="17" fill="#A5324A"/>`,
    run: `<path d="M148 160 Q164 180 180 160z" fill="#A5324A"/>`
  }[mood];
  const legs = mood === "run"
    ? P("M146 318 L120 356 L84 350", 28, "#3B4F68") + P("M176 318 L212 340 L206 384", 28, "#3B4F68")
    : P("M142 318 L140 376", 28, "#3B4F68") + P("M178 318 L180 376", 28, "#3B4F68") + `<path d="M118 384 h36 v-14 h-26z M202 384 h-36 v-14 h26z" fill="${INK}"/>`;
  const extra = mood === "tired" ? `<path d="M222 96 q-11 17 0 22 q11 -5 0 -22z M238 126 q-8 12 0 16 q8 -4 0 -16z" fill="#5FB3D9"/>`
    : mood === "rage" ? P("M76 82 L54 64", 6, "#C9304A") + P("M244 82 L266 64", 6, "#C9304A") + P("M160 34 L160 10", 6, "#C9304A")
    : mood === "run" ? P("M20 220 H58", 5, "#8FA9BA") + P("M8 262 H52", 5, "#8FA9BA") + P("M22 304 H64", 5, "#8FA9BA") : "";
  return `<g>${legs}<path d="M116 226 Q160 200 204 226 L208 326 H112z" fill="#36A3AA"/><path d="M140 212 Q160 232 180 212" fill="none" stroke="#fff" stroke-width="7"/>
    <rect x="147" y="192" width="26" height="24" fill="${skin}"/><circle cx="98" cy="144" r="11" fill="${skin}"/><circle cx="222" cy="144" r="11" fill="${skin}"/>
    <ellipse cx="160" cy="138" rx="62" ry="64" fill="${skin}"/>
    <path d="M96 134 Q90 62 160 60 Q230 62 224 134 Q214 104 196 98 Q178 110 150 98 Q128 112 112 102 Q102 112 96 134z" fill="#33302F"/>
    ${eyes}${mouth}${arms}${extra}</g>`;
}
const ROOMS = {
  class: `<rect width="400" height="400" fill="#D3E2E8"/><rect x="34" y="34" width="332" height="136" fill="#2F6B5E" stroke="#A9835A" stroke-width="9"/><path d="M58 66 h64 M58 88 h42" stroke="#CFE3DA" stroke-width="4" stroke-linecap="round"/><rect y="330" width="400" height="70" fill="#C2A986"/>`,
  hall: `<rect width="400" height="400" fill="#DCE8E4"/><g fill="#A9D3E6" stroke="#fff" stroke-width="9"><rect x="22" y="44" width="104" height="120"/><rect x="148" y="44" width="104" height="120"/><rect x="274" y="44" width="104" height="120"/></g><rect y="196" width="400" height="9" fill="#9DB3AC"/><rect y="330" width="400" height="70" fill="#B9C4C6"/>`,
  quiet: `<rect width="400" height="400" fill="#DFE6EC"/><rect x="252" y="66" width="122" height="190" fill="#C2A986"/><g><rect x="262" y="78" width="14" height="70" fill="#1F7F86"/><rect x="280" y="86" width="16" height="62" fill="#F0B429"/><rect x="300" y="78" width="12" height="70" fill="#C9304A"/><rect x="262" y="168" width="18" height="70" fill="#E77A2F"/><rect x="284" y="176" width="12" height="62" fill="#4C6178"/></g><rect y="330" width="400" height="70" fill="#A8BFC6"/><ellipse cx="66" cy="342" rx="62" ry="34" fill="#F0B429"/>`,
  none: ""
};
const picture = (mood, room = "none") => `<svg viewBox="0 0 400 400" role="img" aria-label="小暄的插圖">${ROOMS[room]}<g transform="translate(34 4)">${boy(mood)}</g></svg>`;

const levelOf = t => t >= 2.5 ? 3 : t >= 1.6 ? 2 : t >= .75 ? 1 : 0;
const COLOR = ["#1F7F86", "#F0B429", "#E77A2F", "#C9304A"];
function thermo(t) {
  const m = mercury(t);
  return `<div class="thermo"><svg viewBox="0 0 120 380" aria-hidden="true">
    <rect x="22" y="12" width="40" height="300" rx="20" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <circle cx="42" cy="330" r="36" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <circle class="bulb" cx="42" cy="330" r="27" fill="${m.c}"/>
    <rect class="merc" x="32" width="20" rx="10" y="${m.y}" height="${m.h}" fill="${m.c}"/>
    <g stroke="${INK}" stroke-width="4" stroke-linecap="round"><path d="M70 210H84M70 130H84M70 50H84"/></g>
    <g font-family="Huninn, Microsoft JhengHei, sans-serif" font-size="30" fill="${INK}"><text x="92" y="221">1</text><text x="92" y="141">2</text><text x="92" y="61">3</text></g>
  </svg><strong role="status">${m.label}</strong></div>`;
}
function mercury(t) {
  const y = 290 - t * 80, l = levelOf(t);
  return { y, h: 330 - y, c: COLOR[l], label: l ? "第 " + l + " 級" : "平靜" };
}
function setTemp(t) {
  const m = mercury(t), r = $(".merc");
  if (!r) return;
  r.setAttribute("y", m.y); r.setAttribute("height", m.h); r.setAttribute("fill", m.c);
  r.style.y = m.y + "px"; r.style.height = m.h + "px";
  $(".bulb").setAttribute("fill", m.c);
  $(".thermo strong").textContent = m.label;
}

/* ---------- 各頁 ---------- */
function cover() {
  scene.innerHTML = `<section class="cover">${thermo(3)}
    <div class="stagebox">${picture("rage")}<p class="bubble shout">啊——！</p></div>
    <div class="words"><h1>他大叫的時候，我可以怎麼做？</h1>
      <p class="lead">小暄大叫、大哭，常常是有話說不出來。</p>
      <div id="real"><button class="btn" id="hear" type="button">聽聽看他想說什麼</button></div></div></section>`;
  $("#hear").onclick = () => {
    setTemp(.4);
    $(".stagebox").innerHTML = picture("calm");
    $("#real").innerHTML = `<div class="real"><p class="bubble">我好累。</p><p class="bubble">我好熱。</p><p class="bubble">我不會，幫幫我。</p></div>
      <p class="lead" style="margin-top:1rem">我們正在教他說：「老師，我需要幫忙。」今天一起練習怎麼幫他說出來。</p>`;
  };
}
function triggers() {
  scene.innerHTML = `<h2>什麼時候容易升溫？</h2><section class="split"><div class="picks">${TRIGGERS.map((x, i) => `<button type="button" aria-pressed="false" data-i="${i}">${x.t}</button>`).join("")}</div>
    <div class="answer" aria-live="polite"><p>點一個情況，看看可以先做什麼。</p></div></section>`;
  $$(".picks button").forEach(b => b.onclick = () => {
    $$(".picks button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const x = TRIGGERS[b.dataset.i];
    $(".answer").innerHTML = `<p>${x.why}</p><p class="big">${x.help}</p>`;
  });
}
function traits() {
  scene.innerHTML = `<h2>和小暄說話前，先知道這些</h2><section class="traits">${TRAITS.map((x, i) => `<div class="${i === 3 ? "good" : ""}"><h3>${x.t}</h3><p>${x.d}</p></div>`).join("")}</section>`;
}
function sortGame() {
  let i = 0;
  const draw = () => {
    if (i >= CARDS.length) {
      scene.innerHTML = `<h2>三個等級，三種做法</h2><section class="levels">${[1, 2, 3].map(n => `<div class="n${n}"><strong>${LEVELS[n].name}</strong><span>${LEVELS[n].state}</span><span>${LEVELS[n].act}</span></div>`).join("")}</section>
        <div><button class="btn plain" id="again" type="button">再判斷一次</button></div>`;
      $("#again").onclick = () => { i = 0; draw(); };
      return;
    }
    const c = CARDS[i];
    scene.innerHTML = `<h2>這是第幾級？</h2><section class="sort"><div class="art">${picture(c.mood, "class")}</div>
      <div style="display:grid;gap:1rem"><p class="who">第 ${i + 1} 題，共 ${CARDS.length} 題</p><p class="q">${c.t}</p>
      <div class="lv">${[1, 2, 3].map(n => `<button type="button" class="b${n}" data-n="${n}">第 ${n} 級</button>`).join("")}</div><div class="fb" aria-live="polite"></div></div></section>`;
    $$(".lv button").forEach(b => b.onclick = () => {
      if (+b.dataset.n !== c.l) { b.disabled = true; $(".fb").innerHTML = `<p>再想一下：他有哭鬧嗎？有人會受傷嗎？課還上得下去嗎？</p>`; return; }
      $$(".lv button").forEach(x => { x.disabled = true; x.classList.toggle("hit", x === b); });
      $(".fb").innerHTML = `<p><b>${LEVELS[c.l].state}。</b></p><p>${LEVELS[c.l].act}</p><button class="btn" type="button" style="margin-top:.7rem">${i + 1 < CARDS.length ? "下一題" : "看整理"}</button>`;
      const n = $(".fb button"); n.onclick = () => { i++; draw(); }; n.focus({ preventScroll: true });
    });
  };
  draw();
}
function phrases() {
  scene.innerHTML = `<div><h2>換一句他聽得懂的話</h2><p class="lead">先走到他旁邊，叫名字，等他看你。先說說看你會怎麼換，再點開。</p></div>
    <section class="phr">${PHRASES.map((p, i) => `<button type="button" data-i="${i}" aria-expanded="false"><span class="badsay">「${p.bad}」</span><span class="hide">可以換成哪一句？</span></button>`).join("")}</section>
    <p>說完等 5 到 15 秒。他做到了，馬上說出他做到的事。</p>`;
  $$(".phr button").forEach(b => b.onclick = () => {
    const p = PHRASES[b.dataset.i];
    b.classList.add("open"); b.setAttribute("aria-expanded", "true");
    b.lastElementChild.className = "";
    b.lastElementChild.innerHTML = `<span class="goodsay">「${p.good}」</span>${p.more ? " " + p.more : ""}<small>${p.hear}</small>`;
  });
}
function caseScene(k) {
  const c = CASES[k];
  let s = 0;
  const pic = (mood, say) => { $(".stagebox").innerHTML = picture(mood, c.room) + (say ? `<p class="bubble">${say}</p>` : ""); };
  scene.innerHTML = `<section class="case">${thermo(c.temp)}<div class="stagebox"></div><div class="text"></div></section>`;
  const step = () => {
    const st = c.steps[s];
    pic(st.mood || c.mood, st.say ?? (s ? "" : c.say));
    setTemp(st.temp ?? (s ? c.steps[s - 1].opts.find(o => o.ok).temp : c.temp));
    $(".text").innerHTML = `<div><h2>${c.title}</h2><p class="who">地點：${c.place}　　你是：${c.you}</p></div><p class="story">${st.story}</p><p class="ask">${st.q}</p>
      <div class="opts">${st.opts.map((o, i) => `<button type="button" data-i="${i}">${o.t}</button>`).join("")}</div><div id="res" aria-live="polite"></div>`;
    $$(".opts button").forEach(b => b.onclick = () => {
      const o = st.opts[b.dataset.i];
      setTemp(o.temp); pic(o.mood, "");
      b.classList.add(o.ok ? "yes" : "no");
      if (!o.ok) { b.disabled = true; $("#res").innerHTML = `<p class="result">${o.r}</p>`; show(); return; }
      $$(".opts button").forEach(x => { x.disabled = true; if (x !== b) x.hidden = true; });
      const last = s === c.steps.length - 1;
      $("#res").innerHTML = `<p class="result ok">${o.r}</p>` + (last ? `<p class="key" style="margin-top:.8rem">${c.key}</p>` : `<button class="btn" type="button" style="margin-top:.8rem">接下來呢？</button>`);
      if (!last) $("#res button").onclick = () => { s++; step(); scrollTo(0, 0); };
      show();
    });
  };
  const show = () => $("#res").scrollIntoView({ block: "nearest", behavior: "smooth" });
  step();
}
function roles() {
  scene.innerHTML = `<h2>輪到我的時候，我做什麼？</h2><div class="tabs">${ROLES.map((r, i) => `<button type="button" data-i="${i}" aria-pressed="false">${r.r}</button>`).join("")}</div>
    <ol class="steps" aria-live="polite"></ol><section class="urgent">${URGENT.map(u => `<div><h3>${u.t}</h3><p>${u.d}</p></div>`).join("")}</section>`;
  $$(".tabs button").forEach(b => b.onclick = () => {
    $$(".tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".steps").innerHTML = ROLES[b.dataset.i].steps.map(t => `<li>${t}</li>`).join("");
  });
  $(".tabs button").click();
}
function three() {
  scene.innerHTML = `<h2>今天帶走三件事</h2><ul class="three"><li>早一點看見<small>「我好累」「我好熱」、手插腰，就先調整要求。</small></li><li>短短地說<small>走近、叫名字、等他看你，一次說一個動作。</small></li><li>不讓他一個人<small>請同學去找支援人員，大人留在現場。</small></li></ul>`;
}
function phone() {
  scene.innerHTML = `<section class="phone"><img src="qr.svg" alt="手機練習的 QR Code"><div class="side"><h2>有時間的話，用手機練習</h2>
    <p class="lead">共 8 題，每個人用自己的手機作答，大約 3 分鐘。不用登入，也不會記錄答案。</p>
    <p class="lead">時間不夠可以跳過，之後再練習也可以。</p><button class="btn plain" type="button">在這裡練習</button></div></section>`;
  $(".phone button").onclick = () => { location.hash = "practice"; };
}
function video() {
  const url = "https://www.youtube.com/watch?v=" + VIDEO;
  scene.innerHTML = `<section class="video"><button class="frame" type="button" aria-label="播放影片"><img src="https://i.ytimg.com/vi/${VIDEO}/hqdefault.jpg" alt=""><span>播放預告，1 分鐘</span></button>
    <div class="side"><h2>有興趣，可以看看這部影片</h2><p>《極樂世界之好好出門》的〈方向盤練習曲〉，公視點點愛頻道。</p>
    <p class="lead">張大一從小喜歡公車。他離開家去工作，也邀爸爸一起開卡丁車、騎 YouBike，照自己的節奏練習獨立。</p>
    <a class="btn" href="${url}" target="_blank" rel="noopener">到 YouTube 觀看</a></div></section>`;
  $(".frame").onclick = e => {
    if (location.protocol === "file:") { open(url, "_blank", "noopener"); return; }
    const d = document.createElement("div"); d.className = "frame";
    d.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1" title="方向盤練習曲預告" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    e.currentTarget.replaceWith(d);
  };
}

/* ---------- 手機練習 ---------- */
function practice() {
  document.body.classList.add("solo");
  let i = 0; const wrong = [];
  const back = `<button class="btn plain" type="button" id="home">回到宣導首頁</button>`;
  const draw = () => {
    if (i >= PRACTICE.length) {
      scene.innerHTML = `<section class="quiz"><h2>第一次就選對 ${PRACTICE.length - wrong.length} 題，共 ${PRACTICE.length} 題</h2>${wrong.length ? `<p>這幾題可以再看一次：</p><ul class="review">${wrong.map(q => `<li>${q.q}<br><b>${q.o[q.a]}</b><br>${q.w}</li>`).join("")}</ul>` : `<p>三級判斷和說話方式你都掌握了。</p>`}<button class="btn" type="button" id="redo">再練習一次</button>${back}</section>`;
      $("#redo").onclick = () => { i = 0; wrong.length = 0; draw(); };
      $("#home").onclick = () => { location.hash = "p1"; };
      return;
    }
    const q = PRACTICE[i];
    scene.innerHTML = `<section class="quiz"><div class="bar"><i style="width:${i / PRACTICE.length * 100}%"></i></div><p class="who">第 ${i + 1} 題，共 ${PRACTICE.length} 題</p><p class="ask">${q.q}</p>
      <div class="opts">${q.o.map((t, n) => `<button type="button" data-i="${n}">${t}</button>`).join("")}</div><div id="res" aria-live="polite"></div></section>`;
    $$(".opts button").forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === q.a;
      if (!ok) wrong.push(q);
      $$(".opts button").forEach((x, n) => { x.disabled = true; x.classList.add(n === q.a ? "yes" : "no"); });
      $("#res").innerHTML = `<p class="result ${ok ? "ok" : ""}">${ok ? "對。" : "建議選綠色這一個。"}${q.w}</p><button class="btn" type="button" style="margin-top:.8rem">${i + 1 < PRACTICE.length ? "下一題" : "看結果"}</button>`;
      $("#res button").onclick = () => { i++; draw(); scrollTo(0, 0); };
    });
  };
  draw();
}

/* ---------- 換頁 ---------- */
const PAGES = [
  { n: "開場", m: "2 分", f: cover, tip: "先讓大家看畫面 5 秒，問：「你覺得他想說什麼？」再按按鈕。" },
  { n: "什麼時候容易升溫", m: "2 分", f: triggers, tip: "問：「你在學校看過哪一種？」點大家提到的 2、3 個就好，不用全部點完。" },
  { n: "說話前先知道", m: "1 分", f: traits, tip: "強調「聽不懂反話」，下一段會用到。也請大家記得他喜歡幫忙。" },
  { n: "這是第幾級", m: "4 分", f: sortGame, tip: "請大家用手指比 1、2、3，再點答案。答錯會有提示，可以重選。" },
  { n: "換句話說", m: "4 分", f: phrases, tip: "每句先請一位同事說說看，再點開對照。說法不必一字不差。" },
  ...CASES.map((c, i) => ({ n: "情境 " + (i + 1) + "：" + c.title, m: "2 分", f: () => caseScene(i), tip: "和旁邊的人討論 20 秒，舉手表決後再點。可以先點一個不建議的選項，讓大家看溫度怎麼變。" })),
  { n: "輪到我做什麼", m: "2 分", f: roles, tip: "先看任課老師，再請大家找自己的角色。" },
  { n: "帶走三件事", m: "1 分", f: three, tip: "請大家一起說一次：早一點看見、短短地說、不讓他一個人。" },
  { n: "手機練習（可跳過）", m: "加場 3 分", f: phone, tip: "這一段不算在 30 分鐘裡。時間不夠就直接按下一頁。" },
  { n: "影片推薦", m: "2 分", f: video, tip: "預告約 1 分鐘，可以現場播放，也可以請大家回去再看。" }
];
let cur = 0;
function go(i) { location.hash = "p" + (Math.max(0, Math.min(PAGES.length - 1, i)) + 1); }
function route() {
  $("#menu").hidden = true; $("#menuBtn").setAttribute("aria-expanded", "false");
  scrollTo(0, 0);
  if (location.hash === "#practice") { $("#note").hidden = true; return practice(); }
  document.body.classList.remove("solo");
  cur = Math.max(0, Math.min(PAGES.length - 1, (parseInt(location.hash.slice(2)) || 1) - 1));
  const p = PAGES[cur];
  p.f();
  $("#where").textContent = `${p.n}（${cur + 1}/${PAGES.length}）`;
  $("#note").innerHTML = `<b>${p.m}</b><br>${p.tip}`;
  $("#prev").disabled = cur === 0; $("#next").disabled = cur === PAGES.length - 1;
  $$("#menuList button").forEach((b, i) => i === cur ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scene.focus({ preventScroll: true });
}
$("#menuList").innerHTML = PAGES.map((p, i) => `<button type="button" data-i="${i}"><span>${p.n}</span><small>${p.m}</small></button>`).join("");
$$("#menuList button").forEach(b => b.onclick = () => { go(+b.dataset.i); $("#menu").hidden = true; });
$("#prev").onclick = () => go(cur - 1);
$("#next").onclick = () => go(cur + 1);
$("#menuBtn").onclick = () => { const m = $("#menu"); m.hidden = !m.hidden; $("#menuBtn").setAttribute("aria-expanded", !m.hidden); };
$("#menu").onclick = e => { if (e.target.id === "menu") e.target.hidden = true; };
$("#noteBtn").onclick = () => { const n = $("#note"); n.hidden = !n.hidden; $("#noteBtn").setAttribute("aria-expanded", !n.hidden); };
addEventListener("keydown", e => {
  if (e.key === "Escape") $("#menu").hidden = true;
  if (document.body.classList.contains("solo")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
});
addEventListener("hashchange", route);
route();
