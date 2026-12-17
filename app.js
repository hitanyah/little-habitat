(() => {
  const STORAGE_KEY = 'little-habitat-v2';
  const tankNames = ['林間小屋', '苔光角落', '峽谷岩隅'];
  const tankIcons = [
    'assets/images/box_icon_moss_round.png',
    'assets/images/box_icon_forest_round.png',
    'assets/images/box_icon_rock_round.png'
  ];

  const speciesInfo = {
    leachianus: {
      label: '巨人守宮',
      colors: [
        { name: '森林橄欖', hex: '#87936a', pet: '森森' },
        { name: '深岩灰', hex: '#68635e', pet: '小墨' },
        { name: '暖岩棕', hex: '#b48460', pet: '栗子' },
        { name: '霧沙米', hex: '#d5c7b0', pet: '沙沙' }
      ]
    },
    crested: {
      label: '睫角守宮',
      colors: [
        { name: '暖陽橘', hex: '#e2965c', pet: '小橘' },
        { name: '柔霧黃', hex: '#e7d17e', pet: '柚子' },
        { name: '炭岩黑', hex: '#565553', pet: '芝麻' },
        { name: '奶油白', hex: '#e8dcc8', pet: '麻糬' }
      ]
    }
  };

  const slots = [
    {
      id: 'backdrop',
      label: '背景',
      icon: 'image',
      type: 'background',
      x: 300,
      y: 170,
      options: [
        ['basic', '空白飼養箱', 'square', '純淨簡單的基本空間'],
        ['valley', '綠谷森林', 'mountain', '柔和山谷與森林色調'],
        ['canyon', '暖色峽谷', 'sunrise', '淺黃綠山丘與暖光'],
        ['night', '夜間森林', 'moon', '深色夜林氣氛']
      ]
    },
    {
      id: 'canopy',
      label: '攀爬植物',
      icon: 'leaf',
      type: 'plant',
      x: 440,
      y: 715,
      options: [
        ['pothos', '心葉蔓綠絨', 'leaf', '垂墜的心形葉'],
        ['fern', '鹿角蕨', 'sprout', '細緻展開的葉片'],
        ['bromeliad', '空氣鳳梨', 'flower-2', '放射狀葉叢'],
        ['monstera', '龜背芋', 'trees', '有大葉片的熱帶感']
      ]
    },
    // {id:'highBranch',label:'上層枝條',icon:'git-branch',type:'branch',x:365,y:255,options:[['fork','分岔藤枝','git-branch','適合停留的高枝'],['cork','軟木枝','tree-deciduous','自然彎曲的樹皮枝'],['vine','垂掛藤蔓','spline','柔軟蜿蜒的藤條']]},
    {
      id: 'midBranch',
      label: '橫枝',
      icon: 'git-branch',
      type: 'branch',
      x: 300,
      y: 505,
      options: [
        ['fork', '分岔樹枝', 'git-branch', '自然分岔的中層枝架'],
        ['cork', '圓木樹枝', 'tree-deciduous', '粗橫、帶樹皮與年輪'],
        ['curved', '弧形藤枝', 'spline', '柔美彎曲的橫向枝條'],
        ['highFork', '高分岔枝', 'git-fork', '向上分叉的樹枝造型']
      ]
    },
    // {id:'midPlant',label:'右側葉叢',icon:'leaf',type:'plant',x:476,y:518,options:[['fern','鹿角蕨','sprout','柔軟細葉'],['bromeliad','空氣鳳梨','flower-2','向外舒展的葉叢'],['monstera','龜背芋','trees','寬大的熱帶葉'],['pothos','心葉蔓綠絨','leaf','自然垂墜的綠意']]},
    {
      id: 'hide',
      label: '躲避屋',
      icon: 'home',
      type: 'hide',
      x: 124,
      y: 659,
      options: [
        ['basic', '簡約陶土屋', 'home', '柔和的基本躲避屋'],
        ['lightMoss', '苔光木屋', 'tent', '淺木色與苔蘚'],
        ['darkRound', '深色圓木屋', 'tree-pine', '深色圓潤原木'],
        ['darkBark', '樹皮中空屋', 'door-open', '深色質樸樹洞']
      ]
    },
    {
      id: 'ground',
      label: '底層植物',
      icon: 'sprout',
      type: 'plant',
      x: 225,
      y: 718,
      options: [
        ['mossFern', '苔蘚與小蕨', 'sprout', '低低的一片綠'],
        ['bromeliad', '迷你鳳梨科', 'flower-2', '小巧的放射葉叢'],
        ['fern', '地生蕨', 'leaf', '輕柔的蕨葉'],
        ['monstera', '小龜背芋', 'clover', '一點熱帶氣息']
      ]
    },
    {
      id: 'substrate',
      label: '地面',
      icon: 'layers',
      type: 'substrate',
      x: 300,
      y: 745,
      options: [
        ['bark', '天然樹皮碎屑', 'layers', '深棕木屑與自然樹皮'],
        ['moss', '苔蘚地毯', 'sprout', '柔軟低矮的綠色苔面'],
        ['leaflitter', '落葉鋪面', 'leaf', '橄欖褐乾葉與碎枝'],
        ['paper', '中性紙墊', 'square', '簡潔平整的淺色墊面']
      ]
    }
  ];

  const defaults = [
    {
      species: 'crested',
      color: 1,
      items: {
        backdrop: 'valley',
        canopy: 'pothos',
        midBranch: 'highFork',
        hide: 'darkBark',
        ground: 'fern',
        substrate: 'leaflitter'
      }
    },
    {
      species: 'leachianus',
      color: 2,
      items: {
        backdrop: 'night',
        canopy: 'fern',
        midBranch: 'fork',
        hide: 'lightMoss',
        ground: 'mossFern',
        substrate: 'moss'
      }
    },
    {
      species: 'leachianus',
      color: 0,
      items: {
        backdrop: 'canyon',
        canopy: 'bromeliad',
        midBranch: 'curved',
        hide: 'darkRound',
        ground: 'bromeliad',
        substrate: 'bark'
      }
    }
  ];

  const presets = {
    starter: {
      backdrop: 'basic',
      canopy: null,
      midBranch: 'cork',
      hide: 'basic',
      ground: null,
      substrate: 'paper'
    },
    simple: null,
    forest: null,
    lush: null
  };

  const randomPresets = {
    simple: ['backdrop', 'midBranch', 'hide', 'substrate'],
    forest: ['backdrop', 'canopy', 'midBranch', 'hide', 'substrate'],
    lush: ['backdrop', 'canopy', 'midBranch', 'hide', 'ground', 'substrate']
  };

  const presetNames = {
    starter: '新手套組',
    simple: '簡約',
    forest: '森林',
    lush: '繁茂'
  };

  const statuses = [
    '今天在中層枝條上歇了一會兒。',
    '正安靜地看著葉片間的光。',
    '有一陣微風似的影子，掠過牠的小窩。',
    '在枝葉旁邊，找到了一個舒服的位置。',
    '此刻很安靜，牠也正享受這段時光。'
  ];

  const petReactions = [
    '慢吞吞地眨了眨眼。',
    '伸出小舌頭，輕輕舔了舔鼻尖。',
    '好像注意到了你的視線。',
    '尾巴輕輕晃了一下，又安靜下來。'
  ];

  let state = loadState();
  let activeSlot = null;
  let history = [];
  let toastTimer;
  let mistTimer;
  let mistFadeTimer;
  let loadingShowTimer = null;
  let loadingHideTimer = null;
  let reactRaf = null;
  let sceneLoadToken = 0;
  const loadedImages = new Set();
  let customNote = '';
  let isFocus = false;
  let isSoundOn = false;

  const sound = (() => {
    let ctx = null;
    let masterGain = null;
    let breezeFilter = null;
    let breezeGain = null;
    let breezeLfo = null;
    let breezeLfoGain = null;
    let leafFilter = null;
    let leafGain = null;
    let leafLfo = null;
    let noiseBuffer = null;
    let nightTimer = null;

    function createPinkNoiseBuffer(audioCtx) {
      const length = audioCtx.sampleRate * 4;
      const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
        last = last * 0.65 + pink * 0.35;
        data[i] = last;
      }
      // Seamless loop crossfade at edges
      const fade = Math.floor(audioCtx.sampleRate * 0.25);
      for (let i = 0; i < fade; i++) {
        const t = i / fade;
        data[i] = data[i] * t + data[length - fade + i] * (1 - t);
      }
      return buffer;
    }

    function init() {
      if (ctx) return true;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (navigator.audioSession) {
        try {
          navigator.audioSession.type = 'playback';
        } catch {}
      }
      ctx = new AudioCtx();
      noiseBuffer = createPinkNoiseBuffer(ctx);

      // Unlock iOS WebKit audio thread inside user gesture
      try {
        const unlock = ctx.createBufferSource();
        unlock.buffer = ctx.createBuffer(1, 1, 22050);
        unlock.connect(ctx.destination);
        unlock.start(0);
      } catch {}

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(ctx.destination);

      // Layer 1: Warm breathing breeze
      const breezeSrc = ctx.createBufferSource();
      breezeSrc.buffer = noiseBuffer;
      breezeSrc.loop = true;

      breezeFilter = ctx.createBiquadFilter();
      breezeFilter.type = 'lowpass';
      breezeFilter.frequency.value = 320;
      breezeFilter.Q.value = 0.6;

      breezeGain = ctx.createGain();
      breezeGain.gain.value = 0.15;

      breezeLfo = ctx.createOscillator();
      breezeLfo.type = 'sine';
      breezeLfo.frequency.value = 0.075;
      breezeLfoGain = ctx.createGain();
      breezeLfoGain.gain.value = 75;
      breezeLfo.connect(breezeLfoGain);
      breezeLfoGain.connect(breezeFilter.frequency);

      breezeSrc.connect(breezeFilter);
      breezeFilter.connect(breezeGain);
      breezeGain.connect(masterGain);

      // Layer 2: Soft airy leaf rustle
      const leafSrc = ctx.createBufferSource();
      leafSrc.buffer = noiseBuffer;
      leafSrc.loop = true;

      leafFilter = ctx.createBiquadFilter();
      leafFilter.type = 'bandpass';
      leafFilter.frequency.value = 950;
      leafFilter.Q.value = 1.1;

      leafGain = ctx.createGain();
      leafGain.gain.value = 0.022;

      leafLfo = ctx.createOscillator();
      leafLfo.type = 'sine';
      leafLfo.frequency.value = 0.05;
      const leafLfoGain = ctx.createGain();
      leafLfoGain.gain.value = 0.01;
      leafLfo.connect(leafLfoGain);
      leafLfoGain.connect(leafGain.gain);

      leafSrc.connect(leafFilter);
      leafFilter.connect(leafGain);
      leafGain.connect(masterGain);

      breezeSrc.start();
      leafSrc.start(0, 1.7);
      breezeLfo.start();
      leafLfo.start();
      return true;
    }

    function playNightChirp() {
      if (!ctx || !isSoundOn || !state.night) return;
      const now = ctx.currentTime;
      const pulses = 2 + Math.floor(Math.random() * 2);
      const baseFreq = 3550 + Math.random() * 220;
      for (let i = 0; i < pulses; i++) {
        const start = now + i * 0.095;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, start);
        filter.type = 'lowpass';
        filter.frequency.value = 4200;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.0045, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.072);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        osc.start(start);
        osc.stop(start + 0.08);
      }
    }

    function scheduleNightAmbience() {
      clearTimeout(nightTimer);
      if (!isSoundOn || !state.night) return;
      nightTimer = setTimeout(() => {
        playNightChirp();
        scheduleNightAmbience();
      }, 3600 + Math.random() * 4400);
    }

    function updateMood() {
      if (!ctx) return;
      const now = ctx.currentTime;
      if (state.night) {
        breezeFilter.frequency.setTargetAtTime(200, now, 0.8);
        breezeGain.gain.setTargetAtTime(0.14, now, 0.8);
        breezeLfo.frequency.setTargetAtTime(0.035, now, 0.8);
        breezeLfoGain.gain.setTargetAtTime(45, now, 0.8);
        leafGain.gain.setTargetAtTime(0.01, now, 0.8);
        leafLfo.frequency.setTargetAtTime(0.028, now, 0.8);
        scheduleNightAmbience();
      } else {
        breezeFilter.frequency.setTargetAtTime(320, now, 0.8);
        breezeGain.gain.setTargetAtTime(0.15, now, 0.8);
        breezeLfo.frequency.setTargetAtTime(0.075, now, 0.8);
        breezeLfoGain.gain.setTargetAtTime(75, now, 0.8);
        leafGain.gain.setTargetAtTime(0.022, now, 0.8);
        leafLfo.frequency.setTargetAtTime(0.05, now, 0.8);
        clearTimeout(nightTimer);
      }
    }

    function applyGain(target, duration) {
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(target, now + duration);
    }

    function setEnabled(enabled) {
      if (enabled) {
        if (!init()) return false;
        const startPlayback = () => {
          if (!isSoundOn) return;
          applyGain(0.65, 0.55);
          updateMood();
        };
        if (ctx.state !== 'running') {
          ctx.resume().then(startPlayback).catch(() => {});
        }
        startPlayback();
      } else if (ctx) {
        clearTimeout(nightTimer);
        applyGain(0.0001, 0.25);
      }
      return true;
    }

    function playMist() {
      if (!isSoundOn || !ctx || !noiseBuffer) return;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;

      // Soft mist spray whoosh
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.frequency.exponentialRampToValueAtTime(1400, now + 0.9);
      bp.Q.value = 0.75;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.1);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      src.connect(bp);
      bp.connect(g);
      g.connect(masterGain);
      src.start(now);
      src.stop(now + 1.0);

      // A few gentle water droplets falling on leaves
      [0.65, 1.25, 1.95, 2.55].forEach((offset, idx) => {
        const t = now + offset + Math.random() * 0.25;
        const osc = ctx.createOscillator();
        const dg = ctx.createGain();
        const f0 = 680 + idx * 70 + Math.random() * 80;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f0, t);
        osc.frequency.exponentialRampToValueAtTime(f0 * 1.48, t + 0.07);
        dg.gain.setValueAtTime(0.0001, t);
        dg.gain.linearRampToValueAtTime(0.022, t + 0.01);
        dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        osc.connect(dg);
        dg.connect(masterGain);
        osc.start(t);
        osc.stop(t + 0.1);
      });
    }

    return { setEnabled, updateMood, playMist };
  })();

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    }
  }

  function blankTank(i) {
    return {
      name: tankNames[i],
      species: defaults[i].species,
      color: defaults[i].color,
      items: { ...defaults[i].items }
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.tanks) && saved.tanks.length === 3) {
        const active = Math.min(2, Math.max(0, Number(saved.active) || 0));
        const tanks = saved.tanks.map((t, i) => {
          const def = defaults[i];
          const species = t && speciesInfo[t.species] ? t.species : def.species;
          const maxColor = speciesInfo[species].colors.length - 1;
          const color = Math.min(maxColor, Math.max(0, Number(t?.color) || 0));
          const name = i === 2 && t?.name === '月桂樹梢' ? '峽谷岩隅' : (t?.name || tankNames[i]);
          const items = t && typeof t.items === 'object' && t.items ? { ...t.items } : { ...def.items };
          return { name, species, color, items };
        });
        return { active, night: Boolean(saved.night), tanks };
      }
    } catch {}
    return { active: 0, night: false, tanks: defaults.map((_, i) => blankTank(i)) };
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function current() {
    return state.tanks[state.active];
  }

  function itemDef(slotId, itemId) {
    return slots.find((s) => s.id === slotId)?.options.find((o) => o[0] === itemId);
  }

  function showToast(message, canUndo = false) {
    const el = $('#toast');
    el.innerHTML = canUndo ? `<span>${message}</span><button class="toast-undo" type="button">復原</button>` : message;
    if (canUndo) el.querySelector('.toast-undo').onclick = () => undo();
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), canUndo ? 3600 : 2100);
  }

  function snapshot() {
    history.push(JSON.stringify(state));
    if (history.length > 20) history.shift();
    $('#undoButton').disabled = false;
  }

  function undo() {
    if (!history.length) return;
    state = JSON.parse(history.pop());
    render();
    save();
    $('#undoButton').disabled = !history.length;
    showToast('已回到剛才的樣子。');
  }

  function selectTank(index) {
    const count = state.tanks.length;
    state.active = ((index % count) + count) % count;
    history = [];
    customNote = '';
    clearTimeout(mistFadeTimer);
    clearTimeout(mistTimer);
    $('#mistOverlay').classList.remove('active');
    $('#undoButton').disabled = true;
    render();
    save();
  }

  function renderTanks() {
    const el = $('#tankList');
    el.innerHTML = state.tanks
      .map(
        (t, i) => `
          <button class="tank-card ${i === state.active ? 'active' : ''}" data-tank="${i}" type="button" aria-pressed="${i === state.active}">
            <span class="tank-thumb t${i + 1}" aria-hidden="true"><img src="${tankIcons[i]}" alt=""/></span>
            <span class="tank-meta">
              <span class="tank-name">${t.name}</span>
              <span class="tank-subtitle">${speciesInfo[t.species].label}</span>
            </span>
          </button>`
      )
      .join('');

    $$('.tank-card').forEach((b) => {
      b.onclick = () => selectTank(Number(b.dataset.tank));
    });
  }

  function renderSpecies() {
    const t = current();
    $$('.species-btn').forEach((b) => {
      b.classList.toggle('selected', b.dataset.species === t.species);
      b.setAttribute('aria-pressed', String(b.dataset.species === t.species));
    });

    const sw = $('#swatches');
    sw.innerHTML =
      speciesInfo[t.species].colors
        .map(
          (c, i) =>
            `<button class="swatch ${i === t.color ? 'selected' : ''}" type="button" data-color="${i}" style="background:${c.hex}" aria-label="${c.name}" title="${c.name}" aria-pressed="${i === t.color}"></button>`
        )
        .join('') + `<span class="swatch-label">${speciesInfo[t.species].colors[t.color].name}</span>`;

    $$('.swatch').forEach((b) => {
      b.onclick = () => {
        snapshot();
        t.color = Number(b.dataset.color);
        customNote = '';
        render();
        save();
      };
    });
  }

  function renderSlots() {
    const el = $('#slotsList');
    el.innerHTML = slots
      .map((s) => {
        const currentId = current().items[s.id];
        const item = itemDef(s.id, currentId);
        return `
          <button class="slot-button" type="button" data-slot="${s.id}" aria-label="替換${s.label}">
            <span class="slot-info">
              <span class="slot-symbol"><i data-lucide="${s.icon}" aria-hidden="true"></i></span>
              <span class="slot-label">${s.label}</span>
            </span>
            <span class="slot-current">${item ? item[1] : '留白'} <span class="slot-chevron"><i data-lucide="chevron-right" aria-hidden="true"></i></span></span>
          </button>`;
      })
      .join('');

    $$('.slot-button').forEach((b) => {
      b.onclick = () => openPicker(b.dataset.slot);
    });
  }

  function renderPresets() {
    const t = current();
    const def = defaults[state.active];
    const isDefault =
      t.species === def.species &&
      t.color === def.color &&
      slots.every((s) => (def.items[s.id] ?? null) === (t.items[s.id] ?? null));
    const key = Object.keys(presets).find(
      (k) => presets[k] && slots.every((s) => (presets[k][s.id] ?? null) === (t.items[s.id] ?? null))
    );

    $$('.preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === key));
    $('#modePill').textContent = isDefault ? '原始預設' : key ? `範本・${presetNames[key]}` : '自訂佈置';
  }

  function petName() {
    const t = current();
    return speciesInfo[t.species]?.colors[t.color]?.pet || '森森';
  }

  function renderFocus() {
    $('#app').classList.toggle('is-focus', isFocus);
    const btn = $('#focusButton');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(isFocus));
    const label = isFocus ? '展開所有選單' : '收合選單，只留飼養箱觀賞';
    btn.title = label;
    btn.setAttribute('aria-label', label);
    btn.innerHTML = `<i data-lucide="${isFocus ? 'maximize-2' : 'minimize-2'}" aria-hidden="true"></i><span>${isFocus ? '顯示選單' : '觀賞'}</span>`;
  }

  function renderSound() {
    const btn = $('#soundButton');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(isSoundOn));
    const label = isSoundOn ? '關閉環境音' : '開啟環境音';
    btn.title = label;
    btn.setAttribute('aria-label', label);
    btn.innerHTML = `<i data-lucide="${isSoundOn ? 'volume-2' : 'volume-x'}" aria-hidden="true"></i>`;
  }

  function render() {
    const t = current();
    renderTanks();
    renderSpecies();
    renderSlots();
    renderPresets();
    renderFocus();
    renderSound();

    $('#sceneTitle').textContent = t.name;
    $('#terrarium').classList.toggle('night', state.night);
    $('#terrarium').classList.toggle('day', !state.night);
    $('#app').classList.toggle('is-night', state.night);
    document.body.classList.toggle('is-night', state.night);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', state.night ? '#131b1a' : '#f4f3ec');

    $('#timeIcon').innerHTML = `<i data-lucide="${state.night ? 'moon' : 'sun'}" aria-hidden="true"></i>`;
    $('#timeLabel').textContent = state.night ? '夜晚・月色' : '白日・柔光';
    $('#dayToggle').setAttribute('aria-pressed', String(state.night));
    const focusDayBtn = $('#focusDayToggle');
    if (focusDayBtn) {
      const dayTitle = state.night ? '切換為白日・柔光' : '切換為夜晚・月色';
      focusDayBtn.setAttribute('aria-pressed', String(state.night));
      focusDayBtn.title = dayTitle;
      focusDayBtn.setAttribute('aria-label', dayTitle);
      focusDayBtn.innerHTML = `<i data-lucide="${state.night ? 'moon' : 'sun'}" aria-hidden="true"></i>`;
    }
    $('#companionText').textContent =
      customNote ||
      (state.night
        ? `${petName()}縮在熟悉的枝葉間，安靜地休息。`
        : `${petName()}${statuses[state.active % statuses.length]}`);

    drawScene(t);
    refreshIcons();
  }

  function drawScene(t) {
    const night = state.night;
    const bg = t.items.backdrop || 'basic';
    const substrate = t.items.substrate;
    const layerOrder = ['highBranch', 'midBranch', 'canopy', 'midPlant', 'hide', 'ground'];

    const objects = slots
      .filter((s) => !['backdrop', 'substrate'].includes(s.id))
      .sort((a, b) => layerOrder.indexOf(a.id) - layerOrder.indexOf(b.id))
      .map((s) => {
        const item = t.items[s.id];
        if (!item) return '';
        const { x, y } = s;
        const inner =
          s.type === 'plant'
            ? plant(item, x, y, s.id)
            : s.type === 'branch'
              ? branch(item, x, y, s.id)
              : hide(item, x, y);
        return `<g class="prop prop-${s.type} prop-interactive" data-slot="${s.id}" opacity=".98">${inner}</g>`;
      })
      .join('');

    const shadows =
      `${t.items.hide ? '<ellipse cx="124" cy="708" rx="80" ry="13" fill="#1d281f" opacity=".18"/>' : ''}` +
      `${t.items.ground ? '<ellipse cx="225" cy="705" rx="48" ry="9" fill="#1d281f" opacity=".15"/>' : ''}`;

    const geckoIndex = String((t.color % 4) + 1).padStart(2, '0');
    const geckoImage =
      t.species === 'leachianus'
        ? `assets/images/gecko_leachianus-${geckoIndex}.png`
        : `assets/images/gecko_crested-${geckoIndex}.png`;
    const geckoSize = t.species === 'leachianus' ? 215 : 200;
    const branchOffset = { cork: 0, curved: 5, fork: 9, highFork: 10 }[t.items.midBranch] || 0;
    const speciesOffset = t.species === 'crested' ? 20 : 0;
    const geckoPos = t.items.midBranch
      ? { x: 192, y: 368 + branchOffset + speciesOffset }
      : t.items.hide
        ? { x: 34, y: t.species === 'crested' ? 514 : 484 }
        : { x: 195, y: 545 };

    const gecko = `
      <g id="geckoNode" class="gecko-hit" transform="translate(${geckoPos.x} ${geckoPos.y})" role="button" tabindex="0" aria-label="輕點看看${petName()}">
        <g id="geckoBody">
          <g class="gecko-breathe">
            <image href="${geckoImage}" x="0" y="0" width="${geckoSize}" height="${geckoSize}" preserveAspectRatio="xMidYMid meet"/>
          </g>
        </g>
      </g>`;

    const atmosphere = night
      ? '<g pointer-events="none"><circle class="firefly" cx="120" cy="240" r="2.6" fill="#d9ebaa"/><circle class="firefly" cx="430" cy="290" r="2.2" fill="#d9ebaa" style="animation-delay:-1.2s"/><circle class="firefly" cx="260" cy="180" r="2" fill="#d9ebaa" style="animation-delay:-2.1s"/><circle class="firefly" cx="490" cy="430" r="2.4" fill="#d9ebaa" style="animation-delay:-.7s"/><circle class="firefly" cx="170" cy="590" r="2" fill="#d9ebaa" style="animation-delay:-2.8s"/></g>'
      : '<g pointer-events="none" opacity=".28"><circle cx="155" cy="210" r="2" fill="#fff9e2"/><circle cx="385" cy="265" r="1.7" fill="#fff9e2"/><circle cx="245" cy="340" r="2.2" fill="#fff9e2"/><circle cx="455" cy="195" r="1.5" fill="#fff9e2"/></g>';

    const lightOverlay = night
      ? '<rect x="30" y="24" width="540" height="752" fill="url(#nightTint)" pointer-events="none"/>'
      : '<rect x="30" y="24" width="540" height="752" fill="url(#dayTint)" pointer-events="none"/>';

    const bgMap = {
      night: 'assets/images/background_forest-night.png',
      canyon: 'assets/images/background_forest-canyon.png',
      valley: 'assets/images/background_forest-valley.png',
      basic: 'assets/images/background_basic.png'
    };
    const habitatBackground = bgMap[bg] || bgMap.basic;

    const substrateMap = {
      moss: 'assets/images/substrate_moss.png',
      leaflitter: 'assets/images/substrate_leaf-litter.png',
      paper: 'assets/images/substrate_paper.png',
      bark: 'assets/images/substrate_bark.png'
    };
    const substrateLayer =
      substrate && substrateMap[substrate]
        ? `<image class="prop-interactive" data-slot="substrate" href="${substrateMap[substrate]}" x="30" y="442" width="540" height="540" preserveAspectRatio="xMidYMid meet"/>`
        : '';

    const bgNightShade = night
      ? '<rect x="30" y="24" width="540" height="752" fill="#09141c" opacity=".16" pointer-events="none"/>'
      : '';

    $('#sceneSvg').innerHTML = `
      <defs>
        <linearGradient id="glassFrame" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#f3f1df" stop-opacity=".62"/>
          <stop offset=".5" stop-color="#ffffff" stop-opacity=".12"/>
          <stop offset="1" stop-color="#eef1e6" stop-opacity=".38"/>
        </linearGradient>
        <linearGradient id="dayTint" x1="0" y1="0" x2=".8" y2="1">
          <stop stop-color="#fff8de" stop-opacity=".16"/>
          <stop offset="1" stop-color="#fff8de" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="nightTint" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#132230" stop-opacity=".36"/>
          <stop offset="1" stop-color="#0e1922" stop-opacity=".22"/>
        </linearGradient>
        <clipPath id="tankClip">
          <rect x="30" y="24" width="540" height="752" rx="26"/>
        </clipPath>
      </defs>
      <rect width="600" height="800" fill="${night ? '#162024' : '#e6e9dc'}"/>
      <g clip-path="url(#tankClip)">
        <g class="tank-scene-layer">
          <image class="tank-bg-layer" href="${habitatBackground}" x="30" y="24" width="540" height="752" preserveAspectRatio="xMidYMid slice"/>
          ${bgNightShade}
          ${substrateLayer}
          ${shadows}${objects}${gecko}
        </g>
        ${lightOverlay}${atmosphere}
      </g>
      <rect x="30" y="24" width="540" height="752" rx="26" fill="none" stroke="url(#glassFrame)" stroke-width="12"/>
      <rect x="30" y="24" width="540" height="752" rx="26" fill="none" stroke="#55664f" stroke-opacity=".22" stroke-width="2"/>`;

    $$('.prop-interactive').forEach((el) => {
      el.onclick = () => openPicker(el.dataset.slot);
    });

    trackSceneLoading();

    const gNode = $('#geckoNode');
    if (gNode) {
      const react = (e) => {
        e.stopPropagation();
        const body = $('#geckoBody');
        if (body) animateGeckoReact(body, geckoSize);
        const line = petReactions[Math.floor(Math.random() * petReactions.length)];
        customNote = `${petName()}${line}`;
        $('#companionText').textContent = customNote;
      };
      gNode.onclick = react;
      gNode.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          react(e);
        }
      };
    }
  }

  function trackSceneLoading() {
    const overlay = $('#sceneLoading');
    if (!overlay) return;
    const urls = [...new Set([...$('#sceneSvg').querySelectorAll('image')].map((el) => el.getAttribute('href')).filter(Boolean))];
    const pending = urls.filter((url) => !loadedImages.has(url));
    const token = ++sceneLoadToken;

    clearTimeout(loadingShowTimer);
    clearTimeout(loadingHideTimer);

    if (!pending.length) {
      overlay.classList.add('is-ready');
      return;
    }

    let shownAt = 0;
    let remaining = pending.length;

    const finish = () => {
      if (token !== sceneLoadToken) return;
      clearTimeout(loadingShowTimer);
      if (!shownAt) {
        overlay.classList.add('is-ready');
        return;
      }
      const elapsed = performance.now() - shownAt;
      const minVisible = 350;
      if (elapsed < minVisible) {
        loadingHideTimer = setTimeout(() => {
          if (token === sceneLoadToken) overlay.classList.add('is-ready');
        }, minVisible - elapsed);
      } else {
        overlay.classList.add('is-ready');
      }
    };

    // Only show loading if assets take longer than 180ms (prevents flash on fast/cached loads)
    loadingShowTimer = setTimeout(() => {
      if (token !== sceneLoadToken || remaining <= 0) return;
      shownAt = performance.now();
      overlay.classList.remove('is-ready');
    }, 180);

    const safetyTimer = setTimeout(finish, 6000);
    const doneOne = (url) => {
      loadedImages.add(url);
      remaining -= 1;
      if (remaining <= 0) {
        clearTimeout(safetyTimer);
        finish();
      }
    };

    pending.forEach((url) => {
      const img = new Image();
      const settle = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(() => doneOne(url));
        } else {
          doneOne(url);
        }
      };
      img.onload = settle;
      img.onerror = () => doneOne(url);
      img.src = url;
    });
  }

  function startAmbientMotion() {
    if (document.documentElement.classList.contains('reduce-motion')) return;
    function tick(now) {
      const t = now * 0.001;
      const swaySpeed = state.night ? 0.38 : 0.68;
      const swayAmp = state.night ? 1.4 : 2.6;
      const breatheSpeed = state.night ? 0.9 : 1.3;

      document.querySelectorAll('.leaf-sway').forEach((el) => {
        const cx = el.dataset.cx || 0;
        const cy = el.dataset.cy || 0;
        const phase = Number(el.dataset.phase) || 0;
        const angle = Math.sin(t * swaySpeed + phase) * swayAmp;
        el.setAttribute('transform', `rotate(${angle.toFixed(2)} ${cx} ${cy})`);
      });

      const breathe = document.querySelector('.gecko-breathe');
      if (breathe) {
        const ty = Math.sin(t * breatheSpeed) * -1.4 - 1.4;
        breathe.setAttribute('transform', `translate(0 ${ty.toFixed(2)})`);
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function animateGeckoReact(body, size) {
    if (reactRaf) cancelAnimationFrame(reactRaf);
    const cx = size / 2;
    const cy = size / 2;
    const duration = 650;
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      let ty = 0;
      let rot = 0;
      if (p < 0.35) {
        const k = ease(p / 0.35);
        ty = -7 * k;
        rot = -3.2 * k;
      } else if (p < 0.7) {
        const k = ease((p - 0.35) / 0.35);
        ty = -7 + 5.5 * k;
        rot = -3.2 + 5.0 * k;
      } else {
        const k = ease((p - 0.7) / 0.3);
        ty = -1.5 * (1 - k);
        rot = 1.8 * (1 - k);
      }
      body.setAttribute('transform', `translate(0 ${ty.toFixed(2)}) rotate(${rot.toFixed(2)} ${cx} ${cy})`);
      if (p < 1) {
        reactRaf = requestAnimationFrame(step);
      } else {
        body.removeAttribute('transform');
        reactRaf = null;
      }
    }
    reactRaf = requestAnimationFrame(step);
  }

  function plant(kind, x, y, slot) {
    const imageMap = {
      pothos: 'assets/images/plant_climb-pothos.png',
      fern: slot === 'canopy' ? 'assets/images/plant_climb-air-fern.png' : 'assets/images/plant_ground-fern-cluster.png',
      bromeliad: slot === 'canopy' ? 'assets/images/plant_climb-fern.png' : 'assets/images/plant_ground-bromeliad.png',
      monstera: slot === 'canopy' ? 'assets/images/plant_climb-monstera.png' : 'assets/images/plant_ground-mini-monstera.png',
      mossFern: 'assets/images/plant_ground-terrestrial-fern.png'
    };
    const image = imageMap[kind] || 'assets/images/plant_ground-fern-cluster.png';
    const size = slot === 'canopy' ? 545 : slot === 'ground' ? 155 : 150;
    const sway = slot === 'midPlant' ? 'leaf-sway delay' : 'leaf-sway';
    const rotate = slot === 'canopy' ? ` rotate(10 ${size / 2} ${size})` : '';
    const phase = slot === 'ground' ? 2.1 : 0;
    return `<g transform="translate(${x - size / 2} ${y - size})${rotate}"><g class="${sway}" data-cx="${size / 2}" data-cy="${size}" data-phase="${phase}"><image href="${image}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet"/></g></g>`;
  }

  function branch(kind, x, y, slot) {
    const imageMap = {
      fork: 'assets/images/branch_mid-forked.png',
      cork: 'assets/images/branch_mid-cork.png',
      curved: 'assets/images/branch_mid-curved.png',
      highFork: 'assets/images/branch_high-forked.png',
      vine: 'assets/images/branch_mid-curved.png'
    };
    const image =
      slot === 'highBranch'
        ? kind === 'fork'
          ? 'assets/images/branch_high-forked.png'
          : kind === 'cork'
            ? 'assets/images/branch_mid-cork.png'
            : kind === 'curved' || kind === 'vine'
              ? 'assets/images/branch_mid-curved.png'
              : imageMap.fork
        : imageMap[kind] || imageMap.fork;
    const size = slot === 'highBranch' ? 410 : 550;
    return `<g transform="translate(${x - size / 2} ${y - size / 2})"><image href="${image}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet"/></g>`;
  }

  function hide(kind, x, y) {
    const imageMap = {
      basic: 'assets/images/house_basic.png',
      lightMoss: 'assets/images/house_light-moss.png',
      darkRound: 'assets/images/house_dark-round.png',
      darkBark: 'assets/images/house_dark-bark.png'
    };
    const image = imageMap[kind] || imageMap.basic;
    const size = kind === 'basic' ? 252 : 224;
    const yOffset = kind === 'basic' ? -6 : 0;
    return `<g transform="translate(${x - size / 2} ${y - size / 2 + yOffset})"><image href="${image}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet"/></g>`;
  }

  function openPicker(slotId) {
    activeSlot = slots.find((s) => s.id === slotId);
    if (!activeSlot) return;

    $('#modalTitle').textContent = activeSlot.label;
    $('#modalSubtitle').textContent = '選一件喜歡的小物，替這個位置換個樣子。';
    const selected = current().items[slotId];

    $('#itemGrid').innerHTML = activeSlot.options
      .map(
        (o) => `
          <button class="item-option ${selected === o[0] ? 'selected' : ''}" type="button" data-item="${o[0]}">
            <span class="item-emoji"><i data-lucide="${o[2]}" aria-hidden="true"></i></span>
            <span>
              <span class="item-name">${o[1]}</span>
              <span class="item-note">${o[3]}</span>
            </span>
          </button>`
      )
      .join('');

    refreshIcons();

    $$('.item-option').forEach((b) => {
      b.onclick = () => {
        if (current().items[slotId] === b.dataset.item) return;
        snapshot();
        current().items[slotId] = b.dataset.item;
        const label = activeSlot.label;
        render();
        save();
        closePicker();
        showToast(`已把${label}換成新的樣子。`);
      };
    });

    $('#modalBackdrop').classList.remove('hidden');
    $('#modalClose').focus();
  }

  function closePicker() {
    $('#modalBackdrop').classList.add('hidden');
    activeSlot = null;
  }

  function applyPreset(name) {
    snapshot();
    if (randomPresets[name]) {
      const pick = (id) => {
        const opts = slots.find((s) => s.id === id).options;
        return opts[Math.floor(Math.random() * opts.length)][0];
      };
      const next = { backdrop: null, canopy: null, midBranch: null, hide: null, ground: null, substrate: null };
      for (const id of randomPresets[name]) next[id] = pick(id);
      current().items = next;
    } else {
      current().items = { ...presets[name] };
    }
    render();
    save();
    showToast(`已套用「${presetNames[name]}」${randomPresets[name] ? '隨機搭配' : ''}（僅影響這座飼養箱）。`, true);
  }

  function resetTank() {
    if (!confirm(`要讓「${current().name}」還原為原始預設配置嗎？`)) return;
    snapshot();
    const idx = state.active;
    state.tanks[idx] = blankTank(idx);
    render();
    save();
    showToast('已還原為原始預設配置。');
  }

  function clearProps() {
    snapshot();
    for (const s of slots) {
      if (s.id !== 'backdrop') current().items[s.id] = null;
    }
    render();
    save();
    showToast('已清空擺設，留一點空白。', true);
  }

  function renderCompanionText() {
    $('#companionText').textContent =
      customNote ||
      (state.night
        ? `${petName()}縮在熟悉的枝葉間，安靜地休息。`
        : `${petName()}${statuses[state.active % statuses.length]}`);
  }

  function triggerMist() {
    customNote = `細細的水霧落在葉片上，${petName()}輕輕眨了眨眼。`;
    renderCompanionText();
    sound.playMist();
    $('#mistOverlay').classList.add('active');
    clearTimeout(mistFadeTimer);
    clearTimeout(mistTimer);
    mistFadeTimer = setTimeout(() => $('#mistOverlay').classList.remove('active'), 3600);
    mistTimer = setTimeout(() => {
      customNote = '';
      renderCompanionText();
    }, 5200);
  }

  $$('.species-btn').forEach((b) => {
    b.onclick = () => {
      if (current().species === b.dataset.species) return;
      snapshot();
      current().species = b.dataset.species;
      current().color = 0;
      customNote = '';
      render();
      save();
      showToast('新的小房客，已經安頓好了。');
    };
  });

  $$('.preset-btn').forEach((b) => {
    b.onclick = () => applyPreset(b.dataset.preset);
  });

  function toggleDayNight() {
    state.night = !state.night;
    customNote = '';
    render();
    sound.updateMood();
    save();
  }

  $('#dayToggle').onclick = toggleDayNight;
  $('#focusDayToggle').onclick = toggleDayNight;
  $('#soundButton').onclick = () => {
    const next = !isSoundOn;
    isSoundOn = next;
    if (!sound.setEnabled(next)) {
      isSoundOn = false;
      showToast('此瀏覽器不支援環境音播放。');
      return;
    }
    renderSound();
    refreshIcons();
    showToast(isSoundOn ? (state.night ? '已開啟夜間靜謐環境音。' : '已開啟森林微風環境音。') : '已關閉環境音。');
  };
  $('#prevTankButton').onclick = () => selectTank(state.active - 1);
  $('#nextTankButton').onclick = () => selectTank(state.active + 1);
  $('#mistButton').onclick = triggerMist;
  $('#undoButton').onclick = undo;
  $('#resetButton').onclick = resetTank;
  $('#focusButton').onclick = () => {
    isFocus = !isFocus;
    if (isFocus) closePicker();
    renderFocus();
    refreshIcons();
  };
  $('#clearAllButton').onclick = clearProps;
  $('#modalClose').onclick = closePicker;
  $('#doneButton').onclick = closePicker;
  $('#modalBackdrop').onclick = (e) => {
    if (e.target === $('#modalBackdrop')) closePicker();
  };
  $('#clearSlot').onclick = () => {
    if (!activeSlot) return;
    snapshot();
    current().items[activeSlot.id] = null;
    const label = activeSlot.label;
    render();
    save();
    closePicker();
    showToast(`${label}留下一點空白。`);
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#modalBackdrop').classList.contains('hidden')) {
        closePicker();
      } else if (isFocus) {
        isFocus = false;
        renderFocus();
        refreshIcons();
      }
    }
    if (isFocus && $('#modalBackdrop').classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') selectTank(state.active - 1);
      if (e.key === 'ArrowRight') selectTank(state.active + 1);
    }
    if (!isFocus && $('#modalBackdrop').classList.contains('hidden') && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undo();
    }
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reduce-motion');
  }

  render();
  startAmbientMotion();
  $('#undoButton').disabled = true;
})();
