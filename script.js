// ----- petal definitions -----
var petalDefs = [
  {d:'M200 280 Q178 270 165 285 Q175 300 200 290 Z',layer:'sepals',delay:0.1,angle:-20,scale:0.7},
  {d:'M200 280 Q222 270 235 285 Q225 300 200 290 Z',layer:'sepals',delay:0.15,angle:20,scale:0.7},
  {d:'M200 280 Q185 260 175 275 Q185 290 200 285 Z',layer:'sepals',delay:0.2,angle:-12,scale:0.75},
  {d:'M200 280 Q215 260 225 275 Q215 290 200 285 Z',layer:'sepals',delay:0.25,angle:12,scale:0.75},

  {d:'M200 180 Q150 100 90 140 Q75 180 110 210 Q140 230 200 230 Z',layer:'o1',delay:0.3,angle:-35,scale:0.4},
  {d:'M200 180 Q250 100 310 140 Q325 180 290 210 Q260 230 200 230 Z',layer:'o1',delay:0.35,angle:35,scale:0.4},
  {d:'M140 220 Q90 200 70 250 Q65 290 110 300 Q140 305 180 280 Z',layer:'o1',delay:0.4,angle:-30,scale:0.45},
  {d:'M260 220 Q310 200 330 250 Q335 290 290 300 Q260 305 220 280 Z',layer:'o1',delay:0.45,angle:30,scale:0.45},
  {d:'M120 290 Q90 310 100 350 Q115 380 150 365 Q175 350 190 320 Z',layer:'o1',delay:0.5,angle:-25,scale:0.5},
  {d:'M280 290 Q310 310 300 350 Q285 380 250 365 Q225 350 210 320 Z',layer:'o1',delay:0.55,angle:25,scale:0.5},

  {d:'M200 190 Q160 120 110 155 Q98 190 125 215 Q150 230 200 230 Z',layer:'o2',delay:0.6,angle:-28,scale:0.5},
  {d:'M200 190 Q240 120 290 155 Q302 190 275 215 Q250 230 200 230 Z',layer:'o2',delay:0.65,angle:28,scale:0.5},
  {d:'M150 225 Q108 210 92 252 Q90 285 122 292 Q148 295 175 275 Z',layer:'o2',delay:0.7,angle:-22,scale:0.55},
  {d:'M250 225 Q292 210 308 252 Q310 285 278 292 Q252 295 225 275 Z',layer:'o2',delay:0.75,angle:22,scale:0.55},
  {d:'M135 290 Q110 310 118 340 Q130 365 158 355 Q178 345 190 320 Z',layer:'o2',delay:0.8,angle:-20,scale:0.55},
  {d:'M265 290 Q290 310 282 340 Q270 365 242 355 Q222 345 210 320 Z',layer:'o2',delay:0.85,angle:20,scale:0.55},

  {d:'M200 200 Q170 150 135 175 Q125 205 145 220 Q165 230 200 230 Z',layer:'i3',delay:0.9,angle:-22,scale:0.55},
  {d:'M200 200 Q230 150 265 175 Q275 205 255 220 Q235 230 200 230 Z',layer:'i3',delay:0.95,angle:22,scale:0.55},
  {d:'M160 235 Q130 225 118 258 Q115 285 140 290 Q160 292 180 275 Z',layer:'i3',delay:1.0,angle:-18,scale:0.6},
  {d:'M240 235 Q270 225 282 258 Q285 285 260 290 Q240 292 220 280 Z',layer:'i3',delay:1.05,angle:18,scale:0.6},
  {d:'M150 285 Q130 300 138 325 Q148 345 168 338 Q185 328 195 310 Z',layer:'i3',delay:1.1,angle:-15,scale:0.6},
  {d:'M250 285 Q270 300 262 325 Q252 345 232 338 Q215 328 205 310 Z',layer:'i3',delay:1.15,angle:15,scale:0.6},

  {d:'M200 210 Q180 178 158 195 Q148 218 165 228 Q178 235 200 232 Z',layer:'i4',delay:1.2,angle:-16,scale:0.65},
  {d:'M200 210 Q220 178 242 195 Q252 218 235 228 Q222 235 200 232 Z',layer:'i4',delay:1.25,angle:16,scale:0.65},
  {d:'M175 238 Q155 230 148 255 Q148 275 168 278 Q182 278 195 268 Z',layer:'i4',delay:1.3,angle:-12,scale:0.7},
  {d:'M225 238 Q245 230 252 255 Q252 275 232 278 Q218 278 205 268 Z',layer:'i4',delay:1.35,angle:12,scale:0.7},
  {d:'M168 278 Q150 290 158 310 Q168 328 185 322 Q198 315 205 302 Z',layer:'i4',delay:1.4,angle:-10,scale:0.7},
  {d:'M232 278 Q250 290 242 310 Q232 328 215 322 Q202 315 195 302 Z',layer:'i4',delay:1.45,angle:10,scale:0.7},

  {d:'M195 220 Q178 208 176 228 Q178 242 195 240 Z',layer:'sp',delay:1.5,angle:-10,scale:0.75},
  {d:'M205 220 Q222 208 224 228 Q222 242 205 240 Z',layer:'sp',delay:1.55,angle:10,scale:0.75},
  {d:'M185 245 Q172 245 172 258 Q175 268 190 262 Z',layer:'sp',delay:1.6,angle:-8,scale:0.8},
  {d:'M215 245 Q228 245 228 258 Q225 268 210 262 Z',layer:'sp',delay:1.65,angle:8,scale:0.8},
  {d:'M192 262 Q180 270 185 282 Q192 290 202 280 Z',layer:'sp',delay:1.7,angle:-6,scale:0.85},
  {d:'M208 262 Q220 270 215 282 Q208 290 198 280 Z',layer:'sp',delay:1.75,angle:6,scale:0.85},

  {d:'M195 260 Q188 258 188 268 Q190 278 200 275 Z',layer:'ct',delay:1.8,angle:0,scale:0.9},
  {d:'M205 260 Q212 258 212 268 Q210 278 200 275 Z',layer:'ct',delay:1.8,angle:0,scale:0.9},
  {el:'ellipse',attrs:{cx:200,cy:268,rx:6,ry:4},layer:'ct',delay:1.8,angle:0,scale:0.9},
];

