const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const scene = $("#scene");
const VIDEO = "0LyA9dlN_UI";

/* ---------- 聲音（程式合成，不用音檔） ---------- */
const sound = {
  on: true, ctx: null, loop: null,
  start() {
    if (!this.on) return null;
    this.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  tone(f, at, len, vol = .12, type = "sine", to) {
    const c = this.start(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + len + .05);
  },
  bell() { [659, 523, 587, 392].forEach((f, i) => this.tone(f, i * .42, 1.1, .09)); },
  thud() { this.tone(150, 0, .35, .4, "sine", 40); this.tone(90, .02, .25, .2, "square", 30); },
  good() { [523, 659, 784].forEach((f, i) => this.tone(f, i * .09, .45, .1, "triangle")); },
  mumble() { for (let i = 0; i < 9; i++) this.tone(150 + Math.random() * 130, i * .13, .12, .09, "sawtooth", 110 + Math.random() * 90); },
  // 他的視角：心跳加上嘈雜聲
  noisy() {
    this.quiet(); const c = this.start(); if (!c) return;
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (.5 + .5 * Math.sin(i / 2600));
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; s.loop = true; f.type = "bandpass"; f.frequency.value = 750; f.Q.value = .8; g.gain.value = .07;
    s.connect(f).connect(g).connect(c.destination); s.start();
    const beat = () => { this.tone(70, 0, .16, .4, "sine", 45); this.tone(60, .22, .16, .28, "sine", 40); };
    beat(); this.loop = { s, id: setInterval(beat, 1000) };
  },
  quiet() { if (this.loop) { try { this.loop.s.stop(); } catch {} clearInterval(this.loop.id); this.loop = null; } }
};

/* ---------- 畫面零件 ---------- */
const src = n => `img/${n}.jpg`;
const art = o => `<img class="art cut${o.zoom ? " zoom" : ""}" src="${src(o.img)}" alt="" style="${o.pos ? "object-position:" + o.pos : ""}">`;
const shake = el => { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); };
let timer = 0;

function cover() {
  scene.className = "cover";
  scene.innerHTML = `<section class="panel main"><img class="art" src="${src("cover")}" alt="小暄在教室裡大叫">
    <div class="title"><h1>他大叫的時候，我可以怎麼做？</h1><button class="act" type="button">先當一次小暄</button></div></section>`;
  $(".act").onclick = () => { sound.bell(); go(cur + 1); };
}

