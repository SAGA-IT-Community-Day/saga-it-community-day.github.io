// ---- EDITABLE EVENT DATA -------------------------------------------------
const eventData = {
  name: "SAGA IT Community Day",
  date: "2027 / 02 / 20",
  time: "TBA",
  venue: "佐賀市市民活動プラザ７階第会議室",
  address: "佐賀市市民活動プラザ７階第会議室",
  fee: "TBA",
  links: {
    entry: "https://luma.com/5dhzezcg",
    event: "https://luma.com/5dhzezcg",
    sns: "#",
    contact: "#"
  },
  communities: [
    { name: "All IN GAS", description: "GAS・Google Workspace・AIを実践しながら学ぶ佐賀発のコミュニティ。", color: "#a5f3fc" },
    { name: "CDLE佐賀", description: "九州や佐賀を中心として活動を行うAIコミュニティ。G検定・E資格取得者だけでなく、全ての人を対象としたフラットに参加できる学びの場。", color: "#bfdbfe" },
    { name: "HAGAKURE PROGRAMMING塾", description: "つくる人が集まり、学びを持ち寄るプログラミングコミュニティ。", color: "#c7d2fe" },
    { name: "IX-Party", description: "佐賀県伊万里市の若手経営者を中心としたDX勉強会。", color: "#a5f3fc" },
    { name: "JAWS-UG 佐賀", description: "AWSをきっかけに、クラウドの知見と挑戦をつなぐユーザーグループ。", color: "#bfdbfe" },
    { name: "SUITEN-粋天", description: "AIをテーマに、粋な会話で、切磋琢磨する空間。", color: "#c7d2fe" },
    { name: "隣のエンジニア_伊万里", description: "伊万里市を中心に活動する、IT従事者の情報共有や交流等を目的としたコミュニティ。", color: "#a5f3fc" },
    { name: "ローコードツール勉強会", description: "アイデアを素早く形にする、ローコード実践者のつながり。", color: "#bfdbfe" },
    { name: "CoderDojo さが", description: "4歳児～高校生を対象としたプログラミング勉強会と、その保護者を対象としたICTリテラシーの勉強会。", color: "#c7d2fe" },
    { name: "CoderDojoSAGA@駅前中央", description: "子どもたちが主体的にプログラミングやデジタル技術を学べる非営利の学習コミュニティです。", color: "#a5f3fc" },
    { name: "コメスタ", description: "コメディカルの人たちと統計を学んだり、エンジニアの勉強会の知識を共有したりする、学び合いのコミュニティ。", color: "#bfdbfe" }
  ],
  program: [
    { time: "10:00", name: "OPEN", type: "DOORS / HELLO" },
    { time: "11:00", name: "COMMUNITY SESSION", type: "TALK / SHARE" },
    { time: "13:00", name: "TALK / WORKSHOP", type: "LEARN / MAKE" },
    { time: "15:00", name: "LIGHTNING TALKS", type: "5 MIN / SPARK" },
    { time: "17:00", name: "MIX & CONNECT", type: "MEET / START" }
  ],
  people: [
    {
      en: "ENGINEER",
      title: "現役エンジニア",
      body: "Web、インフラ、クラウド、組み込みなど。\n地元で同業とつながりたい、登壇してみたい人。"
    },
    {
      en: "USE IT",
      title: "IT以外の仕事で\nITを使いこなしたい社会人",
      body: "事務、営業、医療、福祉、農業、行政など。\nITツールやノーコードで仕事を楽にしたい人。"
    },
    {
      en: "AI WORK",
      title: "AIを仕事や活動に\n取り入れたい人",
      body: "生成AIに興味はあるけれど何から始めればいいか迷っている人。\n業務効率化やアイデア出しの実践例を知りたい人。"
    },
    {
      en: "DX / AX LEAD",
      title: "DX/AX担当者・経営者",
      body: "地元の中小企業や自治体で、\nIT導入やデータ活用を任されている人。"
    },
    {
      en: "STUDENT",
      title: "学生",
      body: "高校・高専・大学・専門学校。\n佐賀のIT業界を知りたい、\n作ったものを見せたい人。"
    },
    {
      en: "FAMILY",
      title: "子どもと保護者",
      body: "未就学児〜小中学生と、その保護者。\nプログラミングに興味を持ち始めた家族、\nタイピング大会や展示を目当てに来る人。"
    },
    {
      en: "MAKER",
      title: "ものづくり・趣味勢",
      body: "ゲーム制作、自作キーボード、ガジェット好き。\n作品を見てほしい、同好の士に会いたい人。"
    },
    {
      en: "LEARN AGAIN",
      title: "これから学びたい人、\n学び直したい人",
      body: "転職を考えている人、子育てが一段落した人、\nシニアなど。"
    },
    {
      en: "U / I TURN",
      title: "県外・U・Iターン検討者",
      body: "佐賀出身で県外にいる人や、\n佐賀に移ってきたエンジニア。\n地元のつながりがほしい人。"
    }
  ]
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

function applyEventData() {
  document.querySelectorAll('[data-event="date"]').forEach((el) => { el.textContent = eventData.date; });
  document.querySelectorAll('[data-event="venue"]').forEach((el) => { el.textContent = eventData.venue; });
  document.querySelectorAll('[data-event="fee"]').forEach((el) => { el.textContent = eventData.fee; });
  document.querySelectorAll("[data-event-link]").forEach((el) => {
    const key = el.dataset.eventLink;
    const url = eventData.links[key] || "#";
    el.href = url;
    if (url === "#") {
      el.addEventListener("click", (event) => event.preventDefault());
      el.setAttribute("aria-label", `${el.textContent.trim()}（準備中）`);
    } else if (/^https?:\/\//.test(url)) {
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  });
}

function renderCommunities() {
  const list = document.querySelector("#community-list");
  list.innerHTML = eventData.communities.map((community, index) => `
    <a class="community-card reveal" href="#galaxy-title" style="--card-color:${community.color}">
      <span class="community-no">${String(index + 1).padStart(2, "0")}</span>
      <strong class="community-name">${community.name}</strong>
      <span class="community-desc">${community.description}</span>
      <span class="community-arrow" aria-hidden="true">↗</span>
    </a>
  `).join("") + `
    <p class="community-more reveal">and more...</p>
  `;
}

function renderProgram() {
  const list = document.querySelector("#program-list");
  list.innerHTML = eventData.program.map((item) => `
    <article class="program-row reveal">
      <time class="program-time">${item.time}</time>
      <h3 class="program-name">${item.name}</h3>
      <span class="program-type">${item.type}</span>
    </article>
  `).join("");
}

function renderPeople() {
  const wall = document.querySelector("#people-wall");
  wall.innerHTML = eventData.people.map((person, index) => `
    <article class="audience-row reveal">
      <span class="audience-no">${String(index + 1).padStart(2, "0")}</span>
      <h3 class="audience-title"><span class="audience-en">${person.en}</span>${person.title.replace(/\n/g, "<br>")}</h3>
      <p class="audience-body">${person.body.replace(/\n/g, "<br>")}</p>
    </article>
  `).join("");
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5%" });
  elements.forEach((el) => observer.observe(el));
}

function initScrollEffects() {
  const progress = document.querySelector(".scroll-progress span");
  const bigMessage = document.querySelector(".big-message h2 strong");
  let ticking = false;

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

    if (!reducedMotion) {
      const rect = bigMessage.getBoundingClientRect();
      const amount = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      bigMessage.style.transform = `scale(${0.88 + amount * 0.12})`;
      bigMessage.style.transformOrigin = "left center";
    }
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
}

function initJourney() {
  const journey = document.querySelector(".journey");
  const triggers = document.querySelectorAll("[data-chapter]");
  const number = document.querySelector("#chapter-number");
  const word = document.querySelector("#chapter-word");
  const sub = document.querySelector("#chapter-sub");
  const chapters = [
    ["01", "ALONE", "それぞれの場所から。"],
    ["02", "CONNECT", "知らない誰かと、つながる。"],
    ["03", "MIX", "違いが混ざると、面白くなる。"],
    ["04", "IGNITE", "そして、何かが始まる。"]
  ];

  const setChapter = (index) => {
    const chapter = chapters[index];
    journey.dataset.phase = String(index + 1);
    number.textContent = chapter[0];
    word.textContent = chapter[1];
    sub.textContent = chapter[2];
  };

  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setChapter(Number(entry.target.dataset.chapter) - 1);
    });
  }, { threshold: 0.52 });
  triggers.forEach((trigger) => observer.observe(trigger));
}