// ----- color palettes for cycling -----
var colorPalettes = [
  { sepals:'#1e4d19', o1:'#9b1b1b', o2:'#b52b2b', i3:'#d44a3a', i4:'#e74c3c', sp:'#f1948a', ct:'#f5b7b1' },
  { sepals:'#1e4d19', o1:'#8b3a5a', o2:'#a94b6b', i3:'#c96a8a', i4:'#d98a9a', sp:'#e8aab8', ct:'#f5c8d0' },
  { sepals:'#1e4d19', o1:'#c4943a', o2:'#d4a84a', i3:'#e0b85a', i4:'#e8c86a', sp:'#f0d88a', ct:'#f8e8a0' },
];

// ----- landing falling hearts & leaves -----
(function() {
  var container = document.getElementById('landingFall');
  var items = [];
  for (var i = 0; i < 10; i++) {
    var el = document.createElement('div');
    el.className = 'l-fall';
    el.style.left = (5 + Math.random() * 90) + '%';
    el.style.animationDuration = (8 + Math.random() * 8) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    el.style.fontSize = (10 + Math.random() * 10) + 'px';
    if (i % 3 === 0) {
      el.innerHTML = '&#10084;';
      el.style.color = '#c0392b';
    } else if (i % 3 === 1) {
      el.innerHTML = '&#127807;';
      el.style.color = '#3a7a32';
    } else {
      el.innerHTML = '&#10084;';
      el.style.color = '#d44a3a';
    }
    container.appendChild(el);
  }
})();

// ----- landing button -----
document.getElementById('enterBtn').addEventListener('click', function() {
  document.getElementById('landing').classList.add('hide');
  document.getElementById('kissPage').classList.add('show');
});

// ----- kiss button -----
document.getElementById('kissBtn').addEventListener('click', function() {
  var btn = this;
  var container = document.getElementById('kissHeartsContainer');
  var kissPage = document.getElementById('kissPage');
  var heartEl = document.getElementById('kissHeart');

  // burst hearts
  for (var i = 0; i < 20; i++) {
    (function(idx) {
      setTimeout(function() {
        var h = document.createElement('span');
        h.className = 'kiss-heart';
        h.innerHTML = '&#10084;';
        var angle = (idx / 20) * 360;
        var dist = 80 + Math.random() * 120;
        var rad = angle * Math.PI / 180;
        var tx = Math.cos(rad) * dist;
        var ty = Math.sin(rad) * dist - 100;
        h.style.setProperty('--tx', tx + 'px');
        h.style.setProperty('--ty', ty + 'px');
        h.style.fontSize = (10 + Math.random() * 14) + 'px';
        h.style.color = ['#e61a1a','#ff6b7a','#ff8ea0','#ff4466'][Math.floor(Math.random()*4)];
        h.style.animationDuration = (0.8 + Math.random() * 0.6) + 's';
        container.appendChild(h);
        setTimeout(function() { h.remove(); }, 1500);
      }, idx * 40);
    })(i);
  }

  // kiss emoji animate
  btn.style.transition = 'transform 0.15s ease';
  btn.style.transform = 'scale(0.85)';
  setTimeout(function() { btn.style.transform = 'scale(1.15)'; }, 150);
  setTimeout(function() { btn.style.transform = 'scale(0.95)'; }, 300);
  setTimeout(function() { btn.style.transform = 'scale(1.05)'; }, 450);
  setTimeout(function() { btn.style.transform = 'scale(1)'; }, 600);

  // heart pulse fast then go to rose
  heartEl.style.animation = 'none';
  heartEl.style.transition = 'transform 0.3s ease, opacity 0.5s ease';
  heartEl.style.transform = 'scale(2.5)';
  heartEl.style.opacity = '0';

  setTimeout(function() {
    kissPage.classList.add('hide');
    document.getElementById('rosePage').classList.add('show');
    initRose();
  });
});