function intro() {
  scene.innerHTML = `<section class="panel main inpov"><img class="art" src="${src("pov_class")}" alt="從小暄的眼睛看教室"><p class="cap tl"><b>你現在是小暄</b></p></section><div id="low"></div>`;
  const box = $(".panel"), low = $("#low");
  const put = html => { $$(".tmp").forEach(x => x.remove()); box.insertAdjacentHTML("beforeend", html); };
  put(`<p class="cap bl tmp">你剛上完體育課。教室好熱、好吵。老師走過來了。</p>`);
  low.innerHTML = `<div class="after"><p class="txt">聽聽看老師說什麼，6 秒內照著做。</p><button class="act" type="button">開始</button></div>`;
  $("button", low).onclick = () => {
    sound.noisy(); sound.mumble(); shake(box);
    put(`<p class="garble tmp">${INTRO.heard}</p><i class="timer tmp"></i>`);
    low.innerHTML = `<div class="cells">${INTRO.jobs.map(j => `<button type="button">${j}</button>`).join("")}</div>`;
    const late = () => {
      clearTimeout(timer); sound.thud(); shake(box);
      $(".art", box).outerHTML = art({ img: "pov_angry" });
      put(`<p class="garble tmp">「${INTRO.real}」</p>`);
      low.innerHTML = `<div class="after"><p class="txt">老師說了三件事。不管你剛才做哪一件，都不夠。老師生氣了。</p><button class="act" type="button">我想解釋</button></div>`;
      $("button", low).onclick = speak;
    };
    $$("button", low).forEach(b => b.onclick = late);
    timer = setTimeout(late, 6000);
  };
  const speak = () => {
    let n = 0;
    $(".art", box).outerHTML = art({ img: "pov_mute" });
    put(`<p class="cap bl tmp" style="bottom:auto;top:32%">按下面的字，告訴老師你怎麼了。</p>`);
    low.innerHTML = `<div class="cells words4">${INTRO.words.map(w => `<button type="button">${w[0]}</button>`).join("")}</div>`;
    $$("button", low).forEach((b, i) => b.onclick = () => {
      n++; b.classList.add("used"); b.disabled = true; sound.mumble();
      put(`<p class="mine tmp">${INTRO.words[i][1]}</p>`);
      if (n >= 3) setTimeout(() => {
        if (!low.isConnected) return;
        put(`<p class="cap bl tmp" style="bottom:auto;top:32%">說不出來。只剩一個按鈕了。</p>`);
        low.innerHTML = `<div class="cells"><button class="scream" type="button">啊——！</button></div>`;
        $("button", low).onclick = shout;
      }, 900);
    });
  };
  const shout = () => {
    sound.quiet(); sound.thud(); sound.tone(520, 0, .9, .16, "sawtooth", 380);
    box.classList.remove("inpov");
    $(".art", box).outerHTML = art({ img: "cover", pos: "right" });
    $(".cap.tl", box).remove(); put(`<p class="sfx bad tmp" style="right:auto;left:5%;top:32%">啊——！</p>`); shake(box);
    low.innerHTML = `<div class="after ok"><p class="txt"><b>剛剛，你也只剩這個辦法。</b><span>他想說的常常是「我好累」「我好熱」「幫幫我」。我們正在教他說：「老師，我需要幫忙。」</span></p><button class="act" type="button">換我當大人</button></div>`;
    $("button", low).onclick = () => go(cur + 1);
  };
}

let misses = 0; // 今天踩到幾個陷阱
const actionCells = () => `<div class="cells four">${[1, 2, 3, 4].map(n => `<button type="button">${ACTIONS[n].do}</button>`).join("")}</div>`;
const low = html => { $("#low").innerHTML = html; return $$("#low button"); };
const after = (cls, txt, btn) => low(`<div class="after ${cls}"><p class="txt">${txt}</p><button class="act" type="button">${btn}</button></div>`)[0];