function createHiDPICanvas(canvas) {
  const context = canvas.getContext("2d");
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return rect;
  };
  return { context, resize };
}

function initHeroCanvas() {
  const canvas = document.querySelector("#hero-canvas");
  if (reducedMotion || coarsePointer) return;
  const { context, resize } = createHiDPICanvas(canvas);
  let bounds = resize();
  const pointer = { x: bounds.width * .7, y: bounds.height * .35, active: false };
  const trail = Array.from({ length: 13 }, (_, index) => ({
    x: pointer.x + index * 7,
    y: pointer.y,
    size: Math.max(1.5, 5 - index * .28)
  }));
  let animationId;

  window.addEventListener("resize", () => { bounds = resize(); }, { passive: true });
  canvas.parentElement.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  });
  canvas.parentElement.addEventListener("pointerleave", () => { pointer.active = false; });

  const draw = () => {
    context.clearRect(0, 0, bounds.width, bounds.height);
    trail[0].x += (pointer.x - trail[0].x) * .14;
    trail[0].y += (pointer.y - trail[0].y) * .14;
    for (let index = 1; index < trail.length; index += 1) {
      trail[index].x += (trail[index - 1].x - trail[index].x) * .22;
      trail[index].y += (trail[index - 1].y - trail[index].y) * .22;
    }

    if (pointer.active) {
      context.beginPath();
      context.moveTo(trail[0].x, trail[0].y);
      trail.forEach((point) => context.lineTo(point.x, point.y));
      context.strokeStyle = "rgba(16,24,40,.28)";
      context.lineWidth = 1;
      context.stroke();
      trail.forEach((point, index) => {
        context.beginPath();
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fillStyle = index < 3 ? "#2563eb" : `rgba(16,24,40,${.5 - index * .03})`;
        context.fill();
      });
    }
    animationId = requestAnimationFrame(draw);
  };

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !animationId) draw();
    if (!entry.isIntersecting && animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  });
  observer.observe(canvas);
}