// ----- letter page falling items -----
(function() {
  var container = document.getElementById('letterFall');
  if (!container) return;
  var symbols = ['&#127802;', '&#10084;', '&#127807;', '&#127802;', '&#10084;'];
  for (var i = 0; i < 12; i++) {
    var el = document.createElement('div');
    el.className = 'l-fall rose-fall';
    el.innerHTML = symbols[i % symbols.length];
    el.style.left = (5 + Math.random() * 90) + '%';
    el.style.animationDuration = (10 + Math.random() * 10) + 's';
    el.style.animationDelay = (Math.random() * 12) + 's';
    el.style.fontSize = (12 + Math.random() * 12) + 'px';
    container.appendChild(el);
  }
})();

// ----- build rose -----
function initRose() {
  var wrap = document.getElementById('roseWrap');

  var pal = {
    color:{sepals:'#1e4d19', o1:'#9b1b1b', o2:'#b52b2b', i3:'#d44a3a', i4:'#e74c3c', sp:'#f1948a', ct:'#f5b7b1'},
    stem:'#2d5a27', leaf:'#3a7a32', leaf2:'#2d5a27'
  };
  var c = pal.color;
  var s = '<svg class="rose" viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">';
  s += '<path d="M200 490 Q200 380 200 280" stroke="'+pal.stem+'" stroke-width="8" fill="none" stroke-linecap="round"/>';
  s += '<path d="M200 450 Q180 440 175 450 Q185 460 200 450" fill="'+pal.leaf+'"/>';
  s += '<path d="M200 420 Q220 410 225 420 Q215 430 200 420" fill="'+pal.leaf+'"/>';
  s += '<path d="M200 370 Q178 358 170 372 Q182 385 200 370" fill="'+pal.leaf2+'"/>';
  s += '<path d="M200 340 Q222 328 230 342 Q218 355 200 340" fill="'+pal.leaf2+'"/>';
  for (var i = 0; i < petalDefs.length; i++) {
    var p = petalDefs[i];
    var fill = c[p.layer] || '#ccc';
    s += '<g class="petal" data-delay="'+p.delay+'" data-angle="'+p.angle+'" data-scale="'+p.scale+'">';
    if (p.el === 'ellipse') {
      s += '<ellipse cx="'+p.attrs.cx+'" cy="'+p.attrs.cy+'" rx="'+p.attrs.rx+'" ry="'+p.attrs.ry+'" fill="'+fill+'" data-layer="'+p.layer+'"/>';
    } else {
      s += '<path d="'+p.d+'" fill="'+fill+'" data-layer="'+p.layer+'"/>';
    }
    s += '</g>';
  }
  s += '</svg>';
  wrap.innerHTML = s + '<div class="rose-moonlight"></div>';

  // ---- stars ----
  var starsEl = document.getElementById('stars');
  for (var i = 0; i < 40; i++) {
    var st = document.createElement('div');
    st.className = 'star';
    st.style.left = (5 + Math.random() * 90) + '%';
    st.style.top = (2 + Math.random() * 45) + '%';
    st.style.width = st.style.height = (1.5 + Math.random() * 2.5) + 'px';
    st.style.animationDuration = (1.5 + Math.random() * 3) + 's';
    st.style.animationDelay = (Math.random() * 4) + 's';
    starsEl.appendChild(st);
  }

  // ---- hidden message ----
  var msg = document.getElementById('hiddenMsg');
  msg.innerHTML = '<span class="msg-line1">&#10084; you are my everything &#10084;</span><span class="msg-line2">- forever & always -</span>';

  // ---- floating hearts/stars in globe ----
  var particleContainer = document.getElementById('globeParticles');
  var symbols = ['&#10084;', '&#9733;', '&#10022;', '&#9830;'];
  for (var i = 0; i < 18; i++) {
    var el = document.createElement('span');
    el.className = 'globe-particle';
    el.innerHTML = symbols[i % symbols.length];
    el.style.left = (15 + Math.random() * 70) + '%';
    el.style.top = (50 + Math.random() * 40) + '%';
    el.style.fontSize = (10 + Math.random() * 14) + 'px';
    el.style.color = ['#ff6b7a','#ff8ea0','#ffb0b8','#ffd700','#fff0c0'][i % 5];
    el.style.animationDuration = (5 + Math.random() * 6) + 's';
    el.style.animationDelay = (Math.random() * 6) + 's';
    particleContainer.appendChild(el);
  }

  // ---- animation: gather on load ----
  var cx = 200, cy = 265;
  var allPetals = document.querySelectorAll('.petal');
  allPetals.forEach(function(g) {
    var delay = parseFloat(g.dataset.delay) || 0;
    var angle = parseFloat(g.dataset.angle) || 0;
    var scale = parseFloat(g.dataset.scale) || 0.5;
    g.style.transformOrigin = cx+'px '+cy+'px';
    g.style.transform = 'rotate('+angle+'deg) scale('+scale+')';
    g.style.transition = 'none';
    g.style.opacity = '0';
  });

  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      allPetals.forEach(function(g) {
        var delay = (parseFloat(g.dataset.delay) || 0) * 1000;
        setTimeout(function() {
          g.style.transition = 'transform 1.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 1s ease-out';
          g.style.transform = 'rotate(0deg) scale(1)';
          g.style.opacity = '1';
        }, delay);
      });
    });
  });

  // ---- click: toggle open / show message ----
  var roseEl = wrap.querySelector('.rose');
  var messageEl = document.getElementById('hiddenMsg');
  var arrowEl = document.getElementById('nextArrow');
  var isOpen = false;

  roseEl.addEventListener('click', function() {
    isOpen = !isOpen;
    var petals = wrap.querySelectorAll('.petal');
    if (isOpen) {
      petals.forEach(function(g) {
        var origAngle = parseFloat(g.dataset.angle) || 0;
        var spreadAngle = origAngle * 2.2;
        g.style.transition = 'transform 1.2s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s';
        g.style.transform = 'rotate('+spreadAngle+'deg) scale(1)';
      });
      messageEl.classList.add('show');
      arrowEl.classList.add('show');
    } else {
      petals.forEach(function(g) {
        g.style.transition = 'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
        g.style.transform = 'rotate(0deg) scale(1)';
      });
      messageEl.classList.remove('show');
      arrowEl.classList.remove('show');
    }
  });

  // ---- arrow to letter page ----
  arrowEl.addEventListener('click', function() {
    document.getElementById('rosePage').classList.remove('show');
    document.getElementById('letterPage').classList.add('show');
  });

  // ---- color cycling ----
  var ci = 0;
  var colorEls = document.querySelectorAll('.rose [data-layer]');
  setInterval(function() {
    ci = (ci + 1) % colorPalettes.length;
    var pal = colorPalettes[ci];
    colorEls.forEach(function(el) {
      el.style.fill = pal[el.dataset.layer] || el.style.fill;
    });
  }, 4000);

  // ---- floating words ----
  var scene = document.querySelector('.scene');
  setInterval(function() {
    var wd = document.createElement('div');
    wd.className = 'floating-word';
    wd.textContent = 'love you batety';
    wd.style.animationDuration = (3.5 + Math.random() * 1.5) + 's';
    wd.style.left = (40 + Math.random() * 20) + '%';
    var hues = ['#f0d0c0','#f0a0b0','#e8c0d0','#f0d080'];
    wd.style.color = hues[Math.floor(Math.random()*4)];
    wd.style.textShadow = '0 0 25px '+wd.style.color+'66';
    scene.appendChild(wd);
    setTimeout(function() { wd.remove(); }, 5000);
  }, 2200);

  // ---- falling petals ----
  for (var i = 0; i < 20; i++) {
    var p = document.createElement('div');
    p.className = 'petal-falling';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (7 + Math.random() * 10) + 's';
    p.style.animationDelay = Math.random() * 12 + 's';
    p.style.width = p.style.height = (8 + Math.random() * 10) + 'px';
    p.style.background = 'radial-gradient(circle at 30% 30%, #c0392b, #7a1a1a)';
    document.body.appendChild(p);
  }
}