function actions() {
  let i = 0;
  const draw = () => {
    if (i === CARDS.length) return ready();
    const c = CARDS[i];
    scene.innerHTML = `<section class="panel main">${art(c)}<p class="cap tl"><b>你先做什麼？</b>　${i + 1}／${CARDS.length}</p><p class="cap bl see"><b>${c.t}</b></p></section><div id="low" aria-live="polite"></div>`;
    ask(c);
  };
  const ask = c => low(actionCells()).forEach((b, k) => b.onclick = () => {
    if (k + 1 !== c.l) { sound.thud(); shake($(".panel")); after("", c.no[k + 1], "換一個做法").onclick = () => ask(c); return; }
    sound.good();
    $(".panel .art").outerHTML = art({ img: c.good });
    after("ok", `<b>${ACTIONS[c.l].do}</b><span>${ACTIONS[c.l].more}</span>`, i + 1 < CARDS.length ? "下一格" : "來真的").onclick = () => { i++; draw(); };
  });
  const ready = () => {
    scene.innerHTML = `<section class="panel main">${art({ img: "e1_good" })}<p class="cap tl"><b>情緒不等人</b></p><p class="cap bl see"><b>同一招，晚了就沒用。你要在他丟東西之前接住他。</b></p></section><div id="low" aria-live="polite"></div>`;
    after("", "每 7 秒，他的情緒就往上一格。請一位老師上來按，其他人不能提示。", "開始").onclick = chain;
  };
  const chain = () => {
    let k = 0;
    const show = () => {
      const c = CHAIN[k];
      $(".panel").innerHTML = `${art(c)}<p class="cap tl"><b>情緒不等人</b></p><p class="cap bl see"><b>${c.t}</b></p>${k < CHAIN.length - 1 ? `<i class="timer t7"></i>` : ""}`;
      if (k) { sound.thud(); shake($(".panel")); }
      clearTimeout(timer);
      if (k < CHAIN.length - 1) timer = setTimeout(() => { k++; show(); }, 7000);
    };
    show();
    low(actionCells()).forEach((b, n) => b.onclick = () => {
      const c = CHAIN[k];
      if (n + 1 !== c.l) {
        sound.thud(); $$(".nope").forEach(x => x.remove());
        $(".panel").insertAdjacentHTML("beforeend", `<p class="nope">${c.no[n + 1]}</p>`); return;
      }
      clearTimeout(timer); $$(".timer,.nope").forEach(x => x.remove()); sound.good();
      if (c.good) $(".panel .art").outerHTML = art({ img: c.good });
      const msg = ["<b>你在他還沒哭的時候就接住他了。</b><span>一杯水、少寫一點，就夠了。</span>", "<b>你請他幫忙發本子，他轉過來了。</b><span>你自己就能處理，不用找人手。</span>", "<b>你找到人手了，但是他已經躲到桌子下。</b><span>接下來大約要 20 到 40 分鐘才能平靜。</span>", "<b>現在只能帶全班離開。</b><span>9 分鐘前，一杯水可能就夠了。</span>"][k];
      after(k ? "" : "ok", msg, "看整理").onclick = table;
      $("#low .after").insertAdjacentHTML("beforeend", `<button class="act light" type="button">再玩一次</button>`);
      $("#low .light").onclick = chain;
    });
  };
  const table = () => {
    scene.innerHTML = `<section class="trio quad">${[1, 2, 3, 4].map(n => `<div class="panel"><img class="art" src="${src(ACTIONS[n].img)}" alt=""><p class="cap"><b>看到：${ACTIONS[n].see}</b><strong>${ACTIONS[n].do}</strong>${ACTIONS[n].more}</p></div>`).join("")}</section>`;
  };
  draw();
}

function waiting() {
  const start = () => {
    scene.innerHTML = `<section class="panel main">${art({ img: "wait" })}<p class="cap tl"><b>你說完了，然後呢？</b></p><p class="say">「${WAIT.say}」</p><p class="cap bl see"><b>你請他把書包拉上。</b></p></section><div id="low" aria-live="polite"></div>`;
    after("", "準備好就開始。看看你會怎麼做。", "開始").onclick = run;
  };
  const run = () => {
    let n = 0;
    const tick = () => {
      if (n === WAIT.push.length) return win();
      if (n === 2) {
        $("#low .cells").classList.add("four");
        $("#low .cells").insertAdjacentHTML("beforeend", `<button type="button" class="hint">${WAIT.hint}</button>`);
        $("#low .hint").onclick = point;
      }
      $(".cap.bl").innerHTML = `<b>${WAIT.push[n++]}</b>`; timer = setTimeout(tick, 2500);
    };
    low(`<div class="cells">${WAIT.opts.map(o => `<button type="button">${o}</button>`).join("")}</div>`).forEach((b, k) => b.onclick = () => {
      clearTimeout(timer); misses++; sound.thud(); shake($(".panel"));
      $(".cap.bl").innerHTML = "<b>太快了！</b>";
      after("", `<span>${WAIT.fail[k]}</span><b>先不要急，再來一次。等一下，看看會出現什麼。</b>`, "再來一次").onclick = run;
    });
    tick();
  };
  const point = () => {
    clearTimeout(timer); sound.good();
    $(".panel").innerHTML = `${art({ img: "wait_point", pos: "50% 78%" })}<p class="cap tl"><b>你沒有說話，只用手指</b></p>`;
    after("ok", `<b>${WAIT.point}</b>`, "然後……").onclick = win;
  };
  const win = () => {
    sound.good();
    $(".panel").innerHTML = `${art({ img: "wait_good" })}<p class="cap tl"><b>他自己做到了</b></p><p class="sfx">唰！</p>`;
    after("ok", `<b>${WAIT.win}</b><span>他做到了，馬上說：「你自己把書包拉上了，很棒！」</span>`, "開始小暄的一天").onclick = () => { sound.bell(); go(cur + 1); };
  };
  start();
}

