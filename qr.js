/* QR-Encoder, uebernommen aus Spielesammlung/index.html (LIVE-QUIZ: QR-Code):
   Byte-Modus, Stufe M, Versionen 1 bis 10 (bis 213 Byte). */
var QR_ECC_M    = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
var QR_BLOECKE_M = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

function qrRohModule(ver){
  var r = (16 * ver + 128) * ver + 64;
  if(ver >= 2){
    var na = Math.floor(ver / 7) + 2;
    r -= (25 * na - 10) * na - 55;
    if(ver >= 7) r -= 36;
  }
  return r;
}

function qrDatenBytes(ver){
  return Math.floor(qrRohModule(ver) / 8) - QR_ECC_M[ver] * QR_BLOECKE_M[ver];
}

function qrMal(x, y){
  var z = 0;
  for(var i = 7; i >= 0; i--){
    z = (z << 1) ^ ((z >>> 7) * 0x11D);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
}

function qrTeiler(grad){
  var r = [], i, j, wurzel = 1;
  for(i = 0; i < grad - 1; i++) r.push(0);
  r.push(1);
  for(i = 0; i < grad; i++){
    for(j = 0; j < r.length; j++){
      r[j] = qrMal(r[j], wurzel);
      if(j + 1 < r.length) r[j] ^= r[j + 1];
    }
    wurzel = qrMal(wurzel, 2);
  }
  return r;
}

function qrRest(daten, teiler){
  var r = [], i, j;
  for(i = 0; i < teiler.length; i++) r.push(0);
  for(i = 0; i < daten.length; i++){
    var faktor = daten[i] ^ r.shift();
    r.push(0);
    for(j = 0; j < teiler.length; j++) r[j] ^= qrMal(teiler[j], faktor);
  }
  return r;
}

function qrUtf8(s){
  var b = [], i, c;
  for(i = 0; i < s.length; i++){
    c = s.charCodeAt(i);
    if(c < 0x80) b.push(c);
    else if(c < 0x800) b.push(0xC0 | (c >> 6), 0x80 | (c & 63));
    else b.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return b;
}

/* Raster mit allen Funktionsmustern (Finder, Taktlinien, Ausrichtung,
   Format mit Maske 0, Version). fkt markiert, was keine Daten traegt;
   das braucht auch der Leser. */
function qrGeruest(ver){
  var i, j, x, y;
  var n = ver * 4 + 17, mod = [], fkt = [];
  for(y = 0; y < n; y++){
    mod.push([]); fkt.push([]);
    for(x = 0; x < n; x++){ mod[y].push(false); fkt[y].push(false); }
  }
  function setze(px, py, dunkel){ mod[py][px] = dunkel; fkt[py][px] = true; }

  for(i = 0; i < n; i++){ setze(6, i, i % 2 === 0); setze(i, 6, i % 2 === 0); }

  function finder(cx, cy){
    for(var dy = -4; dy <= 4; dy++) for(var dx = -4; dx <= 4; dx++){
      var d = Math.max(Math.abs(dx), Math.abs(dy)), px = cx + dx, py = cy + dy;
      if(px >= 0 && px < n && py >= 0 && py < n) setze(px, py, d !== 2 && d !== 4);
    }
  }
  finder(3, 3); finder(n - 4, 3); finder(3, n - 4);

  var pos = [];
  if(ver > 1){
    var na = Math.floor(ver / 7) + 2;
    var schritt = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2;
    pos = [6];
    for(var p = n - 7; pos.length < na; p -= schritt) pos.splice(1, 0, p);
  }
  for(i = 0; i < pos.length; i++) for(j = 0; j < pos.length; j++){
    if((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
    for(var ay = -2; ay <= 2; ay++) for(var ax = -2; ax <= 2; ax++){
      setze(pos[i] + ax, pos[j] + ay, Math.max(Math.abs(ax), Math.abs(ay)) !== 1);
    }
  }

  function formatBits(maske){
    var d = (0 << 3) | maske, r = d;   /* Stufe M hat die Kennung 00 */
    for(var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    var b = ((d << 10) | r) ^ 0x5412;
    function bit(q){ return ((b >>> q) & 1) !== 0; }
    for(q = 0; q <= 5; q++) setze(8, q, bit(q));
    setze(8, 7, bit(6)); setze(8, 8, bit(7)); setze(7, 8, bit(8));
    for(q = 9; q < 15; q++) setze(14 - q, 8, bit(q));
    for(q = 0; q < 8; q++) setze(n - 1 - q, 8, bit(q));
    for(q = 8; q < 15; q++) setze(8, n - 15 + q, bit(q));
    setze(8, n - 8, true);
  }
  formatBits(0);

  if(ver >= 7){
    var vr = ver;
    for(i = 0; i < 12; i++) vr = (vr << 1) ^ ((vr >>> 11) * 0x1F25);
    var vb = (ver << 12) | vr;
    for(i = 0; i < 18; i++){
      var vbit = ((vb >>> i) & 1) !== 0, va = n - 11 + i % 3, vc = Math.floor(i / 3);
      setze(va, vc, vbit); setze(vc, va, vbit);
    }
  }
  return {n:n, mod:mod, fkt:fkt, formatBits:formatBits};
}

function qrMatrix(text){
  var bytes = qrUtf8(text), ver, i, j, x, y;
  for(ver = 1; ver <= 10; ver++){
    if(4 + (ver < 10 ? 8 : 16) + 8 * bytes.length <= qrDatenBytes(ver) * 8) break;
  }
  if(ver > 10) return null;

  /* Bitstrom: Modus, Laenge, Daten, Terminator, Fuellbytes */
  var bits = [];
  function schreibe(wert, n){ for(var k = n - 1; k >= 0; k--) bits.push((wert >>> k) & 1); }
  schreibe(4, 4);
  schreibe(bytes.length, ver < 10 ? 8 : 16);
  for(i = 0; i < bytes.length; i++) schreibe(bytes[i], 8);
  var kap = qrDatenBytes(ver) * 8;
  schreibe(0, Math.min(4, kap - bits.length));
  while(bits.length % 8) bits.push(0);
  for(var pad = 0xEC; bits.length < kap; pad ^= 0xEC ^ 0x11) schreibe(pad, 8);
  var daten = [];
  for(i = 0; i < bits.length; i += 8){
    var w = 0;
    for(j = 0; j < 8; j++) w = (w << 1) | bits[i + j];
    daten.push(w);
  }

  /* Bloecke mit Fehlerkorrektur, dann spaltenweise verschraenkt */
  var nb = QR_BLOECKE_M[ver], eccLen = QR_ECC_M[ver];
  var roh = Math.floor(qrRohModule(ver) / 8);
  var kurz = nb - roh % nb, kurzLen = Math.floor(roh / nb);
  var teiler = qrTeiler(eccLen), bloecke = [], k = 0;
  for(i = 0; i < nb; i++){
    var dat = daten.slice(k, k + kurzLen - eccLen + (i < kurz ? 0 : 1));
    k += dat.length;
    var ecc = qrRest(dat, teiler);
    if(i < kurz) dat.push(0);
    bloecke.push(dat.concat(ecc));
  }
  var cw = [];
  for(i = 0; i < bloecke[0].length; i++){
    for(j = 0; j < bloecke.length; j++){
      if(i !== kurzLen - eccLen || j >= kurz) cw.push(bloecke[j][i]);
    }
  }

  /* Raster und Funktionsmuster */
  var g = qrGeruest(ver), n = g.n, mod = g.mod, fkt = g.fkt, formatBits = g.formatBits;

  /* Daten im Zickzack von rechts unten */
  var bi = 0;
  for(var rechts = n - 1; rechts >= 1; rechts -= 2){
    if(rechts === 6) rechts = 5;
    for(var v = 0; v < n; v++) for(j = 0; j < 2; j++){
      x = rechts - j;
      var hoch = ((rechts + 1) & 2) === 0;
      y = hoch ? n - 1 - v : v;
      if(!fkt[y][x] && bi < cw.length * 8){
        mod[y][x] = ((cw[bi >>> 3] >>> (7 - (bi & 7))) & 1) !== 0;
        bi++;
      }
    }
  }

  function maskiere(m){
    for(var my = 0; my < n; my++) for(var mx = 0; mx < n; mx++){
      if(fkt[my][mx]) continue;
      var t;
      switch(m){
        case 0: t = (mx + my) % 2 === 0; break;
        case 1: t = my % 2 === 0; break;
        case 2: t = mx % 3 === 0; break;
        case 3: t = (mx + my) % 3 === 0; break;
        case 4: t = (Math.floor(mx / 3) + Math.floor(my / 2)) % 2 === 0; break;
        case 5: t = mx * my % 2 + mx * my % 3 === 0; break;
        case 6: t = (mx * my % 2 + mx * my % 3) % 2 === 0; break;
        default: t = ((mx + my) % 2 + mx * my % 3) % 2 === 0;
      }
      if(t) mod[my][mx] = !mod[my][mx];
    }
  }

  function strafe(){
    var s = 0, a, b, lauf, dunkel = 0, zeile, spalte;
    for(a = 0; a < n; a++){
      zeile = ""; spalte = "";
      for(b = 0; b < n; b++){
        zeile += mod[a][b] ? "1" : "0";
        spalte += mod[b][a] ? "1" : "0";
        if(mod[a][b]) dunkel++;
      }
      var linien = [zeile, spalte];
      for(var l = 0; l < 2; l++){
        var t = linien[l];
        lauf = 1;
        for(b = 1; b <= n; b++){
          if(b < n && t.charAt(b) === t.charAt(b - 1)) lauf++;
          else { if(lauf >= 5) s += lauf - 2; lauf = 1; }
        }
        var gerahmt = "0000" + t + "0000", suche = 0, fund;
        while((fund = gerahmt.indexOf("1011101", suche)) >= 0){
          if(gerahmt.substr(fund - 4, 4) === "0000" || gerahmt.substr(fund + 7, 4) === "0000") s += 40;
          suche = fund + 1;
        }
      }
    }
    for(a = 0; a < n - 1; a++) for(b = 0; b < n - 1; b++){
      var c = mod[a][b];
      if(c === mod[a][b + 1] && c === mod[a + 1][b] && c === mod[a + 1][b + 1]) s += 3;
    }
    s += (Math.ceil(Math.abs(dunkel * 20 - n * n * 10) / (n * n)) - 1) * 10;
    return s;
  }

  var beste = 0, besteStrafe = 1e9;
  for(var m = 0; m < 8; m++){
    maskiere(m); formatBits(m);
    var st = strafe();
    if(st < besteStrafe){ besteStrafe = st; beste = m; }
    maskiere(m);
  }
  maskiere(beste); formatBits(beste);
  return mod;
}

/* Immer schwarz auf weiss, auch im dunklen Modus. */
function qrSvg(text){
  const m = qrMatrix(text);
  if(!m) return '';
  let d = '';
  m.forEach((z, y) => z.forEach((an, x) => { if(an) d += `M${x + 4} ${y + 4}h1v1h-1z`; }));
  const n = m.length + 8;
  return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
