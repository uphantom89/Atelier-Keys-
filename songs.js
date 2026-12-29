/* =========================================================
   Atelier Keys – Kho bài mẫu (built-in songs)
   Tất cả bài đều thuộc phạm vi công cộng (public domain).
   Mỗi bài được sinh tự động 3 tầng: easy / medium / hard
   - level = cấp độ THẤP NHẤT mà nốt xuất hiện (cộng dồn).
   - time / dur tính bằng phách nốt đen (quarter-note beat).
   Thêm bài: push object theo schema vào window.ATELIER_KEYS_SONGS
   ========================================================= */
(function () {
  'use strict';
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var Q = {
    '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10],
    maj7: [0, 4, 7, 11], dim: [0, 3, 6], sus4: [0, 5, 7], sus2: [0, 2, 7]
  };
  function acc(a) { return a === '#' ? 1 : a === 'b' ? -1 : 0; }
  function midiOf(s) {
    var m = /^([A-G])(#|b)?(-?\d)$/.exec(s);
    if (!m) throw new Error('Bad note ' + s);
    return 12 * (+m[3] + 1) + PC[m[1]] + acc(m[2]);
  }
  // "E4:1 D4:0.5 r:1"  -> [{midi,time,dur}]
  function seq(str) {
    var t = 0, out = [];
    str.trim().split(/\s+/).forEach(function (tok) {
      var p = tok.split(':'), dur = +p[1];
      if (p[0] !== 'r') out.push({ midi: midiOf(p[0]), time: t, dur: dur });
      t += dur;
    });
    return out;
  }
  // "C:4 Am:2 G7:2 r:1.5" -> [{pc,iv,time,dur}]
  function chords(str) {
    var t = 0, out = [];
    str.trim().split(/\s+/).forEach(function (tok) {
      var p = tok.split(':'), dur = +p[1];
      if (p[0] !== 'r') {
        var m = /^([A-G])(#|b)?(.*)$/.exec(p[0]);
        out.push({ pc: (PC[m[1]] + acc(m[2]) + 12) % 12, iv: Q[m[3]] || Q[''], time: t, dur: dur });
      }
      t += dur;
    });
    return out;
  }
  function inChord(k, c) { return c.iv.indexOf(((k - c.pc) % 12 + 12) % 12) >= 0; }
  function below(m, c, min, max) {
    for (var k = m - min; k >= m - max; k--) if (inChord(k, c)) return k;
    return null;
  }
  function ivOf(tok, c) {
    var b = tok[0] === 'R' ? 0 : tok[0] === '3' ? c.iv[1] : tok[0] === '5' ? c.iv[2] : (c.iv[3] || 12);
    return b + (tok.slice(-1) === '+' ? 12 : 0);
  }
  var r3 = function (x) { return Math.round(x * 1000) / 1000; };

  function build(meta, mel, chs, opt) {
    var o = Object.assign({ bassLow: 38, harmMin: 1, arp: ['5', 'R+'], arpStep: 1, arpMax: 16 }, opt || {});
    var M = seq(mel), C = chords(chs), notes = [];
    function chordAt(t) {
      for (var i = 0; i < C.length; i++) if (t >= C[i].time - 1e-6 && t < C[i].time + C[i].dur - 1e-6) return C[i];
      return null;
    }
    // Tay phải – giai điệu (easy) + hòa âm (medium/hard)
    M.forEach(function (n) {
      notes.push({ hand: 'R', midi: n.midi, time: n.time, dur: n.dur, level: 'easy' });
      var c = chordAt(n.time);
      if (!c || n.dur < o.harmMin || Math.abs(n.time - Math.round(n.time)) > 1e-6) return;
      var h = below(n.midi, c, 3, 9);
      if (h == null) return;
      notes.push({ hand: 'R', midi: h, time: n.time, dur: n.dur, level: 'medium' });
      if (Math.abs(n.time - c.time) < 1e-6) {
        var h2 = below(h, c, 3, 8);
        if (h2 != null && h2 >= 52) notes.push({ hand: 'R', midi: h2, time: n.time, dur: n.dur, level: 'hard' });
      }
    });
    // Tay trái – root (easy) + quãng 5 (medium) + arpeggio (hard)
    C.forEach(function (c) {
      var root = o.bassLow + ((c.pc - (o.bassLow % 12)) + 12) % 12;
      notes.push({ hand: 'L', midi: root, time: c.time, dur: c.dur, level: 'easy' });
      notes.push({ hand: 'L', midi: root + c.iv[2], time: c.time, dur: c.dur, level: 'medium' });
      var k = 0;
      for (var t = c.time + o.arpStep; t < c.time + c.dur - 1e-6 && k < o.arpMax; t += o.arpStep, k++) {
        notes.push({ hand: 'L', midi: root + ivOf(o.arp[k % o.arp.length], c), time: t, dur: o.arpStep, level: 'hard' });
      }
    });
    notes.forEach(function (n) { n.time = r3(n.time); n.dur = r3(n.dur); });
    notes.sort(function (a, b) { return a.time - b.time || a.midi - b.midi; });
    meta.notes = notes;
    return meta;
  }

  var songs = [];

  // 1. Twinkle Twinkle Little Star – easy
  songs.push(build(
    { id: 'twinkle-twinkle', title: 'Twinkle Twinkle Little Star', artist: 'Traditional', youtubeUrl: '', bpm: 92, timeSig: '4/4', difficulty: 'easy' },
    'C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2 ' +
    'G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 ' +
    'C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2',
    'C:4 F:2 C:2 F:2 C:2 G:2 C:2 C:2 F:2 C:2 G:2 C:2 F:2 C:2 G:2 C:4 F:2 C:2 F:2 C:2 G:2 C:2',
    { bassLow: 36, arp: ['5', 'R+'] }
  ));

  // 2. Ode to Joy – easy
  var odeA = 'E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 ';
  songs.push(build(
    { id: 'ode-to-joy', title: 'Ode to Joy', artist: 'Ludwig van Beethoven', youtubeUrl: '', bpm: 100, timeSig: '4/4', difficulty: 'easy' },
    odeA + 'E4:1.5 D4:0.5 D4:2 ' + odeA + 'D4:1.5 C4:0.5 C4:2 ' +
    'D4:1 D4:1 E4:1 C4:1 D4:1 E4:0.5 F4:0.5 E4:1 C4:1 D4:1 E4:0.5 F4:0.5 E4:1 D4:1 C4:1 D4:1 G3:2 ' +
    odeA + 'D4:1.5 C4:0.5 C4:2',
    'C:4 G7:4 C:4 C:2 G:2 C:4 G7:4 C:4 G:2 C:2 G:2 C:2 G:2 C:2 G:2 C:1 G:1 C:1 G:3 C:4 G7:4 C:4 G:2 C:2',
    { bassLow: 36, arp: ['5', 'R+', '3+'] }
  ));

  // 3. Jingle Bells (chorus) – medium
  var jbA = 'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4 ';
  songs.push(build(
    { id: 'jingle-bells', title: 'Jingle Bells (Chorus)', artist: 'James Lord Pierpont', youtubeUrl: '', bpm: 120, timeSig: '4/4', difficulty: 'medium' },
    jbA + 'F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 ' +
    jbA + 'F4:1 F4:1 F4:1 F4:1 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 G4:1 G4:1 F4:1 D4:1 C4:4',
    'C:4 C:4 C:4 C:4 F:4 C:4 D7:4 G7:4 C:4 C:4 C:4 C:4 F:4 C:4 G7:4 C:4',
    { bassLow: 36, arp: ['5', 'R+', '3+'] }
  ));

  // 4. Minuet in G – medium
  var mnA = 'D5:1 G4:0.5 A4:0.5 B4:0.5 C5:0.5 D5:1 G4:1 G4:1 E5:1 C5:0.5 D5:0.5 E5:0.5 F#5:0.5 G5:1 G4:1 G4:1 ' +
            'C5:1 D5:0.5 C5:0.5 B4:0.5 A4:0.5 B4:1 C5:0.5 B4:0.5 A4:0.5 G4:0.5 ';
  songs.push(build(
    { id: 'minuet-in-g', title: 'Minuet in G', artist: 'Christian Petzold', youtubeUrl: '', bpm: 104, timeSig: '3/4', difficulty: 'medium' },
    mnA + 'F#4:1 G4:0.5 A4:0.5 B4:0.5 G4:0.5 A4:3 ' + mnA + 'A4:1 B4:0.5 A4:0.5 G4:0.5 F#4:0.5 G4:3',
    'G:3 G:3 C:3 G:3 C:3 G:3 D:3 D:3 G:3 G:3 C:3 G:3 C:3 G:3 D7:3 G:3',
    { bassLow: 40, arp: ['5', 'R+'] }
  ));

  // 5. Canon in D (rút gọn) – medium
  var cnC = 'D:2 A:2 Bm:2 F#m:2 G:2 D:2 G:2 A:2 ';
  songs.push(build(
    { id: 'canon-in-d', title: 'Canon in D (Theme)', artist: 'Johann Pachelbel', youtubeUrl: '', bpm: 72, timeSig: '4/4', difficulty: 'medium' },
    'F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 ' +
    'F#5:1 D5:1 E5:1 C#5:1 D5:1 B4:1 C#5:1 A4:1 B4:1 G4:1 A4:1 F#4:1 G4:1 B4:1 A4:1 C#5:1 ' +
    'D5:0.5 F#5:0.5 A5:0.5 F#5:0.5 C#5:0.5 E5:0.5 A5:0.5 E5:0.5 B4:0.5 D5:0.5 F#5:0.5 D5:0.5 A4:0.5 C#5:0.5 F#5:0.5 C#5:0.5 ' +
    'B4:0.5 D5:0.5 G5:0.5 D5:0.5 A4:0.5 D5:0.5 F#5:0.5 D5:0.5 G4:0.5 B4:0.5 D5:0.5 B4:0.5 A4:0.5 C#5:0.5 E5:0.5 C#5:0.5 D5:4',
    cnC + cnC + cnC + 'D:4',
    { bassLow: 38, arp: ['5', 'R+', '3+'], arpStep: 0.5 }
  ));

  // 6. Für Elise (mở đầu) – hard
  var feA = 'E5:0.25 D#5:0.25 E5:0.25 B4:0.25 D5:0.25 C5:0.25 A4:0.5 r:0.25 C4:0.25 E4:0.25 A4:0.25 ';
  songs.push(build(
    { id: 'fur-elise', title: 'Für Elise (Opening)', artist: 'Ludwig van Beethoven', youtubeUrl: '', bpm: 70, timeSig: '3/8', difficulty: 'hard' },
    'r:1 E5:0.25 D#5:0.25 ' + feA + 'B4:0.5 r:0.25 E4:0.25 G#4:0.25 B4:0.25 C5:0.5 r:0.25 E4:0.25 E5:0.25 D#5:0.25 ' +
    feA + 'B4:0.5 r:0.25 E4:0.25 C5:0.25 B4:0.25 A4:1.5',
    'r:1.5 r:1.5 Am:1.5 E:1.5 Am:1.5 r:1.5 Am:1.5 E:1.5 Am:1.5',
    { bassLow: 40, arp: ['5', 'R+'], arpStep: 0.25, arpMax: 2 }
  ));

  window.ATELIER_KEYS_SONGS = (window.ATELIER_KEYS_SONGS || []).concat(songs);
})();