function phrases() {
  let i = 0;
  const draw = () => {
    const p = PHRASES[i];
    scene.innerHTML = `<section class="panel main">${art(p)}<p class="cap tl"><b>你說</b>　${i + 1}／${PHRASES.length}</p><p class="line">「${p.bad}」</p></section>
      <div id="low"><div class="after"><p class="txt">猜猜看，他聽到什麼？</p><button class="act" type="button">用他的耳朵聽</button></div></div>`;
    $("#low button").onclick = () => {
      sound.mumble(); const box = $(".panel"); box.classList.add("inpov"); shake(box);
      $(".cap", box).innerHTML = "<b>他可能聽到</b>";
      $(".line", box).outerHTML = `<p class="line heard">${p.hear}</p>`;
      $("#low").innerHTML = `<div class="after"><p class="txt"><b>${p.why}</b><span>你會換成哪一句？先說說看。</span></p><button class="act" type="button">換一句</button></div>`;
      $("#low button").onclick = () => {
        sound.good(); box.classList.remove("inpov");
        box.innerHTML = `${art({ img: p.after })}<p class="cap tl"><b>換成這句</b></p><p class="line better">「${p.good}」</p>`;
        const last = i === PHRASES.length - 1;
        $("#low").innerHTML = `<div class="after ok"><p class="txt">${p.more ? `<b>${p.more}</b>` : ""}<span>${last ? "先走近、叫名字、等他看你再說。說完等 5 到 15 秒，做到了就說出他做到的事。" : "短短一句，說出要他做什麼。"}</span></p><button class="act" type="button">${last ? "說完以後呢？" : "下一句"}</button></div>`;
        $("#low button").onclick = () => { if (last) go(cur + 1); else { i++; draw(); } };
      };
    };
  };
  draw();
}

function episode(c) {
  let s = 0; const used = new Set();
  const paint = (o, extra = "") => {
    sound.quiet();
    $(".panel").className = "panel main";
    $(".panel").innerHTML = `${art(o)}<div class="cap tl"><span class="clock">${c.time}</span>　<b>${c.title}</b><br>${c.you}</div>${extra}
      <button class="eye" type="button">用他的眼睛看</button>${o.lv ? `<span class="lvl">${["", "先讓他休息", "要找支援", "全班要離開", "先轉移注意"][o.lv]}</span>` : ""}`;
    $(".eye").onclick = () => {
      const back = [o, extra];
      sound.noisy(); const box = $(".panel"); box.classList.add("inpov");
      box.innerHTML = `${art({ img: c.pov })}<p class="feel">${c.feel}</p><button class="eye" type="button">回到大人的視角</button>`;
      $(".eye").onclick = () => paint(...back);
    };
  };
  const ask = () => {
    const st = c.steps[s];
    const open = st.opts.filter(o => !o.hidden), out = st.trap && open.every(o => used.has(o));
    paint(st, `${st.say ? `<p class="say">${st.say}</p>` : ""}${st.sfx0 ? `<p class="sfx">${st.sfx0}</p>` : ""}<p class="cap bl">${out ? st.story2 : st.story}</p>`);
    const list = out ? st.opts.filter(o => o.hidden) : open;
    low(`<div class="cells${out ? " only" : ""}">${list.map(o => `<button type="button" class="${used.has(o) ? "used" : ""}">${o.t}</button>`).join("")}</div>`).forEach((b, k) => b.onclick = () => pick(list[k]));
  };
  const wrong = (o, r) => {
    const st = c.steps[s];
    if (!st.opts.some(x => used.has(x) && !x.ok)) misses++;
    used.add(o); sound.thud(); shake($(".panel"));
    const left = st.trap && st.opts.filter(x => !x.hidden && !used.has(x)).length;
    after("", `<span>${r}</span>${st.trap ? `<b>${left ? "換一句試試看。" : "三句都很溫柔，三句都沒用。"}</b>` : ""}`, st.trap ? (left ? "再試一句" : "那要怎麼辦？") : "倒轉，重選").onclick = ask;
  };
  const pick = o => {
    paint(o, `<p class="sfx ${o.ok || o.fake ? "" : "bad"}">${o.sfx}</p>`);
    if (innerWidth <= 760) scrollTo({ top: 0, behavior: "smooth" });
    if (o.fake) {
      sound.good();
      after("ok", `<span>${o.r}</span>`, "隔天……").onclick = () => { paint(o.later, `<p class="sfx bad">${o.later.sfx}</p><p class="cap bl"><b>隔天，同樣的事又發生了</b></p>`); wrong(o, o.later.r); };
      return;
    }
    if (!o.ok) return wrong(o, o.r);
    sound.good();
    const last = s === c.steps.length - 1;
    after("ok", `<span>${o.r}</span>${last ? `<b>${c.key}</b>` : ""}`, last ? "下一段" : "然後……").onclick = () => { if (last) { sound.bell(); go(cur + 1); } else { s++; ask(); } };
  };
  scene.innerHTML = `<section class="panel main"></section><div id="low" aria-live="polite"></div>`;
  ask();
}

