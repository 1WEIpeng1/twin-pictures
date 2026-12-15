// art.js — every picture is drawn in code. Backgrounds paint the stage;
// object painters draw one authored object each, in panel space (560x560),
// centred on (x, y) and scaled by s. No images, no network.
import { PANEL } from './scenes.js';

function circ(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function ell(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function rrect(g, x, y, w, h, r, c) {
  g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
}
function tri(g, x1, y1, x2, y2, x3, y3, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.closePath(); g.fill();
}
function line(g, x1, y1, x2, y2, w, c) {
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
function grad(g, y0, y1, c0, c1) {
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, c0); gr.addColorStop(1, c1);
  g.fillStyle = gr; g.fillRect(0, y0, PANEL, y1 - y0);
}

export function drawBackground(g, bg) {
  if (bg === 'harbor') {
    grad(g, 0, 360, '#ffe3b3', '#ffd9a0'); grad(g, 330, PANEL, '#4d96b8', '#2f6f92');
    rect(g, 0, 330, PANEL, 8, '#f7e3bd');
    for (let i = 0; i < 26; i++) ell(g, 20 + (i * 83) % 530, 360 + (i * 47) % 180, 16, 3, 'rgba(255,255,255,.28)');
    rect(g, 0, 452, 240, 14, '#8a5a33');
    for (let i = 0; i < 6; i++) rect(g, 14 + i * 42, 452, 8, 44, '#6e4525');
  } else if (bg === 'kitchen') {
    grad(g, 0, 430, '#f3e2c7', '#ecd3ae'); grad(g, 430, PANEL, '#b07a45', '#96653a');
    for (let i = 0; i < 8; i++) line(g, 0, 448 + i * 16, PANEL, 448 + i * 16, 2, 'rgba(0,0,0,.12)');
    rect(g, 0, 424, PANEL, 8, '#d9b98a');
  } else if (bg === 'garden') {
    grad(g, 0, 340, '#bfe6f2', '#e6f6e9'); grad(g, 320, PANEL, '#8fce7e', '#5da271');
    ell(g, 90, 350, 220, 42, '#7cc46f'); ell(g, 480, 356, 230, 46, '#74ba68');
    for (let i = 0; i < 30; i++) circ(g, 16 + (i * 67) % 530, 380 + (i * 53) % 160, 3, i % 3 ? '#ffffff' : '#ffd97a');
  } else if (bg === 'space') {
    grad(g, 0, PANEL, '#10142e', '#1d2450');
    for (let i = 0; i < 90; i++) circ(g, (i * 97) % PANEL, (i * 61) % PANEL, i % 5 ? 1.4 : 2.4, 'rgba(255,255,255,.8)');
    ell(g, 280, 640, 420, 130, 'rgba(62,124,177,.35)');
  } else if (bg === 'market') {
    grad(g, 0, 400, '#2b2350', '#4a2f5e'); grad(g, 400, PANEL, '#5e4356', '#46303f');
    for (let i = 0; i < 50; i++) circ(g, (i * 89) % PANEL, (i * 43) % 300, 1.5, 'rgba(255,255,255,.75)');
    rect(g, 0, 396, PANEL, 6, '#6e4a63');
  } else if (bg === 'winter') {
    grad(g, 0, 380, '#1d2a4a', '#33507a'); grad(g, 360, PANEL, '#eef4f8', '#d7e6f0');
    ell(g, 80, 392, 240, 44, '#f7fbfd'); ell(g, 490, 398, 250, 48, '#f2f8fc');
    for (let i = 0; i < 70; i++) circ(g, (i * 73) % PANEL, (i * 41) % PANEL, 2, 'rgba(255,255,255,.85)');
  }
}

const P = {
  sun(g, o) {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      line(g, Math.cos(a) * 39, Math.sin(a) * 39, Math.cos(a) * 53, Math.sin(a) * 53, 5, o.c);
    }
    circ(g, 0, 0, 34, o.c); circ(g, 0, 0, 27, '#ffe29a');
  },
  cloud(g, o) {
    ell(g, 0, 4, 44, 17, o.c); circ(g, -22, -4, 19, o.c); circ(g, 6, -12, 24, o.c); circ(g, 30, -2, 16, o.c);
  },
  bird(g, o) {
    g.strokeStyle = o.c; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath();
    g.moveTo(-18, 2); g.quadraticCurveTo(-8, -10, 0, 0); g.quadraticCurveTo(8, -10, 18, 2); g.stroke();
  },
  lighthouse(g, o) {
    tri(g, -26, 110, 26, 110, 14, -78, '#f6ead2'); tri(g, -26, 110, -14, -78, 14, -78, '#efe0c4');
    rect(g, -21, 58, 42, 26, o.c); rect(g, -17, 2, 34, 24, o.c); rect(g, -14, -52, 28, 22, o.c);
    rect(g, -16, -96, 32, 20, '#33526b'); circ(g, 0, -86, 8, '#ffd97a');
    tri(g, -20, -96, 20, -96, 0, -118, '#33526b'); rect(g, -7, 78, 14, 32, '#5a4632');
  },
  house(g, o) {
    rect(g, -46, -6, 92, 72, o.c); tri(g, -56, -6, 56, -6, 0, -52, o.roof || '#b5542d');
    rect(g, -11, 26, 22, 40, '#5a4632'); rect(g, -36, 12, 20, 20, '#bfe6f2'); rect(g, 18, 12, 20, 20, '#bfe6f2');
    line(g, -26, 12, -26, 32, 2, '#5a4632'); line(g, 28, 12, 28, 32, 2, '#5a4632');
  },
  boat(g, o) {
    line(g, 0, -62, 0, 26, 4, '#5a4632');
    tri(g, 3, -60, 3, 18, 44, 18, o.c); tri(g, -3, -48, -3, 18, -34, 18, '#f6ead2');
    g.fillStyle = '#7c4a2d'; g.beginPath();
    g.moveTo(-52, 24); g.lineTo(52, 24); g.lineTo(36, 48); g.lineTo(-36, 48); g.closePath(); g.fill();
    rect(g, -52, 24, 104, 7, '#96653a');
  },
  buoy(g, o) {
    tri(g, -16, 18, 16, 18, 0, -22, o.c); rect(g, -16, 4, 32, 9, '#ffffff'); circ(g, 0, -26, 6, '#ffd97a');
    ell(g, 0, 24, 26, 5, 'rgba(255,255,255,.5)');
  },
  crate(g, o) {
    rect(g, -26, -22, 52, 44, o.c); line(g, -26, -22, 26, 22, 4, 'rgba(0,0,0,.25)');
    line(g, 26, -22, -26, 22, 4, 'rgba(0,0,0,.25)'); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3;
    g.strokeRect(-26, -22, 52, 44);
  },
  barrel(g, o) {
    ell(g, 0, 0, 22, 30, o.c); rect(g, -22, -18, 44, 6, '#5a4632'); rect(g, -22, 12, 44, 6, '#5a4632');
  },
  gull(g, o) {
    ell(g, 0, 0, 20, 12, o.c); circ(g, 18, -10, 9, o.c);
    tri(g, 26, -10, 38, -7, 26, -4, '#f2a541'); circ(g, 20, -12, 2, '#222');
    line(g, -4, 11, -4, 24, 3, '#f2a541'); line(g, 6, 11, 6, 24, 3, '#f2a541');
    g.strokeStyle = '#c9d6dd'; g.lineWidth = 3; g.beginPath(); g.arc(-2, -2, 12, 0.4, 2.4); g.stroke();
  },
  lampPost(g, o) {
    rect(g, -3, -30, 6, 92, '#33526b'); circ(g, 0, -42, 15, o.c); circ(g, 0, -42, 22, 'rgba(255,217,122,.25)');
    rect(g, -10, 58, 20, 8, '#33526b');
  },
  flag(g, o) {
    line(g, -14, -26, -14, 30, 4, '#5a4632');
    g.fillStyle = o.c; g.beginPath(); g.moveTo(-14, -26); g.quadraticCurveTo(8, -32, 26, -20);
    g.quadraticCurveTo(8, -12, -14, -8); g.closePath(); g.fill();
  },
  wave(g, o) {
    g.strokeStyle = o.c; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath();
    g.moveTo(-34, 0); g.quadraticCurveTo(-17, -12, 0, 0); g.quadraticCurveTo(17, -12, 34, 0); g.stroke();
  },
  starfish(g, o) {
    g.fillStyle = o.c; g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 20;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill(); circ(g, 0, 0, 3.5, '#c96a2e');
  },
  fish(g, o) {
    ell(g, 0, 0, 26, 13, o.c); tri(g, -22, 0, -40, -14, -40, 14, '#d97f2e');
    circ(g, 14, -3, 3.4, '#222'); tri(g, -2, -10, 10, -22, 14, -8, '#d97f2e');
    ell(g, 0, 22, 30, 5, 'rgba(255,255,255,.55)');
  },
  window(g, o) {
    rrect(g, -62, -72, 124, 144, 8, '#8a5a33'); rect(g, -52, -62, 104, 124, o.c);
    circ(g, 28, -34, 15, '#ffcf4d'); ell(g, -24, -30, 26, 10, '#ffffff');
    ell(g, 0, 66, 70, 26, '#7cc46f'); line(g, 0, -62, 0, 62, 6, '#8a5a33'); line(g, -52, 0, 52, 0, 6, '#8a5a33');
  },
  curtain(g, o) {
    rect(g, -70, -6, 140, 8, '#8a5a33');
    for (const s of [-1, 1]) {
      g.fillStyle = o.c; g.beginPath();
      g.moveTo(s * 66, 0); g.lineTo(s * 30, 0); g.quadraticCurveTo(s * 44, 60, s * 34, 108);
      g.lineTo(s * 62, 108); g.quadraticCurveTo(s * 56, 54, s * 66, 0); g.fill();
    }
    tri(g, -66, 0, 66, 0, 0, 26, o.c);
  },
  clock(g, o) {
    circ(g, 0, 0, 38, '#8a5a33'); circ(g, 0, 0, 32, o.c);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circ(g, Math.sin(a) * 26, -Math.cos(a) * 26, 2.2, '#5a4632');
    }
    line(g, 0, 0, 0, -20, 4, '#33526b'); line(g, 0, 0, 14, 8, 4, '#bc4b51'); circ(g, 0, 0, 4, '#33526b');
  },
  picture(g, o) {
    rrect(g, -48, -38, 96, 76, 5, '#8a5a33'); rect(g, -40, -30, 80, 60, '#bfe6f2');
    circ(g, 22, -16, 10, '#ffcf4d'); tri(g, -40, 30, -8, -8, 14, 30, o.c); tri(g, -2, 30, 24, 2, 40, 30, '#3f7d52');
  },
  shelf(g, o) {
    rect(g, -72, 18, 144, 9, o.c); rect(g, -60, 27, 8, 18, o.c); rect(g, 52, 27, 8, 18, o.c);
  },
  bottle(g, o) {
    rrect(g, -11, -16, 22, 42, 6, o.c); rect(g, -5, -34, 10, 20, o.c); rect(g, -6, -40, 12, 7, '#8a5a33');
    rect(g, -11, 2, 22, 12, 'rgba(255,255,255,.75)');
  },
  hangLamp(g, o) {
    line(g, 0, -58, 0, -8, 3, '#5a4632'); tri(g, -36, 22, 36, 22, 12, -12, '#bc4b51');
    tri(g, -36, 22, -12, -12, 12, -12, '#a53f45'); circ(g, 0, 26, 9, o.c);
    circ(g, 0, 30, 26, 'rgba(255,217,122,.22)');
  },
  table(g, o) {
    ell(g, 0, -34, 150, 24, o.c); rect(g, -150, -36, 300, 10, '#96653a');
    rect(g, -128, -26, 12, 92, '#7c5a36'); rect(g, 116, -26, 12, 92, '#7c5a36');
    rect(g, -60, -26, 10, 80, '#8a6238'); rect(g, 52, -26, 10, 80, '#8a6238');
  },
  chair(g, o) {
    const f = o.flip ? -1 : 1;
    rect(g, f * 16 - 5, -64, 10, 84, o.c); rect(g, f * 16 - 5, -64, f * -34, 10, o.c);
    rect(g, f * 16 - 5, -34, f * -34, 9, o.c);
    rect(g, -34, 16, 72, 10, '#96653a'); rect(g, -30, 26, 9, 52, o.c); rect(g, 24, 26, 9, 52, o.c);
  },
  teapot(g, o) {
    ell(g, 0, 4, 34, 26, o.c); tri(g, -30, -4, -54, -20, -34, 12, o.c);
    g.strokeStyle = o.c; g.lineWidth = 8; g.beginPath(); g.arc(36, 0, 17, -1.2, 1.2); g.stroke();
    ell(g, 0, -22, 16, 7, o.c); circ(g, 0, -30, 6, '#5a4632');
    g.strokeStyle = 'rgba(120,120,120,.55)'; g.lineWidth = 3; g.beginPath();
    g.moveTo(-46, -26); g.quadraticCurveTo(-52, -40, -44, -50); g.stroke();
  },
  cup(g, o) {
    g.fillStyle = o.c; g.beginPath();
    g.moveTo(-17, -12); g.lineTo(17, -12); g.lineTo(13, 14); g.lineTo(-13, 14); g.closePath(); g.fill();
    g.strokeStyle = o.c; g.lineWidth = 5; g.beginPath(); g.arc(21, 0, 9, -1.2, 1.2); g.stroke();
    ell(g, 0, -12, 17, 4.5, '#6e4525'); ell(g, 0, 18, 22, 4, '#e8dcc3');
  },
  fruitBowl(g, o) {
    circ(g, -18, -16, 13, '#d64541'); circ(g, 4, -22, 14, '#f2a541'); circ(g, 24, -14, 12, '#7fb069');
    g.fillStyle = o.c; g.beginPath(); g.arc(0, -8, 40, 0.15, Math.PI - 0.15); g.closePath(); g.fill();
    rect(g, -16, 28, 32, 6, o.c);
  },
  bread(g, o) {
    ell(g, 0, 0, 34, 19, o.c); ell(g, 0, -6, 30, 14, '#e6b877');
    for (let i = -1; i < 2; i++) line(g, i * 16 - 6, -14, i * 16 + 4, -4, 3.5, '#b57a3a');
  },
  plant(g, o) {
    tri(g, -20, 14, 20, 14, 14, 52, '#b5542d'); rect(g, -23, 6, 46, 11, '#9c4726');
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42;
      ell(g, Math.cos(a) * 26, 6 + Math.sin(a) * 30, 9, 20, i % 2 ? o.c : '#3f7d52');
    }
  },
  cat(g, o) {
    ell(g, 0, 12, 32, 18, o.c); circ(g, -28, -8, 17, o.c);
    tri(g, -42, -18, -38, -34, -28, -20, o.c); tri(g, -24, -22, -16, -36, -12, -18, o.c);
    circ(g, -33, -10, 2.6, '#222'); circ(g, -22, -10, 2.6, '#222');
    tri(g, -29, -4, -25, -4, -27, 0, '#e86a92');
    g.strokeStyle = o.c; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath();
    g.moveTo(28, 16); g.quadraticCurveTo(52, 10, 48, -16); g.stroke();
    line(g, -16, 26, -16, 38, 8, o.c); line(g, 14, 26, 14, 38, 8, o.c);
  },
  rug(g, o) {
    ell(g, 0, 0, 150, 30, o.c); ell(g, 0, 0, 118, 21, '#e8a2a8'); ell(g, 0, 0, 78, 13, o.c);
  },
  kettle(g, o) {
    ell(g, 0, 6, 27, 24, o.c); tri(g, -24, 0, -44, -14, -28, 14, o.c);
    g.strokeStyle = '#5a6672'; g.lineWidth = 6; g.beginPath(); g.arc(0, -16, 20, Math.PI, 0); g.stroke();
    circ(g, 0, -20, 5, '#5a6672');
  },
  book(g, o) {
    rrect(g, -16, -26, 34, 52, 4, o.c); rect(g, -16, -26, 7, 52, 'rgba(0,0,0,.25)');
    rect(g, -4, -16, 16, 5, '#f6ead2'); rect(g, -4, -6, 16, 5, '#f6ead2');
  },
  mouse(g, o) {
    ell(g, 0, 4, 24, 13, o.c); circ(g, -20, -4, 11, o.c);
    circ(g, -26, -14, 7, o.c); circ(g, -26, -14, 3.5, '#e8a2a8');
    circ(g, -24, -6, 2.2, '#222'); tri(g, -32, -2, -42, 2, -32, 5, '#e8a2a8');
    g.strokeStyle = '#e8a2a8'; g.lineWidth = 3.5; g.beginPath();
    g.moveTo(22, 8); g.quadraticCurveTo(46, 14, 52, -4); g.stroke();
  },
  tree(g, o) {
    rect(g, -9, 30, 18, 88, '#7c5a36');
    circ(g, 0, -34, 62, o.c); circ(g, -46, 6, 42, o.c); circ(g, 46, 6, 42, o.c); circ(g, 0, 18, 50, o.c);
    circ(g, -24, -50, 30, 'rgba(255,255,255,.14)');
  },
  apples(g, o) {
    const pts = [[-38, -52], [6, -68], [42, -40], [-52, -8], [28, -6], [-12, -26], [52, -70]];
    for (const [x, y] of pts) { circ(g, x, y, 9, o.c); ell(g, x + 6, y - 9, 6, 3.5, '#3f7d52'); }
  },
  bench(g, o) {
    rect(g, -78, -34, 156, 10, o.c); rect(g, -78, -14, 156, 10, o.c); rect(g, -82, 12, 164, 11, '#96653a');
    rect(g, -70, -44, 9, 66, '#6e4525'); rect(g, 61, -44, 9, 66, '#6e4525');
    rect(g, -66, 23, 10, 34, '#5a4632'); rect(g, 56, 23, 10, 34, '#5a4632');
  },
  umbrella(g, o) {
    line(g, 0, -6, 0, 74, 5, '#5a4632');
    g.fillStyle = o.c; g.beginPath(); g.arc(0, 0, 74, Math.PI, 0);
    for (let i = 0; i < 5; i++) g.arc(59 - i * 29.6, 0, 14.8, 0, Math.PI);
    g.closePath(); g.fill(); line(g, 0, -74, 0, -88, 4, '#5a4632');
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; g.beginPath();
    g.moveTo(0, -72); g.quadraticCurveTo(-30, -40, -44, -2); g.stroke();
    g.beginPath(); g.moveTo(0, -72); g.quadraticCurveTo(30, -40, 44, -2); g.stroke();
  },
  blanket(g, o) {
    g.save(); g.transform(1, 0, -0.22, 0.42, 0, 0);
    rect(g, -86, -52, 172, 104, o.c);
    for (let i = 0; i < 4; i++) rect(g, -86 + i * 43, -52, 21, 104, 'rgba(255,255,255,.55)');
    for (let i = 0; i < 3; i++) rect(g, -86, -52 + i * 35, 172, 17, 'rgba(255,255,255,.35)');
    g.restore();
  },
  basket(g, o) {
    tri(g, -30, -6, 30, -6, 22, 30, o.c); tri(g, -30, -6, -22, 30, 22, 30, '#96653a');
    g.strokeStyle = '#8a5a33'; g.lineWidth = 6; g.beginPath(); g.arc(0, -6, 28, Math.PI, 0); g.stroke();
    circ(g, -12, -14, 10, '#d64541'); circ(g, 10, -16, 11, '#f2a541'); rect(g, -30, -12, 60, 8, '#8a5a33');
  },
  dog(g, o) {
    ell(g, 0, 6, 34, 19, o.c); circ(g, -34, -12, 18, o.c);
    ell(g, -46, -6, 8, 16, '#a9713f'); ell(g, -50, 2, 12, 8, '#e8c39a');
    circ(g, -38, -16, 3, '#222'); circ(g, -56, 0, 4.5, '#333');
    rect(g, -30, 2, 9, 16, '#bc4b51');
    line(g, -18, 20, -18, 40, 9, o.c); line(g, 18, 20, 18, 40, 9, o.c);
    g.strokeStyle = o.c; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath();
    g.moveTo(32, 0); g.quadraticCurveTo(52, -14, 46, -30); g.stroke();
  },
  kite(g, o) {
    tri(g, 0, -42, 30, 0, 0, 48, o.c); tri(g, 0, -42, -30, 0, 0, 48, '#f2c14e');
    line(g, -30, 0, 30, 0, 2.5, 'rgba(0,0,0,.25)');
    g.strokeStyle = '#5a4632'; g.lineWidth = 2.5; g.beginPath();
    g.moveTo(0, 48); g.quadraticCurveTo(-16, 78, 4, 104); g.stroke();
    tri(g, -8, 70, 6, 76, -4, 84, '#3e7cb1'); tri(g, -4, 94, 10, 100, 0, 108, '#e86a92');
  },
  balloon(g, o) {
    ell(g, 0, -16, 24, 30, o.c); ell(g, -8, -28, 8, 13, 'rgba(255,255,255,.45)');
    tri(g, -5, 13, 5, 13, 0, 22, o.c);
    g.strokeStyle = '#5a4632'; g.lineWidth = 2; g.beginPath();
    g.moveTo(0, 22); g.quadraticCurveTo(10, 44, -2, 66); g.stroke();
  },
  butterfly(g, o) {
    ell(g, -16, -10, 17, 12, o.c); ell(g, 16, -10, 17, 12, o.c);
    ell(g, -13, 10, 13, 10, o.c); ell(g, 13, 10, 13, 10, o.c);
    circ(g, -17, -11, 4.5, '#ffffff'); circ(g, 17, -11, 4.5, '#ffffff');
    ell(g, 0, 0, 4.5, 17, '#333');
    g.strokeStyle = '#333'; g.lineWidth = 2; g.beginPath();
    g.moveTo(0, -15); g.quadraticCurveTo(-10, -28, -16, -30);
    g.moveTo(0, -15); g.quadraticCurveTo(10, -28, 16, -30); g.stroke();
  },
  bee(g, o) {
    ell(g, 0, 0, 19, 14, o.c);
    rect(g, -8, -13, 7, 26, '#333'); rect(g, 5, -12, 7, 24, '#333');
    ell(g, -4, -18, 13, 7, 'rgba(255,255,255,.8)'); ell(g, 8, -17, 11, 6, 'rgba(255,255,255,.65)');
    circ(g, -15, -3, 2.6, '#222');
  },
  wateringCan(g, o) {
    rrect(g, -24, -16, 48, 40, 7, o.c);
    g.strokeStyle = o.c; g.lineWidth = 9; g.beginPath(); g.arc(0, -16, 22, Math.PI, 0); g.stroke();
    line(g, -22, 2, -48, -18, 10, o.c); ell(g, -52, -21, 11, 7, '#3f6d58');
    line(g, 24, -6, 42, -22, 8, o.c);
  },
  mushroom(g, o) {
    rect(g, -10, 2, 20, 26, '#f6ead2');
    g.fillStyle = o.c; g.beginPath(); g.arc(0, 4, 30, Math.PI, 0); g.closePath(); g.fill();
    circ(g, -14, -12, 5, '#fff'); circ(g, 10, -18, 6, '#fff'); circ(g, 16, -4, 4, '#fff');
  },
  birdhouse(g, o) {
    rect(g, -26, -20, 52, 58, o.c); tri(g, -34, -20, 34, -20, 0, -48, '#b5542d');
    circ(g, 0, -2, 11, '#5a4632'); line(g, -12, 20, 12, 20, 5, '#8a5a33');
    rect(g, -4, 38, 8, 34, '#7c5a36');
  },
  flowers(g, o) {
    for (let i = 0; i < 7; i++) {
      const x = -54 + i * 18, y = (i % 3) * 10 - 8;
      line(g, x, y + 8, x, y + 30, 3.5, '#3f7d52');
      for (let p = 0; p < 5; p++) {
        const a = p * Math.PI * 2 / 5;
        circ(g, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, o.c);
      }
      circ(g, x, y, 4.5, '#ffcf4d');
    }
  },
  fence(g, o) {
    for (const seg of [[-262, -150], [150, 262]]) {
      rect(g, seg[0], -6, seg[1] - seg[0], 7, o.c); rect(g, seg[0], 14, seg[1] - seg[0], 7, o.c);
      for (let x = seg[0] + 4; x < seg[1]; x += 24) {
        rect(g, x, -18, 11, 46, o.c); tri(g, x, -18, x + 11, -18, x + 5.5, -27, o.c);
      }
    }
  },
  hedgehog(g, o) {
    g.fillStyle = o.c; g.beginPath(); g.arc(2, 8, 30, Math.PI, 0); g.closePath(); g.fill();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + i * Math.PI / 8;
      line(g, 2 + Math.cos(a) * 24, 8 + Math.sin(a) * 24, 2 + Math.cos(a) * 38, 8 + Math.sin(a) * 38, 4, '#6e5238');
    }
    ell(g, -30, 2, 13, 10, '#e8c39a'); circ(g, -36, -2, 2.6, '#222'); circ(g, -44, 4, 3.4, '#333');
    line(g, -14, 10, -14, 20, 6, '#6e5238'); line(g, 16, 10, 16, 20, 6, '#6e5238');
  },
  planet(g, o) {
    circ(g, 0, 0, 74, o.c);
    ell(g, -26, -18, 30, 16, '#5da271'); ell(g, 30, 22, 34, 18, '#5da271'); ell(g, 8, -44, 22, 11, '#7cc46f');
    g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 7; g.beginPath();
    g.arc(0, 0, 62, 0.5, 1.7); g.stroke(); g.beginPath(); g.arc(0, 0, 54, 3.4, 4.4); g.stroke();
  },
  moon(g, o) {
    circ(g, 0, 0, 34, o.c); circ(g, -12, -8, 8, 'rgba(0,0,0,.12)'); circ(g, 12, 12, 6, 'rgba(0,0,0,.12)');
    circ(g, 16, -16, 5, 'rgba(0,0,0,.1)');
  },
  rocket(g, o) {
    g.save(); g.rotate(0.5);
    ell(g, 0, -8, 27, 58, '#f4f6f8'); tri(g, -27, -34, 27, -34, 0, -84, o.c);
    circ(g, 0, -26, 13, '#3e7cb1'); circ(g, 0, -26, 9, '#bfe6f2');
    tri(g, -24, 18, -52, 58, -22, 52, o.c); tri(g, 24, 18, 52, 58, 22, 52, o.c);
    rect(g, -24, 34, 48, 12, o.c);
    tri(g, -13, 48, 13, 48, 0, 92, '#ffb340'); tri(g, -7, 48, 7, 48, 0, 76, '#ffe29a');
    g.restore();
  },
  satellite(g, o) {
    rect(g, -18, -16, 36, 32, o.c); circ(g, 0, 0, 8, '#e4572e');
    rect(g, -78, -13, 52, 26, '#3e7cb1'); rect(g, 26, -13, 52, 26, '#3e7cb1');
    for (let i = 0; i < 3; i++) { line(g, -64 + i * 16, -13, -64 + i * 16, 13, 2, '#bfe6f2'); line(g, 40 + i * 16, -13, 40 + i * 16, 13, 2, '#bfe6f2'); }
    line(g, 0, 16, 0, 38, 4, o.c); circ(g, 0, 44, 6, '#ffd97a');
  },
  station(g, o) {
    rect(g, -120, -22, 240, 44, o.c); rect(g, -34, -58, 68, 116, '#b9c6cc');
    circ(g, 0, 0, 24, '#8fa5ae'); circ(g, 0, 0, 15, '#bfe6f2');
    for (let i = 0; i < 5; i++) { circ(g, -96 + i * 24, 0, 7, '#ffd97a'); }
    for (let i = 0; i < 3; i++) circ(g, 58 + i * 26, 0, 7, '#ffd97a');
    rect(g, -150, -14, 30, 28, '#3e7cb1'); rect(g, 120, -14, 30, 28, '#3e7cb1');
    rect(g, -120, 22, 240, 7, '#e4572e');
  },
  astronaut(g, o) {
    circ(g, 0, -34, 21, o.c); ell(g, 0, -32, 14, 11, '#33526b'); ell(g, -5, -36, 6, 4, '#bfe6f2');
    rrect(g, -19, -14, 38, 46, 12, o.c); rect(g, -12, -4, 24, 16, '#cfd8dc');
    circ(g, -6, 4, 3.5, '#e4572e'); circ(g, 5, 4, 3.5, '#2a9d8f');
    line(g, -19, -6, -40, 18, 13, o.c); line(g, 19, -6, 38, -24, 13, o.c);
    line(g, -10, 30, -16, 58, 14, o.c); line(g, 10, 30, 22, 54, 14, o.c);
    rect(g, -27, 52, 20, 10, '#e4572e'); rect(g, 14, 48, 20, 10, '#e4572e');
  },
  comet(g, o) {
    circ(g, 26, 10, 13, o.c); circ(g, 26, 10, 8, '#ffffff');
    for (let i = 0; i < 4; i++) line(g, 18, 4 + i * 5, -52 - i * 8, -22 + i * 9, 4 - i * 0.6, 'rgba(191,230,242,.75)');
  },
  antenna(g, o) {
    line(g, 0, 44, 0, -30, 6, '#9aa5b1');
    g.strokeStyle = '#cfd8dc'; g.lineWidth = 5; g.beginPath(); g.arc(0, -38, 30, 0.5, 2.6); g.stroke();
    line(g, 0, -38, 22, -58, 4, '#cfd8dc'); circ(g, 26, -62, 7, o.c); circ(g, 26, -62, 13, 'rgba(228,87,46,.3)');
  },
  star(g, o) {
    g.fillStyle = o.c; g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = i % 2 ? 6 : 17;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill();
  },
  pod(g, o) {
    ell(g, 0, 0, 40, 30, o.c); ell(g, 0, -12, 26, 17, '#bfe6f2');
    rect(g, -40, 12, 80, 9, 'rgba(0,0,0,.22)');
    tri(g, -34, 18, -52, 40, -26, 34, o.c); tri(g, 34, 18, 52, 40, 26, 34, o.c);
    circ(g, -18, 6, 4, '#ffd97a'); circ(g, 18, 6, 4, '#ffd97a');
  },
  telescope(g, o) {
    g.save(); g.rotate(-0.6); rrect(g, -52, -13, 104, 26, 10, o.c);
    rect(g, 34, -16, 20, 32, '#8a5a33'); rect(g, -60, -8, 12, 16, '#5a4632'); g.restore();
    line(g, 0, 10, -26, 52, 6, '#9aa5b1'); line(g, 0, 10, 26, 52, 6, '#9aa5b1'); line(g, 0, 10, 0, 54, 6, '#9aa5b1');
  },
  ringPlanet(g, o) {
    circ(g, 0, 0, 34, o.c); ell(g, -10, -8, 16, 8, 'rgba(255,255,255,.35)');
    g.strokeStyle = '#f2d5a0'; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 4, 58, 16, -0.28, 0, 7); g.stroke();
  },
  ufo(g, o) {
    ell(g, 0, 6, 52, 17, '#9aa5b1'); ell(g, 0, -8, 28, 18, o.c);
    circ(g, 0, -14, 8, '#7fb069'); circ(g, -3, -16, 2, '#222'); circ(g, 4, -16, 2, '#222');
    for (let i = 0; i < 5; i++) circ(g, -36 + i * 18, 12, 4.5, i % 2 ? '#ffd97a' : '#e86a92');
    tri(g, -22, 20, 22, 20, 40, 66, 'rgba(255,233,163,.35)'); tri(g, -22, 20, -40, 66, 40, 66, 'rgba(255,233,163,.18)');
  },
  stall(g, o) {
    rect(g, -70, -30, 140, 96, '#6e4a3a'); rect(g, -78, 34, 156, 16, '#8a5a33');
    for (let i = 0; i < 6; i++) tri(g, -84 + i * 28, -34, -56 + i * 28, -34, -70 + i * 28, -74, i % 2 ? '#f6ead2' : o.c);
    rect(g, -84, -38, 168, 8, 'rgba(0,0,0,.2)');
    rect(g, -56, -18, 112, 44, 'rgba(255,217,122,.16)');
  },
  lantern(g, o) {
    line(g, 0, -46, 0, -26, 2.5, '#d9c9a8');
    ell(g, 0, 0, 21, 27, o.c); ell(g, 0, 0, 21, 27, 'rgba(255,217,122,.18)');
    g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 2;
    for (const dx of [-12, 0, 12]) { g.beginPath(); g.ellipse(dx * 0.4, 0, Math.abs(dx) + 4, 27, 0, 0, 7); g.stroke(); }
    rect(g, -9, -31, 18, 7, '#8a5a33'); rect(g, -9, 24, 18, 7, '#8a5a33');
    line(g, 0, 31, 0, 46, 3, '#e0a458');
  },
  sign(g, o) {
    rrect(g, -42, -24, 84, 48, 8, o.c); g.strokeStyle = '#8a5a33'; g.lineWidth = 4;
    g.beginPath(); g.roundRect(-42, -24, 84, 48, 8); g.stroke();
    circ(g, -20, 0, 11, '#bc4b51'); line(g, 0, -10, 28, -10, 5, '#5a4632'); line(g, 0, 4, 28, 4, 5, '#5a4632');
    line(g, 0, 16, 18, 16, 5, '#5a4632');
  },
  jars(g, o) {
    for (let i = 0; i < 4; i++) {
      const x = -48 + i * 32;
      rrect(g, x - 13, -24 + (i % 2) * 6, 26, 46, 7, ['#e4572e', '#f2c14e', '#7fb069', '#bc4b51'][i]);
      rect(g, x - 14, -30 + (i % 2) * 6, 28, 8, '#8a5a33');
    }
  },
  fruitPile(g, o) {
    const cols = [o.c, '#f2a541', '#d64541', '#7fb069', '#f2c14e'];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++)
      circ(g, -44 + i * 22 + r * 11, 16 - r * 19, 12, cols[(i + r) % 5]);
    tri(g, -62, 24, 62, 24, 44, 44, '#8a5a33'); tri(g, -62, 24, -44, 44, 44, 44, '#7c4f2a');
  },
  buns(g, o) {
    ell(g, 0, 22, 58, 13, '#9aa5b1');
    for (let i = 0; i < 5; i++) {
      const x = -40 + i * 20, y = 6 - (i % 2) * 12;
      circ(g, x, y, 15, o.c); g.strokeStyle = '#d9b98a'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(x, y - 3, 7, 0.4, 2.6); g.stroke();
    }
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.beginPath();
    g.moveTo(-20, -26); g.quadraticCurveTo(-26, -40, -18, -50);
    g.moveTo(14, -28); g.quadraticCurveTo(8, -42, 16, -52); g.stroke();
  },
  bike(g, o) {
    g.strokeStyle = '#2e2a33'; g.lineWidth = 5;
    g.beginPath(); g.arc(-38, 22, 24, 0, 7); g.stroke();
    g.beginPath(); g.arc(42, 22, 24, 0, 7); g.stroke();
    line(g, -38, 22, -8, -16, 5, o.c); line(g, -8, -16, 34, -18, 5, o.c);
    line(g, 34, -18, 42, 22, 5, o.c); line(g, -8, -16, 2, 22, 5, o.c); line(g, 2, 22, 42, 22, 4, o.c);
    line(g, -16, -22, 2, -22, 6, '#5a4632'); line(g, 34, -18, 30, -34, 5, '#2e2a33');
    line(g, 20, -36, 42, -32, 5, '#2e2a33'); circ(g, 2, 22, 8, '#9aa5b1');
  },
  person(g, o) {
    circ(g, 0, -46, 15, '#e8c39a'); ell(g, 0, -56, 16, 9, '#3a2e28');
    rrect(g, -17, -32, 34, 54, 12, o.c);
    line(g, -17, -20, -32, 14, 11, o.c); line(g, 17, -20, 30, 10, 11, o.c);
    line(g, -9, 20, -12, 56, 12, '#3a3f5c'); line(g, 9, 20, 14, 56, 12, '#3a3f5c');
    rect(g, 24, 8, 20, 26, '#f2c14e');
  },
  stringLights(g, o) {
    g.strokeStyle = 'rgba(240,220,180,.8)'; g.lineWidth = 2.5; g.beginPath();
    g.moveTo(-260, -30); g.quadraticCurveTo(0, 34, 260, -30); g.stroke();
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = -260 + t * 520;
      const y = -30 + 2 * t * (1 - t) * 64 + 6;
      circ(g, x, y, 6, ['#ffd97a', '#e86a92', '#8fd0c5', '#f2a541'][i % 4]);
      circ(g, x, y, 11, 'rgba(255,217,122,.18)');
    }
  },
  owl(g, o) {
    ell(g, 0, 4, 22, 28, o.c); ell(g, 0, 12, 14, 18, '#e8dcc3');
    tri(g, -20, -20, -12, -34, -6, -20, o.c); tri(g, 20, -20, 12, -34, 6, -20, o.c);
    circ(g, -9, -10, 8, '#fff'); circ(g, 9, -10, 8, '#fff');
    circ(g, -9, -10, 3.6, '#222'); circ(g, 9, -10, 3.6, '#222');
    tri(g, -4, -2, 4, -2, 0, 5, '#f2a541');
    line(g, -20, 30, 20, 30, 6, '#6e4525');
  },
  cabin(g, o) {
    rect(g, -104, -30, 208, 128, o.c);
    for (let i = 0; i < 5; i++) line(g, -104, -6 + i * 26, 104, -6 + i * 26, 3, 'rgba(0,0,0,.22)');
    tri(g, -126, -28, 126, -28, 0, -112, '#6e4525');
    tri(g, -126, -28, 0, -112, 126, -28, 'rgba(255,255,255,.0)');
    g.fillStyle = '#f4f9fc'; g.beginPath();
    g.moveTo(-126, -28); g.lineTo(0, -112); g.lineTo(126, -28); g.lineTo(104, -28);
    g.lineTo(0, -94); g.lineTo(-104, -28); g.closePath(); g.fill();
    rect(g, 62, -104, 26, 52, '#7c5a36'); rect(g, 58, -110, 34, 10, '#f4f9fc');
    rect(g, -26, 22, 52, 76, '#5a3d24'); circ(g, 16, 62, 4, '#ffd97a');
    rect(g, -88, 6, 42, 42, '#ffd97a'); rect(g, 48, 6, 42, 42, '#ffd97a');
    line(g, -67, 6, -67, 48, 4, '#5a3d24'); line(g, -88, 27, -46, 27, 4, '#5a3d24');
    line(g, 69, 6, 69, 48, 4, '#5a3d24'); line(g, 48, 27, 90, 27, 4, '#5a3d24');
  },
  smoke(g, o) {
    circ(g, 0, 26, 15, o.c); circ(g, 14, 2, 19, o.c); circ(g, 34, -26, 24, o.c); circ(g, 60, -52, 28, 'rgba(223,230,234,.8)');
  },
  pine(g, o) {
    rect(g, -7, 66, 14, 40, '#6e4525');
    tri(g, -58, 74, 58, 74, 0, -6, o.c); tri(g, -46, 26, 46, 26, 0, -52, o.c);
    tri(g, -33, -22, 33, -22, 0, -96, o.c);
    g.fillStyle = 'rgba(255,255,255,.85)';
    tri(g, -20, -58, 20, -58, 0, -96, '#f4f9fc');
    ell(g, -30, 40, 20, 6, 'rgba(255,255,255,.7)'); ell(g, 28, 62, 22, 6, 'rgba(255,255,255,.7)');
  },
  snowman(g, o) {
    circ(g, 0, 42, 40, o.c); circ(g, 0, -12, 29, o.c); circ(g, 0, -52, 21, o.c);
    circ(g, -7, -56, 3, '#222'); circ(g, 7, -56, 3, '#222');
    tri(g, 0, -50, 30, -45, 0, -42, '#f08a4b');
    circ(g, 0, -18, 3.6, '#333'); circ(g, 0, -4, 3.6, '#333'); circ(g, 0, 34, 4, '#333'); circ(g, 0, 50, 4, '#333');
    line(g, -26, -16, -58, -38, 6, '#7c5a36'); line(g, 26, -16, 56, -44, 6, '#7c5a36');
    rect(g, -16, -84, 32, 8, '#33526b'); rect(g, -12, -108, 24, 26, '#33526b');
  },
  scarf(g, o) {
    rrect(g, -24, -12, 48, 17, 8, o.c); rrect(g, 8, 2, 15, 42, 6, o.c);
    line(g, 8, 34, 23, 34, 4, 'rgba(255,255,255,.6)'); line(g, -24, -4, 24, -4, 4, 'rgba(255,255,255,.45)');
  },
  sled(g, o) {
    rect(g, -52, -12, 104, 11, o.c);
    for (let i = 0; i < 4; i++) rect(g, -46 + i * 28, -26, 8, 16, '#8a5a33');
    g.strokeStyle = '#5a4632'; g.lineWidth = 6; g.beginPath();
    g.moveTo(-58, 16); g.lineTo(46, 16); g.quadraticCurveTo(66, 16, 64, -4); g.stroke();
    line(g, -40, 0, -40, 16, 6, '#5a4632'); line(g, 30, 0, 30, 16, 6, '#5a4632');
    circ(g, -18, -34, 15, '#bc4b51'); circ(g, 14, -36, 13, '#2a9d8f');
  },
  gift(g, o) {
    rect(g, -24, -16, 48, 42, o.c); rect(g, -28, -26, 56, 13, o.c);
    rect(g, -5, -26, 10, 52, '#f6ead2');
    ell(g, -11, -34, 11, 7, '#f6ead2'); ell(g, 11, -34, 11, 7, '#f6ead2');
  },
  deer(g, o) {
    ell(g, 0, 8, 38, 21, o.c); circ(g, -38, -22, 15, o.c);
    ell(g, -50, -14, 11, 8, '#e8c39a'); circ(g, -42, -26, 3, '#222'); circ(g, -58, -16, 4, '#333');
    ell(g, -28, -34, 7, 12, o.c);
    g.strokeStyle = '#8a6238'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-42, -34); g.quadraticCurveTo(-52, -58, -66, -66);
    g.moveTo(-50, -50); g.lineTo(-64, -52); g.moveTo(-46, -42); g.lineTo(-58, -36);
    g.moveTo(-32, -36); g.quadraticCurveTo(-30, -60, -40, -74); g.moveTo(-32, -54); g.lineTo(-46, -60);
    g.stroke();
    line(g, -24, 24, -26, 58, 9, o.c); line(g, 24, 24, 26, 58, 9, o.c);
    circ(g, -8, 2, 5, 'rgba(255,255,255,.75)'); circ(g, 14, 12, 4.5, 'rgba(255,255,255,.75)');
    tri(g, 36, -4, 48, 8, 34, 14, '#f6ead2');
  },
  snowballs(g, o) {
    circ(g, -26, 10, 19, o.c); circ(g, 8, 14, 23, o.c); circ(g, 38, 12, 16, o.c); circ(g, 4, -12, 16, o.c);
    g.strokeStyle = 'rgba(140,170,195,.6)'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(8, 14, 23, 0.4, 2.2); g.stroke();
  },
  wreath(g, o) {
    g.strokeStyle = o.c; g.lineWidth = 15; g.beginPath(); g.arc(0, -38, 21, 0, 7); g.stroke();
    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 7;
      circ(g, Math.cos(a) * 21, -38 + Math.sin(a) * 21, 4.2, '#d64541');
    }
    tri(g, -8, -12, 0, -20, 0, -6, '#bc4b51'); tri(g, 8, -12, 0, -20, 0, -6, '#bc4b51');
  },
  icicles(g, o) {
    for (let i = 0; i < 9; i++) {
      const x = -104 + i * 26, len = 20 + (i % 3) * 13;
      tri(g, x - 7, 0, x + 7, 0, x, len, o.c);
    }
  },
  fox(g, o) {
    ell(g, 0, 8, 34, 18, o.c); circ(g, -34, -10, 17, o.c);
    tri(g, -48, -20, -44, -38, -34, -24, o.c); tri(g, -30, -24, -22, -40, -16, -22, o.c);
    ell(g, -46, 0, 12, 8, '#f6ead2'); circ(g, -38, -13, 3, '#222'); circ(g, -56, -2, 4, '#333');
    ell(g, 0, 16, 26, 10, '#f6ead2');
    g.fillStyle = o.c; g.beginPath();
    g.moveTo(30, 0); g.quadraticCurveTo(64, -8, 62, 16); g.quadraticCurveTo(46, 30, 30, 18);
    g.closePath(); g.fill(); ell(g, 58, 12, 11, 9, '#f6ead2');
    line(g, -18, 22, -18, 40, 8, '#5a3d24'); line(g, 18, 22, 18, 40, 8, '#5a3d24');
  },
};

export const PAINTER_KINDS = Object.keys(P);

export function drawObject(g, ob) {
  const fn = P[ob.kind];
  if (!fn) return false;
  g.save();
  g.translate(ob.x, ob.y);
  g.scale(ob.s, ob.s);
  fn(g, ob);
  g.restore();
  return true;
}