function initGalaxy() {
  const visual = document.querySelector("#galaxy-visual");
  const canvas = document.querySelector("#galaxy-canvas");
  const labelContainer = document.querySelector("#orbit-labels");
  const labels = eventData.communities.map((community, index) => {
    const label = document.createElement("span");
    label.className = "orbit-label";
    label.textContent = community.name;
    labelContainer.appendChild(label);
    return { element: label, angle: index / eventData.communities.length * Math.PI * 2, speed: .00008 + (index % 3) * .000018 };
  });

  if (reducedMotion) return;
  const { context, resize } = createHiDPICanvas(canvas);
  let bounds = resize();
  let pointerOffset = { x: 0, y: 0 };
  let animationId;

  const onResize = () => { bounds = resize(); };
  window.addEventListener("resize", onResize, { passive: true });
  visual.addEventListener("pointermove", (event) => {
    const rect = visual.getBoundingClientRect();
    pointerOffset = {
      x: (event.clientX - rect.left - rect.width / 2) / rect.width,
      y: (event.clientY - rect.top - rect.height / 2) / rect.height
    };
  });
  visual.addEventListener("pointerleave", () => { pointerOffset = { x: 0, y: 0 }; });

  let lastTime = performance.now();
  const draw = (time) => {
    const delta = Math.min(time - lastTime, 32);
    lastTime = time;
    context.clearRect(0, 0, bounds.width, bounds.height);
    const cx = bounds.width / 2;
    const cy = bounds.height / 2;
    const radiusX = Math.min(bounds.width * .4, 330);
    const radiusY = Math.min(bounds.height * .38, 270);
    const points = [];

    labels.forEach((label, index) => {
      label.angle += delta * label.speed * (index % 2 ? 1 : -1);
      const layer = index % 2 ? 1 : .72;
      const x = cx + Math.cos(label.angle) * radiusX * layer + pointerOffset.x * (index % 2 ? 25 : -25);
      const y = cy + Math.sin(label.angle) * radiusY * layer + pointerOffset.y * (index % 2 ? 18 : -18);
      label.element.style.left = `${x - 43}px`;
      label.element.style.top = `${y - 43}px`;
      points.push({ x, y });
    });

    context.strokeStyle = "rgba(103,232,249,.34)";
    context.lineWidth = 1;
    points.forEach((point, index) => {
      const next = points[(index + 1) % points.length];
      const distance = Math.hypot(point.x - next.x, point.y - next.y);
      if (distance < 370) {
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(next.x, next.y);
        context.stroke();
      }
      context.beginPath();
      context.moveTo(point.x, point.y);
      context.lineTo(cx, cy);
      context.strokeStyle = "rgba(255,255,255,.07)";
      context.stroke();
      context.strokeStyle = "rgba(103,232,249,.34)";
    });
    animationId = requestAnimationFrame(draw);
  };

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !animationId) {
      lastTime = performance.now();
      animationId = requestAnimationFrame(draw);
    } else if (!entry.isIntersecting && animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  });
  observer.observe(visual);
}

function initMagneticLinks() {
  if (coarsePointer || reducedMotion) return;
  document.querySelectorAll(".magnetic").forEach((link) => {
    link.addEventListener("pointermove", (event) => {
      const rect = link.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * .14;
      const y = (event.clientY - rect.top - rect.height / 2) * .14;
      link.style.transform = `translate(${x}px, ${y}px)`;
    });
    link.addEventListener("pointerleave", () => { link.style.transform = ""; });
  });
}

applyEventData();
renderCommunities();
renderProgram();
renderPeople();
initReveal();
initScrollEffects();
initJourney();
initHeroCanvas();
initGalaxy();
initMagneticLinks();