function roles() {
  const pic = ["e2_desk", "e1_good", "e2_good", "e6_good", "e4_good"];
  scene.innerHTML = `<section class="roles"><div class="panel"></div><div class="rside"><h2>我負責哪一段？</h2><div class="tabs">${ROLES.map(r => `<button type="button">${r.r}</button>`).join("")}</div><ol class="steps" aria-live="polite"></ol></div></section>
    <section class="urgent">${URGENT.map(u => `<div><h3>${u.t}</h3><p>${u.d}</p></div>`).join("")}</section>`;
  $$(".tabs button").forEach((b, i) => b.onclick = () => {
    $$(".tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".roles .panel").innerHTML = art({ img: pic[i] });
    $(".steps").innerHTML = ROLES[i].steps.map(t => `<li>${t}</li>`).join("");
  });
  $(".tabs button").click();
}

function three() {
  const T = [["e1_start", "早一點看見", "他說「我好累」「我好熱」或手插腰，就先調整要求。"], ["e4_good", "短短地說", "走近、叫名字、等他看你，一次說一個動作。"], ["e3_start", "不讓他一個人", "請同學去找支援人員，大人留在現場陪他。"]];
  scene.innerHTML = `<section class="trio">${T.map(t => `<div class="panel"><img class="art" src="${src(t[0])}" alt=""><p class="cap"><strong>${t[1]}</strong>${t[2]}</p></div>`).join("")}</section>${misses ? `<p class="miss">今天我們一起踩到 ${misses} 個陷阱。那些做法都是出於好意，只是他需要的不一樣。</p>` : ""}`;
}

function phone() {
  scene.innerHTML = `<section class="two"><img class="qr" src="qr.svg" alt="手機練習的 QR Code"><div class="side"><h2>有時間的話，拿出手機練習</h2>
    <p>共 8 題，大約 3 分鐘。不用登入，也不會記錄答案。時間不夠可以跳過。</p><button class="act light" type="button">在這裡練習</button></div></section>`;
  $(".act").onclick = () => { location.hash = "practice"; };
}

function video() {
  const url = "https://www.youtube.com/watch?v=" + VIDEO;
  scene.innerHTML = `<section class="two"><button class="frame" type="button" aria-label="播放影片"><img src="https://i.ytimg.com/vi/${VIDEO}/hqdefault.jpg" alt=""><span>播放預告，1 分鐘</span></button>
    <div class="side"><h2>有興趣，可以看看這部影片</h2><p><b>《極樂世界之好好出門》〈方向盤練習曲〉</b><br>公視點點愛頻道</p>
    <p>這是另一位主角的故事。張大一從小喜歡公車，他離開家去工作，也邀爸爸一起開卡丁車、騎 YouBike，照自己的節奏練習獨立。</p>
    <a class="act" href="${url}" target="_blank" rel="noopener">到 YouTube 觀看</a></div></section>`;
  $(".frame").onclick = e => {
    if (location.protocol === "file:") { open(url, "_blank", "noopener"); return; }
    const d = document.createElement("div"); d.className = "frame";
    d.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1" title="方向盤練習曲預告" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    e.currentTarget.replaceWith(d);
  };
}

function practice() {
  document.body.classList.add("solo");
  const pics = ["e1_start", "ph_play", "ph_chair", "tired", "e2_desk", "e5_start", "e3_say", "wait_good"];
  let i = 0; const wrong = [];
  const draw = () => {
    if (i === PRACTICE.length) {
      scene.innerHTML = `<section class="quiz"><div class="panel pic">${art({ img: "e6_good" })}</div><h2>第一次就選對 ${PRACTICE.length - wrong.length} 題，共 ${PRACTICE.length} 題</h2>${wrong.length ? `<p>這幾題可以再看一次：</p><ul class="review">${wrong.map(q => `<li>${q.q}<br><b>${q.o[q.a]}</b><br>${q.w}</li>`).join("")}</ul>` : ""}<button class="act" type="button">再練習一次</button><button class="act light" type="button">回到宣導首頁</button></section>`;
      const [a, b] = $$(".act"); a.onclick = () => { i = 0; wrong.length = 0; draw(); }; b.onclick = () => { location.hash = "p1"; };
      return;
    }
    const q = PRACTICE[i];
    scene.innerHTML = `<section class="quiz"><div class="panel pic">${art({ img: pics[i] })}<p class="cap tl"><b>${i + 1}／${PRACTICE.length}</b></p></div><p class="ask">${q.q}</p>${q.o.map(t => `<button class="o" type="button">${t}</button>`).join("")}<div id="low" aria-live="polite"></div></section>`;
    $$(".o").forEach((b, k) => b.onclick = () => {
      if (k === q.a) sound.good(); else { wrong.push(q); sound.thud(); }
      $$(".o").forEach((x, n) => { x.disabled = true; x.classList.add(n === q.a ? "yes" : "no"); });
      $("#low").innerHTML = `<p class="why">${k === q.a ? "對。" : "建議選黃色這一個。"}${q.w}</p><button class="act" type="button" style="margin-top:.8rem">${i + 1 < PRACTICE.length ? "下一題" : "看結果"}</button>`;
      $("#low button").onclick = () => { i++; draw(); scrollTo(0, 0); };
      $("#low").scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  };
  draw();
}

/* ---------- 換頁 ---------- */
const PAGES = [
  { n: "封面", m: "1 分", f: cover, tip: "先不說明，讓大家看畫面 5 秒，再按「先當一次小暄」。聲音請先試播。" },
  { n: "先當一次小暄", m: "3 分", f: intro, tip: "請一位同事來按。最後的「啊——！」按下去後停 3 秒，問：「剛剛你有什麼感覺？」" },
  { n: "看到這個，先做什麼", m: "4 分", f: actions, tip: "前 4 格全場一起選。第 4 格很多人會選找人手，可以問大家：「你自己還可以先試什麼？」「情緒不等人」請一位老師上來按，可以故意不按，讓大家看情緒怎麼升上去。" },
  { n: "他聽到什麼", m: "3 分", f: phrases, tip: "每一句先請一位同事換句話說，再揭曉。說法不必一字不差。" },
  { n: "你說完了，然後呢", m: "1 分", f: waiting, tip: "不要先透露答案。前三個按鈕都太快；等 5 秒會出現「指一指拉鍊」，按它或一直不按都會過關。" },
  ...CASES.map((c, i) => ({ n: c.time + " " + c.title, m: ["2 分", "3 分", "3 分", "1.5 分", "2 分", "1.5 分"][i], f: () => episode(c), tip: ["請大家先舉手表決，再按「用他的眼睛看」，問有沒有人要改答案。", "選項聽起來都很有耐心，請選的人說說理由，再看後果。", "第一題的三個選項全部不對，先不要說。三個都試完，才會出現第四個做法。", "大家可能會選追上去拉住他。問問看：在樓梯口拉扯會怎樣？", "有一個選項看起來有效。記得按「隔天……」，看後來發生什麼事。", "有一個選項看起來有效。記得按「隔天……」。"][i] })),
  { n: "我負責哪一段", m: "2 分", f: roles, tip: "先看任課老師，再請大家找自己的角色。" },
  { n: "帶走三件事", m: "1 分", f: three, tip: "請大家一起說一次。" },
  { n: "手機練習（可跳過）", m: "加場 3 分", f: phone, tip: "不算在 30 分鐘裡，時間不夠就按下一頁。" },
  { n: "影片推薦", m: "2 分", f: video, tip: "預告約 1 分鐘。播放前可能有廣告，建議先開好。" }
];
let cur = 0;
function go(i) { location.hash = "p" + (Math.max(0, Math.min(PAGES.length - 1, i)) + 1); }
function route() {
  clearTimeout(timer); sound.quiet();
  $("#menu").hidden = true; scene.className = ""; scrollTo(0, 0);
  if (location.hash === "#practice") { $("#note").hidden = true; return practice(); }
  document.body.classList.remove("solo");
  cur = Math.max(0, Math.min(PAGES.length - 1, (parseInt(location.hash.slice(2)) || 1) - 1));
  const p = PAGES[cur]; p.f();
  $("#where").textContent = `${p.n}（${cur + 1}／${PAGES.length}）`;
  $("#note").innerHTML = `<b>${p.m}</b><br>${p.tip}`;
  $("#prev").disabled = cur === 0; $("#next").disabled = cur === PAGES.length - 1;
  $$("#menuList button").forEach((b, i) => i === cur ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scene.focus({ preventScroll: true });
}
$("#menuList").innerHTML = PAGES.map(p => `<button type="button"><span>${p.n}</span><small>${p.m}</small></button>`).join("");
$$("#menuList button").forEach((b, i) => b.onclick = () => { go(i); $("#menu").hidden = true; });
$("#prev").onclick = () => go(cur - 1);
$("#next").onclick = () => go(cur + 1);
$("#menuBtn").onclick = () => { $("#menu").hidden = !$("#menu").hidden; };
$("#menu").onclick = e => { if (e.target.id === "menu") e.target.hidden = true; };
$("#noteBtn").onclick = () => { $("#note").hidden = !$("#note").hidden; };
$("#soundBtn").onclick = e => { sound.on = !sound.on; if (!sound.on) sound.quiet(); e.target.textContent = sound.on ? "聲音：開" : "聲音：關"; };
$("#fullBtn").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
addEventListener("keydown", e => {
  if (e.key === "Escape") $("#menu").hidden = true;
  if (document.body.classList.contains("solo")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
});
addEventListener("hashchange", route);
route();
// 先載好圖片，換格才不會停頓
addEventListener("load", () => new Set([...CARDS, ...CARDS.map(c => ({ img: c.good })), ...PHRASES, ...PHRASES.map(p => ({ img: p.after })), { img: "pov_angry" }, { img: "pov_mute" }, ...CHAIN, { img: "wait" }, { img: "wait_point" }, { img: "wait_good" }, ...CASES.flatMap(c => c.steps.flatMap(s => s.opts.flatMap(o => o.later || []))), ...CASES.flatMap(c => [{ img: c.pov }, ...c.steps, ...c.steps.flatMap(s => s.opts)])].map(x => x.img)).forEach(n => { new Image().src = src(n); }));
