/* =========================================================
   Atelier Keys – Piano Lessons (song ngữ VI / EN)
   Lộ trình "chords-first / rhythm-style" theo cấu trúc khóa học
   Pianoforall (Robin Hall). Nội dung được viết lại tóm tắt bằng
   lời của Atelier Keys – hãy dùng kèm video/PDF gốc của khóa học.
   Section 1 đã có; Section 2–11 sẽ bổ sung sau.
   ========================================================= */
(function () {
  'use strict';
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var QUAL = { '': [0, 4, 7], m: [0, 3, 7], dim: [0, 3, 6], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10] };
  function parseChord(name) {
    var m = /^([A-G])(#|b)?(maj7|m7|dim|m|7)?$/.exec(name);
    if (!m) throw new Error('Bad chord ' + name);
    var pc = (PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
    return { name: name, pc: pc, iv: QUAL[m[3] || ''] };
  }
  // Thế bấm tay phải (root position) quanh Middle C: nốt gốc trong A3..G#4
  function rhVoicing(name) { var c = parseChord(name), root = 57 + ((c.pc - 9) + 12) % 12; return c.iv.map(function (i) { return root + i; }); }

  /* ---------- Rhythm patterns: [offset, dur, hand, token, when] ---------- */
  var P = {
    r1:  { unit: 2, ev: [[0, 1, 'L', 'R'], [1, 1, 'R', 'C']] },
    r2:  { unit: 2, ev: [[0, 2, 'L', 'RR'], [0, 1, 'R', 'C'], [1, 1, 'R', 'C']] },
    r3:  { unit: 2, ev: [[0, 1, 'R', 'C'], [1, 1, 'R', 'C'], [0, 1.5, 'L', 'R'], [1.5, 0.5, 'L', 'R']] },
    r4:  { unit: 4, ev: [[0, 1, 'R', 'C'], [1, 1, 'R', 'C'], [2, 1, 'R', 'C'], [3, 1, 'R', 'C'], [0, 2, 'L', 'R'], [2, 2, 'L', 'F']] },
    r5:  { unit: 3, ev: [[0, 1, 'L', 'R', 'even'], [0, 1, 'L', 'f', 'odd'], [1, 1, 'R', 'C'], [2, 1, 'R', 'C']] },
    r6:  { unit: 3, ev: [[0, 0.5, 'L', 'R'], [0.5, 0.5, 'L', 'F'], [1, 0.5, 'R', 'T'], [1.5, 0.5, 'R', 'U'], [2, 0.5, 'R', 'T'], [2.5, 0.5, 'L', 'F']] },
    r7:  { unit: 4, ev: [[0, 4, 'L', 'R'], [0, 1, 'R', 'C'], [1, 1, 'R', 'T'], [2, 1, 'R', 'U'], [3, 1, 'R', 'T']] },
    r8:  { unit: 4, ev: [[0, 1, 'L', 'R'], [1, 1, 'R', 'C'], [2, 1, 'L', 'f'], [3, 1, 'R', 'C']] },
    shuffle: { unit: 6, ev: [[0, 3, 'L', 'R'], [1, .5, 'R', 'T'], [1.5, 1, 'R', 'U'], [2.5, .5, 'R', 'T'], [3, 3, 'L', 'f'], [4, .5, 'R', 'T'], [4.5, 1, 'R', 'U'], [5.5, .5, 'R', 'T']] },
    r9:  { unit: 4, ev: [[0, .5, 'R', 'C'], [.5, .5, 'R', 'C'], [1, .5, 'R', 'C'], [1.5, .5, 'R', 'C'], [2, .5, 'R', 'C'], [2.5, .5, 'R', 'C'], [3, .5, 'R', 'C'], [3.5, .5, 'R', 'C'],
                            [0, 1.5, 'L', 'R'], [1.5, 1.5, 'L', 'L3'], [3, 1, 'L', 'F']] },
    r10: { unit: 4, ev: [[0, 4, 'L', 'R'], [0, 1, 'R', 'C'], [1, .5, 'R', '1'], [1.5, .5, 'R', '3'], [2, .5, 'R', '5'], [2.5, .5, 'R', '3'], [3, 1, 'R', 'C']] },
    r11: { unit: 3, ev: [[0, 1, 'R', 'C'], [1, 1, 'R', 'C'], [2, 1, 'R', 'C'], [0, 1.5, 'L', 'R'], [1.5, 1, 'L', 'R'], [2.5, .5, 'L', 'R']] },
    r12: { unit: 4, ev: [[0, 1.5, 'R', 'C'], [1.5, 1.5, 'R', 'C'], [3, 1, 'R', 'C'], [0, 2, 'L', 'R'], [2.5, 1, 'L', 'R'], [3.5, .5, 'L', 'R']] },
    r13: { unit: 4, ev: [[.5, 1, 'R', 'C'], [2.5, 1, 'R', 'C'], [3.5, .5, 'R', 'C'], [0, 1.5, 'L', 'R'], [1.5, 1.5, 'L', 'L3'], [3, 1, 'L', 'F']] },
    r14: { unit: 4, ev: [[.5, .3, 'R', 'C'], [1.5, .3, 'R', 'C'], [2.5, .3, 'R', 'C'], [3.5, .3, 'R', 'C'], [0, 2, 'L', 'R'], [2, 2, 'L', 'F']] }
  };
  function tok(t, rh, lhRoot, c) {
    switch (t) {
      case 'C': return rh; case 'T': case '1': return [rh[0]]; case 'U': return rh.slice(1);
      case '3': return [rh[1]]; case '5': return [rh[2]];
      case 'R': return [lhRoot]; case 'RR': return [lhRoot - 12]; case 'F': return [lhRoot + 7];
      case 'f': return [lhRoot - 5]; case 'L3': return [lhRoot + c.iv[1]];
    }
    return [];
  }
  function rhythmSong(meta, pattern, prog) {
    var p = P[pattern], notes = [], t = 0;
    prog.trim().split(/\s+/).forEach(function (tk) {
      var a = tk.split(':'), d = +a[1], c = parseChord(a[0]), rh = rhVoicing(a[0]), lhRoot = rh[0] - 12, k = 0;
      for (var u = 0; u < d - 1e-6; u += p.unit, k++) {
        p.ev.forEach(function (e) {
          if (e[4] === 'even' && k % 2) return; if (e[4] === 'odd' && !(k % 2)) return;
          if (u + e[0] >= d - 1e-6) return;
          var dur = Math.min(e[1], d - u - e[0]);
          tok(e[3], rh, lhRoot, c).forEach(function (m) { notes.push({ hand: e[2], midi: m, time: t + u + e[0], dur: dur, level: 'easy' }); });
        });
      }
      t += d;
    });
    meta.notes = notes; meta.lesson = true; meta.artist = meta.artist || 'Atelier Keys · Section 1';
    return meta;
  }
  // Ballad hợp âm rải quét 4 quãng tám (mỗi hợp âm = 2 ô 3/4)
  function balladSong(meta, prog) {
    var notes = [], t = 0;
    prog.trim().split(/\s+/).forEach(function (name) {
      var c = parseChord(name), b = 36 + c.pc, iv = c.iv.slice(0, 3), seqs = [['L', b, [0]], ['R', b + 12, iv], ['L', b + 24, iv], ['R', b + 36, iv]], o = 0;
      seqs.forEach(function (s) { s[2].forEach(function (i) { notes.push({ hand: s[0], midi: s[1] + i, time: t + o, dur: 6 - o, level: 'easy' }); o += 0.5; }); });
      t += 6;
    });
    meta.notes = notes; meta.lesson = true; meta.artist = 'Atelier Keys · Section 1';
    return meta;
  }

  var songs = [
    rhythmSong({ id: 's1-r1', title: 'S1 · Rhythm 1 – Left Note / Right Chord', bpm: 80, timeSig: '4/4' }, 'r1', 'C:2 Am:2 F:2 G:2 C:2 Am:2 F:2 G:2 C:2 Am:2 F:2 G:2 C:4'),
    rhythmSong({ id: 's1-r2', title: 'S1 · Rhythm 2 – Straight Beat', bpm: 80, timeSig: '4/4' }, 'r2', 'C:2 Am:2 F:2 G:2 C:2 Am:2 Dm:2 G:2 C:2 Em:2 F:2 G:2 C:4'),
    balladSong({ id: 's1-ballad', title: 'S1 · Broken-Chord Ballad', bpm: 100, timeSig: '3/4' }, 'C Am Dm G Em Am F G C'),
    rhythmSong({ id: 's1-r3', title: 'S1 · Rhythm 3 – Half Beat Bounce', bpm: 72, timeSig: '4/4' }, 'r3', 'C:4 Am:4 F:4 G:4 C:2 Em:2 Am:2 F:2 Dm:2 G:2 C:4'),
    rhythmSong({ id: 's1-r4', title: 'S1 · Rhythm 4 – Oom Pah', bpm: 110, timeSig: '4/4' }, 'r4', 'C:4 C:4 G:4 G:4 G:4 G:4 C:4 C:4 C:4 F:4 C:4 G:4 C:4'),
    rhythmSong({ id: 's1-r5', title: 'S1 · Rhythm 5 – Oom Pah Pah (3/4)', bpm: 120, timeSig: '3/4' }, 'r5', 'C:6 G:6 G:6 C:6 F:6 C:6 G:6 C:6'),
    rhythmSong({ id: 's1-r6', title: 'S1 · Rhythm 6 – 6/8 Split', bpm: 66, timeSig: '6/8' }, 'r6', 'Am:3 C:3 D:3 F:3 Am:3 C:3 E:3 E:3 Am:3 C:3 D:3 F:3 Am:3 E:3 Am:6'),
    rhythmSong({ id: 's1-sev', title: 'S1 · Seventh Chords – Half Beat Bounce', bpm: 72, timeSig: '4/4' }, 'r3', 'C:4 Cmaj7:4 C7:4 F:4 D:2 D7:2 G:2 G7:2 C:4 E7:4 Am:4 A7:4 Dm:4 G7:4 C:4'),
    rhythmSong({ id: 's1-r7', title: 'S1 · Rhythm 7 – Split Chord', bpm: 76, timeSig: '4/4' }, 'r7', 'C:4 Cmaj7:4 F:4 F:4 C:4 Cmaj7:4 F:4 G7:4 C:4'),
    rhythmSong({ id: 's1-r8', title: 'S1 · Rhythm 8 – Country (Boom-Chick)', bpm: 116, timeSig: '4/4' }, 'r8', 'C:4 C:4 F:4 C:4 G:4 G7:4 C:4 C:4 F:4 F:4 C:4 A:4 D:4 G7:4 C:4'),
    rhythmSong({ id: 's1-shuffle', title: 'S1 \u00b7 Country Shuffle (12/8)', bpm: 108, timeSig: '12/8' }, 'shuffle', 'C:12 F:6 C:6 G:6 F:6 C:12'),
    rhythmSong({ id: 's1-r9', title: 'S1 · Rhythm 9 – Twist', bpm: 96, timeSig: '4/4' }, 'r9', 'C:4 Am:4 F:4 G:4 C:4 Am:4 F:4 G:4 C:4'),
    rhythmSong({ id: 's1-r10', title: 'S1 · Rhythm 10 – Static Broken Chord', bpm: 60, timeSig: '4/4' }, 'r10', 'C:4 E7:4 Am:4 C7:4 F:4 G7:4 C:4 G7:4 C:4'),
    rhythmSong({ id: 's1-r11', title: 'S1 · Rhythm 11 – Three Beat Bounce', bpm: 96, timeSig: '3/4' }, 'r11', 'C:3 C:3 F:3 C:3 G7:3 G7:3 C:3 C:3 F:3 F:3 C:3 A7:3 Dm:3 G7:3 C:6'),
    rhythmSong({ id: 's1-r12', title: 'S1 · Rhythm 12 – Bossa Nova Bounce', bpm: 92, timeSig: '4/4' }, 'r12', 'Dm7:4 G7:4 Cmaj7:4 A7:4 Dm7:4 G7:4 C:4 C:4'),
    rhythmSong({ id: 's1-r13', title: 'S1 · Rhythm 13 – Twist #2', bpm: 88, timeSig: '4/4' }, 'r13', 'C:4 Am:4 F:4 G:4 C:4 Am:4 F:4 G:4 C:4'),
    rhythmSong({ id: 's1-r14', title: 'S1 · Rhythm 14 – Basic Reggae', bpm: 76, timeSig: '4/4' }, 'r14', 'Am:4 F:4 C:4 G:4 Am:4 F:4 C:4 G:4 C:4')
  ];
  var CF = ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'];

  /* ---------- Section 1 lessons ---------- */
  var L = [];
  function add(id, n, vt, et, vb, eb, ex) { L.push({ id: id, n: n, title: { vi: vt, en: et }, body: { vi: vb, en: eb }, ex: ex || [] }); }
  function song(id, vi, en) { return { t: 'song', song: id, note: { vi: vi, en: en } }; }

  add('s1-01', '1.1', 'Phương pháp “Hợp âm trước”', 'The “Chords-First” Approach',
    ['<p>Cách học truyền thống thường bắt đầu bằng <b>đọc bản nhạc</b> và tập các bài người khác viết sẵn. Lộ trình này đi theo hướng ngược lại: học <b>hợp âm</b> và <b>nhịp đệm</b> trước, rồi mới xây dần giai điệu, chơi theo tai, ứng tấu và đọc nhạc.</p>',
     '<ul><li><b>Section 1–5 – Đặt nền móng:</b> “rhythm-style piano” – tay phải bấm hợp âm, tay trái chơi bass/nhịp, giống người chơi guitar đệm hát.</li><li><b>Section 6 trở đi – Xây trên nền móng:</b> hợp âm chuyển sang tay trái, tay phải chơi giai điệu: ballad, blues, jazz, ứng tấu, sáng tác, cổ điển…</li></ul>',
     '<p>Ở Section 1 bạn <b>không</b> chơi giai điệu – bạn tạo phần đệm để có thể hát theo. Các nhịp ở đây ở dạng cơ bản nhất; nhiệm vụ của bạn là làm cho những hợp âm và nhịp đơn giản ấy nghe thật <b>có hồn</b>.</p>'],
    ['<p>Traditional lessons usually start with <b>sight-reading</b> other people’s pieces. This path works the other way round: learn <b>chords</b> and <b>accompaniment rhythms</b> first, then build melody, playing by ear, improvisation and reading on top.</p>',
     '<ul><li><b>Sections 1–5 – Lay the foundation:</b> “rhythm-style piano” – right hand plays chords, left hand plays bass/rhythm, like a guitarist strumming for a singer.</li><li><b>Section 6 onwards – Build on it:</b> chords move to the left hand and the right hand plays melody: ballads, blues, jazz, improvisation, composing, classical…</li></ul>',
     '<p>In Section 1 you are <b>not</b> playing the melody – you create the backing so you can sing along. The rhythms are in their most basic form; your mission is to make these simple chords and rhythms really <b>groove</b>.</p>'],
    [{ t: 'check', items: [{ vi: 'Tôi hiểu vì sao bắt đầu bằng rhythm-style piano', en: 'I understand why we start with rhythm-style piano' }, { vi: 'Tôi đã thử chế độ Chờ nốt và Nghe mẫu trong tab Tập luyện', en: 'I have tried Wait mode and Demo mode in the Practice tab' }] }]);

  add('s1-02', '1.2', 'Chuẩn bị & thói quen luyện tập', 'Setup & Practice Habits',
    ['<ul><li><b>Đàn:</b> nên có phím cảm ứng lực (touch-sensitive) và <b>pedal sustain</b> dạng piano.</li><li><b>Tư thế:</b> ghế đủ cao để cẳng tay gần song song với phím, vai thả lỏng, cổ tay không gập, bàn tay khum tự nhiên.</li><li><b>Số ngón tay:</b> ngón cái = 1, trỏ = 2, giữa = 3, áp út = 4, út = 5 (cả hai tay).</li></ul>',
     '<ul><li><b>Chia nhỏ phần khó</b>, tập thật chậm và lặp lại nhiều lần cho đến khi tay “tự chạy” (muscle memory).</li><li><b>Nguyên tắc vàng:</b> nửa đầu buổi tập dành cho phần khó/mới; nửa sau chơi bài dễ, bài thích để kết thúc vui vẻ.</li><li>Thỉnh thoảng <b>ôn lại từ đầu</b>, và áp dụng mỗi nhịp mới vào càng nhiều bài hát càng tốt.</li><li>Học nhanh hay chậm không quan trọng – mỗi người một tốc độ.</li></ul>',
     '<div class="tipbox">💡 Trong app: dùng <b>Chờ nốt</b> + tốc độ <b>50–70%</b>, bật <b>Lặp ô</b> cho đoạn khó.</div>'],
    ['<ul><li><b>Instrument:</b> touch-sensitive keys and a piano-style <b>sustain pedal</b> are recommended.</li><li><b>Posture:</b> seat high enough for forearms to be roughly level with the keys, relaxed shoulders, flat wrists, naturally curved hands.</li><li><b>Finger numbers:</b> thumb = 1, index = 2, middle = 3, ring = 4, little = 5 (both hands).</li></ul>',
     '<ul><li><b>Isolate the hard bit</b>, play it slowly and repeat until it becomes automatic (muscle memory).</li><li><b>Golden rule:</b> first half of a session on new/difficult material; second half on easier pieces you enjoy, so you finish on a high.</li><li>Every so often <b>go back to the start</b>, and apply each new rhythm to as many songs as you can.</li><li>Fast or slow doesn’t matter – everyone has their own pace.</li></ul>',
     '<div class="tipbox">💡 In the app: use <b>Wait mode</b> at <b>50–70%</b> speed and turn on <b>Loop bars</b> for tricky passages.</div>'],
    [{ t: 'check', items: [{ vi: 'Ghế/đàn đã chỉnh đúng độ cao', en: 'Seat and keyboard height adjusted' }, { vi: 'Thuộc số ngón 1–5', en: 'I know finger numbers 1–5' }, { vi: 'Đã lên lịch tập đều mỗi ngày', en: 'I have scheduled regular daily practice' }] }]);

  add('s1-03', '1.3', 'Làm quen bàn phím', 'Getting to Know the Keyboard',
    ['<p>Bàn phím chỉ có <b>12 nốt</b> lặp lại ở các cao độ khác nhau (mỗi lần lặp gọi là một <b>quãng tám</b>).</p>',
     '<ul><li><b>Phím trắng:</b> A B C D E F G.</li><li>Dùng <b>phím đen</b> làm mốc: <b>C</b> nằm ngay bên trái nhóm <b>2 phím đen</b>; <b>F</b> nằm ngay bên trái nhóm <b>3 phím đen</b>.</li><li><b>Middle C (C4)</b> là phím C gần giữa đàn nhất.</li><li><b>Phím đen</b> mang tên phím trắng bên cạnh: <b>#</b> (thăng) = cao hơn nửa cung, <b>b</b> (giáng) = thấp hơn nửa cung. Ví dụ C# = Db.</li></ul>',
     '<div class="tipbox">🎯 Mục tiêu bắt buộc: gọi tên <b>mọi phím trắng ngay lập tức</b> trước khi sang bài sau.</div>'],
    ['<p>The keyboard has only <b>12 notes</b>, repeated at different pitches (each repeat is an <b>octave</b>).</p>',
     '<ul><li><b>White keys:</b> A B C D E F G.</li><li>Use the <b>black keys</b> as landmarks: <b>C</b> is just left of each group of <b>2 black keys</b>; <b>F</b> is just left of each group of <b>3 black keys</b>.</li><li><b>Middle C (C4)</b> is the C nearest the centre of the piano.</li><li><b>Black keys</b> take their name from a neighbouring white key: <b>#</b> (sharp) = a half step higher, <b>b</b> (flat) = a half step lower. E.g. C# = Db.</li></ul>',
     '<div class="tipbox">🎯 Essential goal: name <b>every white key instantly</b> before moving on.</div>'],
    [{ t: 'keys', mode: 'white', count: 12 }, { t: 'keys', mode: 'octave', count: 10 }, { t: 'keys', mode: 'black', count: 10 }]);

  add('s1-04', '1.4', 'Hợp âm đầu tiên: C – Am – F – G', 'First Chords: C – Am – F – G',
    ['<p><b>Hợp âm</b> = từ 3 nốt trở lên chơi cùng lúc. Ở <b>thế gốc</b> (root position), nốt gốc nằm dưới cùng và các nốt cách nhau “bỏ 1 phím trắng”.</p>',
     '<ul><li>Tay phải dùng ngón <b>1 – 3 – 5</b>. Lúc đầu khó, nhưng sẽ quen nhanh.</li><li><b>C</b> = C E G · <b>Am</b> = A C E · <b>F</b> = F A C · <b>G</b> = G B D</li><li>Chuỗi <b>C – Am – F – G</b> (vòng hợp âm “thập niên 50”) xuất hiện trong rất nhiều bài hát.</li></ul>',
     '<div class="tipbox">💡 Tập “dáng móng vuốt” trên mặt bàn: chạm ngón 1-3-5, giữ ngón 2 và 4 nhấc lên. Mỏi tay lúc đầu là bình thường.</div>'],
    ['<p>A <b>chord</b> is 3 or more notes played together. In <b>root position</b> the root is at the bottom and the notes are spaced “skip one white key”.</p>',
     '<ul><li>Right hand uses fingers <b>1 – 3 – 5</b>. Awkward at first, natural very soon.</li><li><b>C</b> = C E G · <b>Am</b> = A C E · <b>F</b> = F A C · <b>G</b> = G B D</li><li>The <b>C – Am – F – G</b> sequence (the “’50s progression”) is used in countless songs.</li></ul>',
     '<div class="tipbox">💡 Practise the “claw” shape on a table top: touch with 1-3-5 and keep fingers 2 and 4 lifted. Some hand ache at first is normal.</div>'],
    [{ t: 'chordShow', chords: ['C', 'Am', 'F', 'G'] }, { t: 'chords', chords: ['C', 'Am', 'F', 'G'], count: 8 }]);

  add('s1-05', '1.5', 'Rhythm 1 – Tay trái nốt / Tay phải hợp âm', 'Rhythm 1 – Left Note / Right Chord',
    ['<ul><li>Tay trái chơi <b>nốt gốc</b> của hợp âm, thấp hơn <b>1 quãng tám</b> (ngón nào cũng được lúc đầu).</li><li>Sau đó tay phải chơi <b>hợp âm</b>. Đếm: “<b>1</b> (trái) – <b>2</b> (phải)”.</li><li><b>Không</b> dùng pedal.</li><li>Lặp chuỗi C – Am – F – G và thử hát theo các bài quen thuộc dùng vòng hợp âm này.</li></ul>'],
    ['<ul><li>Left hand plays the chord’s <b>root note</b> one <b>octave lower</b> (any finger for now).</li><li>Then the right hand plays the <b>chord</b>. Count: “<b>1</b> (left) – <b>2</b> (right)”.</li><li><b>No</b> pedal.</li><li>Loop C – Am – F – G and try singing along with familiar songs that use it.</li></ul>'],
    [song('s1-r1', 'Tay trái phách 1, tay phải phách 2.', 'Left hand on beat 1, right hand on beat 2.')]);

  add('s1-06', '1.6', 'Ký âm cơ bản', 'Basic Music Notation',
    ['<p>Bạn không cần thuộc ngay – chỉ cần <b>hiểu</b>. Hãy nhìn <b>hình dạng và khoảng cách</b> giữa các nốt.</p>',
     '<ul><li><b>Khuông nhạc kép:</b> khóa <b>Sol</b> (trên) – các phím từ Middle C trở lên, thường tay phải; khóa <b>Fa</b> (dưới) – từ Middle C trở xuống, thường tay trái.</li><li>Đọc <b>từ trái sang phải</b>; các nốt thẳng hàng dọc được chơi <b>cùng lúc</b>.</li><li>Nhạc chia thành <b>ô nhịp</b> (bar), mỗi ô có số <b>phách</b> (beat) cố định, ví dụ 4/4 = 4 phách.</li><li>Trường độ: nốt <b>tròn</b> 4 phách · <b>trắng</b> 2 · <b>đen</b> 1 · <b>móc đơn</b> ½.</li></ul>',
     '<p><b>Mẹo nhớ:</b> khóa Sol – dòng kẻ <b>E G B D F</b> (Mi Sol Si Rê Fa), khe <b>F A C E</b>; khóa Fa – dòng kẻ <b>G B D F A</b>, khe <b>A C E G</b>. Dùng các nốt C làm mốc để dò.</p>'],
    ['<p>No need to memorise yet – just <b>understand</b> it. Look at the <b>shapes and distances</b> between notes.</p>',
     '<ul><li><b>Grand staff:</b> <b>treble</b> clef (top) – keys from Middle C upwards, usually right hand; <b>bass</b> clef (bottom) – Middle C downwards, usually left hand.</li><li>Read <b>left to right</b>; notes stacked vertically are played <b>together</b>.</li><li>Music is divided into <b>bars</b>, each with a fixed number of <b>beats</b>, e.g. 4/4 = 4 beats.</li><li>Note values: <b>whole</b> 4 beats · <b>half</b> 2 · <b>quarter</b> 1 · <b>eighth</b> ½.</li></ul>',
     '<p><b>Memory aids:</b> treble lines <b>E G B D F</b>, spaces <b>F A C E</b>; bass lines <b>G B D F A</b>, spaces <b>A C E G</b>. Use the C notes as landmarks.</p>'],
    [{ t: 'staff', clef: 'treble', count: 10 }, { t: 'staff', clef: 'bass', count: 10 }]);

  add('s1-07', '1.7', 'Gia đình hợp âm C', 'The C-Family Chords',
    ['<p>Dựng hợp âm (bỏ 1 phím trắng) trên mỗi nốt của gam <b>C trưởng</b> – <b>chỉ dùng phím trắng</b> – ta có 7 hợp âm:</p>',
     '<p style="font-size:1.1em"><b>C · Dm · Em · F · G · Am · Bdim</b></p>',
     '<ul><li><b>3 thứ</b>: D, E, A – nhớ bằng chữ <b>“DEAD”</b>.</li><li><b>1 giảm</b>: <b>Bdim</b> – hợp âm cuối gam, “em út” của gia đình.</li><li><b>3 trưởng</b> còn lại: C, F, G.</li><li>Ký hiệu: trưởng không ghi gì (C), thứ thêm “m” (Am), giảm thêm “dim” hoặc “°”.</li></ul>'],
    ['<p>Build a chord (skip-a-key) on each note of the <b>C major</b> scale – <b>white keys only</b> – and you get 7 chords:</p>',
     '<p style="font-size:1.1em"><b>C · Dm · Em · F · G · Am · Bdim</b></p>',
     '<ul><li><b>3 minors</b>: D, E, A – remember the word <b>“DEAD”</b>.</li><li><b>1 diminished</b>: <b>Bdim</b> – the last chord of the scale, the “baby” of the family.</li><li>The <b>3 majors</b> left: C, F, G.</li><li>Symbols: major has no symbol (C), minor adds “m” (Am), diminished adds “dim” or “°”.</li></ul>'],
    [{ t: 'chordShow', chords: CF }, { t: 'chords', chords: CF, count: 10 }]);

  add('s1-08', '1.8', 'Rhythm 2 – Straight Beat & Pedal', 'Rhythm 2 – Straight Beat & the Pedal',
    ['<ul><li>Tay phải chơi mỗi hợp âm <b>2 lần</b> (2 phách).</li><li>Tay trái chơi <b>nốt gốc</b> thấp hơn 1–2 quãng tám, cùng lúc với phách đầu.</li><li><b>Pedal sustain:</b> giữ pedal xuống; khi đổi hợp âm thì <b>nhả và nhấn lại thật nhanh</b> để tiếng không bị nhòe. Quá ít pedal → tiếng cụt; quá nhiều → tiếng đục, hãy nghe kỹ.</li></ul>'],
    ['<ul><li>Right hand plays each chord <b>twice</b> (2 beats).</li><li>Left hand plays the <b>root</b> 1–2 octaves lower together with the first beat.</li><li><b>Sustain pedal:</b> keep it down; at each chord change <b>lift and press again very quickly</b> to avoid blurring. Too little pedal sounds choppy, too much sounds muddy – listen carefully.</li></ul>'],
    [song('s1-r2', 'Có thêm Dm và Em từ gia đình C.', 'Adds Dm and Em from the C family.')]);

  add('s1-09', '1.9', 'Ballad hợp âm rải', 'The Broken-Chord Ballad',
    ['<p><b>Hợp âm rải</b> (broken chord): chơi lần lượt từng nốt thay vì cùng lúc. Tay phải 1-3-5; tay trái 5-3-1.</p>',
     '<ol><li>Tay trái chơi nốt gốc thấp (2 quãng tám dưới Middle C).</li><li>Tay phải rải hợp âm ở quãng tám kế trên.</li><li>Tay trái <b>vắt qua</b> tay phải, rải ở quãng tám kế tiếp.</li><li>Tay phải <b>luồn dưới</b>, rải ở quãng tám cao hơn nữa.</li></ol>',
     '<p>Giữ <b>pedal</b> suốt mỗi hợp âm. Nghe rất “sang” nhưng thực ra chỉ là một mẫu lặp lại – và là cách tuyệt vời để thuộc hợp âm ở cả hai tay.</p>'],
    ['<p>A <b>broken chord</b> plays the notes one at a time instead of together. Right hand 1-3-5; left hand 5-3-1.</p>',
     '<ol><li>Left hand plays a low root (two octaves below Middle C).</li><li>Right hand breaks the chord in the next octave up.</li><li>Left hand <b>crosses over</b> and breaks the chord another octave up.</li><li>Right hand <b>sweeps under</b> and breaks it higher still.</li></ol>',
     '<p>Hold the <b>pedal</b> through each chord. It sounds impressive but it is one repeating pattern – and a great way to learn chords in both hands.</p>'],
    [song('s1-ballad', 'Mỗi hợp âm = 2 ô 3/4. Tập chậm 50–60%.', 'Each chord = two bars of 3/4. Practise at 50–60%.')]);

  add('s1-10', '1.10', 'Rhythm 3 – Half Beat Bounce', 'Rhythm 3 – Half Beat Bounce',
    ['<ul><li>Dùng cho bài <b>chậm</b>. Tay phải đều <b>4 phách</b> mỗi ô.</li><li>Tay trái ở phách <b>1</b>, <b>3</b> và thêm một <b>nửa phách</b> ngay sau phách 2 và 4: đếm “<b>1</b> và 2 <b>VÀ</b> <b>3</b> và 4 <b>VÀ</b>”.</li><li>Nếu ô có 2 hợp âm, đổi hợp âm ở phách 3 (cả 2 tay). Pedal theo mỗi lần đổi hợp âm.</li><li>Tập đến khi nhịp hoàn toàn tự động – không chỉ vài chục lần!</li></ul>'],
    ['<ul><li>For <b>slow</b> songs. Right hand plays a steady <b>4 beats</b> per bar.</li><li>Left hand on beats <b>1</b>, <b>3</b> plus a <b>half beat</b> straight after beats 2 and 4: count “<b>1</b> and 2 <b>AND</b> <b>3</b> and 4 <b>AND</b>”.</li><li>With two chords in a bar, change on beat 3 (both hands). Pedal at each chord change.</li><li>Repeat until the rhythm is completely automatic – not just a few dozen times!</li></ul>'],
    [song('s1-r3', 'Tay trái: 1 · 2½ · 3 · 4½', 'Left hand: 1 · 2½ · 3 · 4½')]);

  add('s1-11', '1.11', 'Rhythm 4 – Oom Pah', 'Rhythm 4 – Oom Pah',
    ['<ul><li>Cho bài <b>nhanh, vui</b>. Tay phải đều 4 phách.</li><li>Tay trái 2 nốt lấy từ chính hợp âm: <b>nốt gốc</b> (phách 1, ngón 3/4/5) rồi <b>quãng 5</b> phía trên (phách 3, ngón cái); mỗi nốt giữ <b>2 phách</b>.</li><li><b>Không</b> pedal. Cẩn thận đừng chơi thừa phách ở tay trái.</li></ul>'],
    ['<ul><li>For <b>faster, lively</b> songs. Right hand plays a steady 4 beats.</li><li>Left hand uses two notes of the chord: the <b>root</b> (beat 1, finger 3/4/5) then the <b>fifth</b> above (beat 3, thumb); each held for <b>2 beats</b>.</li><li><b>No</b> pedal. Don’t add extra left-hand beats.</li></ul>'],
    [song('s1-r4', 'Oom (gốc) – Pah (quãng 5).', 'Oom (root) – Pah (fifth).')]);

  add('s1-12', '1.12', 'Rhythm 5 – Oom Pah Pah (3/4)', 'Rhythm 5 – Oom Pah Pah (3/4)',
    ['<ul><li>Nhịp <b>3 phách</b> như điệu waltz: “Oom-pah-pah, oom-pah-pah”.</li><li><b>Oom</b> = tay trái phách 1; <b>Pah Pah</b> = tay phải phách 2 và 3.</li><li>Cùng một hợp âm kéo dài 2 ô: ô thứ hai tay trái chuyển xuống <b>quãng 5 phía dưới</b>.</li><li>Không pedal. (Khác Oom Pah: 4 phách và cả “oom-pah” nằm ở tay trái.)</li></ul>'],
    ['<ul><li>A <b>3-beat</b> rhythm like a waltz: “Oom-pah-pah, oom-pah-pah”.</li><li><b>Oom</b> = left hand on beat 1; <b>Pah Pah</b> = right hand on beats 2 and 3.</li><li>Same chord over two bars: in the second bar the left hand moves down to the <b>fifth below</b>.</li><li>No pedal. (Unlike Oom Pah: 4 beats with both “oom” and “pah” in the left hand.)</li></ul>'],
    [song('s1-r5', 'Mỗi hợp âm 2 ô.', 'Each chord lasts two bars.')]);

  add('s1-13', '1.13', 'Rhythm 6 – 6/8 Split', 'Rhythm 6 – 6/8 Split',
    ['<ul><li>Nhịp <b>6/8</b>: 6 móc đơn mỗi ô, đếm “1 2 3 4 5 6”, nhấn vào 1 và 4.</li><li>Mẫu: tay trái <b>gốc → quãng 5</b>; tay phải <b>gốc → (3 + 5) cùng lúc → gốc</b>; cuối cùng tay trái <b>quãng 5</b>. Đi lên rồi đi xuống.</li><li>Giữ pedal suốt. Có cảm giác “giai điệu” rất hay cho các bài dân ca buồn.</li></ul>'],
    ['<ul><li><b>6/8</b> time: six eighth notes per bar, count “1 2 3 4 5 6”, accent 1 and 4.</li><li>Pattern: left hand <b>root → fifth</b>; right hand <b>root → (3rd + 5th) together → root</b>; finally left hand <b>fifth</b>. Up, then down.</li><li>Pedal throughout. It has a lovely melodic feel for moody folk songs.</li></ul>'],
    [song('s1-r6', 'Tiến trình Am – C – D – F – Am – C – E.', 'Progression Am – C – D – F – Am – C – E.')]);

  add('s1-14', '1.14', 'Hợp âm D, E, A, Bb & hợp âm 7', 'Chords D, E, A, Bb & Seventh Chords',
    ['<ul><li><b>D</b> = D F# A · <b>E</b> = E G# B · <b>A</b> = A C# E – hợp âm trưởng có <b>1 phím đen ở giữa</b>.</li><li><b>Bb</b> = Bb D F.</li></ul>',
     '<p><b>Hợp âm 7</b> thêm nốt thứ tư. Mẹo nhanh (tính từ nốt gốc ở quãng tám trên):</p>',
     '<ul><li><b>maj7</b> = phím <b>ngay bên trái</b> nốt gốc (thấp hơn nửa cung): Cmaj7 = C E G <b>B</b>.</li><li><b>7</b> = phím <b>cách 2</b> bên trái nốt gốc (thấp hơn 1 cung): C7 = C E G <b>Bb</b>.</li><li><b>m7</b> = hợp âm thứ + nốt 7 như trên: Am7 = A C E <b>G</b>.</li></ul>'],
    ['<ul><li><b>D</b> = D F# A · <b>E</b> = E G# B · <b>A</b> = A C# E – major chords with <b>one black key in the middle</b>.</li><li><b>Bb</b> = Bb D F.</li></ul>',
     '<p><b>Seventh chords</b> add a fourth note. Quick trick (from the root an octave up):</p>',
     '<ul><li><b>maj7</b> = the key <b>just left</b> of the root (a half step below): Cmaj7 = C E G <b>B</b>.</li><li><b>7</b> = <b>two keys</b> left of the root (a whole step below): C7 = C E G <b>Bb</b>.</li><li><b>m7</b> = minor chord + that same 7th: Am7 = A C E <b>G</b>.</li></ul>'],
    [{ t: 'chordShow', chords: ['D', 'E', 'A', 'Bb', 'Cmaj7', 'C7', 'G7', 'Am7'] }, { t: 'chords', chords: ['D', 'E', 'A', 'Bb', 'Cmaj7', 'C7', 'G7', 'A7', 'E7', 'D7'], count: 10 },
     song('s1-sev', 'Half Beat Bounce với hợp âm 7.', 'Half Beat Bounce with seventh chords.')]);

  add('s1-15', '1.15', 'Rhythm 7 – Split Chord', 'Rhythm 7 – Split Chord',
    ['<ul><li>Tay phải <b>tách</b> hợp âm: cả hợp âm → <b>ngón cái</b> → <b>ngón 3+5</b> cùng lúc → ngón cái…</li><li>Tay trái chơi nốt gốc (thấp 1 quãng tám) và <b>giữ</b>.</li><li>Giữ pedal suốt. Thêm hợp âm 7 (C → Cmaj7 → F) cho âm thanh rất “ballad”.</li></ul>'],
    ['<ul><li>Right hand <b>splits</b> the chord: whole chord → <b>thumb</b> → <b>fingers 3+5</b> together → thumb…</li><li>Left hand plays the root an octave lower and <b>holds</b> it.</li><li>Pedal throughout. Add sevenths (C → Cmaj7 → F) for a classic ballad sound.</li></ul>'],
    [song('s1-r7', 'Cả hợp âm · cái · 3+5 · cái', 'Chord · thumb · 3+5 · thumb')]);

  add('s1-16', '1.16', 'Rhythm 8 – Phong cách Country', 'Rhythm 8 – Country Style',
    ['<ul><li>Ba cách đệm country dễ nhất: <b>Oom Pah</b>, <b>Left note / Right split chord</b> và <b>12/8 shuffle</b> (pha trộn hai cách trên, mỗi phách “nhún” 3 nhịp con).</li><li>Bài tập trong app: kiểu “boom-chick” – tay trái <b>gốc</b> (1) · tay phải hợp âm (2) · tay trái <b>quãng 5 phía dưới</b> (3) · tay phải (4).</li><li>Không pedal, chơi gọn và có độ nảy.</li></ul>'],
    ['<ul><li>The three easiest country accompaniments: <b>Oom Pah</b>, <b>Left note / Right split chord</b> and the <b>12/8 shuffle</b> (a blend of both with a bouncy triplet feel).</li><li>App exercise: a “boom-chick” – left-hand <b>root</b> (1) · right-hand chord (2) · left-hand <b>fifth below</b> (3) · right hand (4).</li><li>No pedal; keep it crisp and bouncy.</li></ul>'],
    [song('s1-r8', 'Boom (trái) – chick (phải).', 'Boom (left) – chick (right).'), song('s1-shuffle', 'Đếm bốn nhóm 1-2-3; chơi ở 1 và 3 của mỗi nhóm. Bass vào đầu nhóm 1 và 3; tay phải xen vào.', 'Count four groups of 1-2-3; play on 1 and 3 of each group. Bass starts groups 1 and 3; the right hand fills around it.')]);

  add('s1-17', '1.17', 'Rhythm 9 – Twist', 'Rhythm 9 – Twist',
    ['<ul><li>Tay phải: <b>8 nửa phách</b> đều mỗi ô.</li><li>Tay trái: 3 nốt của <b>chính hợp âm đó</b> (gốc – 3 – 5) rơi vào “<b>1</b> và 2 <b>VÀ</b> 3 và <b>4</b> và”.</li><li>Không pedal. Mẹo: vỗ nhịp lên bàn bằng hai tay trước khi lên đàn.</li><li>Sau này khi tay phải dùng <b>thế đảo</b> (inversion), tay trái vẫn giữ thế gốc.</li></ul>'],
    ['<ul><li>Right hand: <b>8 even half beats</b> per bar.</li><li>Left hand: the 3 notes of <b>the same chord</b> (root – 3rd – 5th) on “<b>1</b> and 2 <b>AND</b> 3 and <b>4</b> and”.</li><li>No pedal. Tip: tap the rhythm on a table with both hands first.</li><li>Later, when the right hand uses <b>inversions</b>, the left hand stays in root position.</li></ul>'],
    [song('s1-r9', 'Tay trái 1 · 2½ · 4', 'Left hand 1 · 2½ · 4')]);

  add('s1-18', '1.18', 'Rhythm 10 – Static Broken Chord', 'Rhythm 10 – Static Broken Chord',
    ['<ul><li>Cho bài <b>rất chậm</b>, đổi hợp âm nhiều.</li><li>Tay phải <b>giữ nguyên vị trí</b> hợp âm và “chơi đùa” với các nốt dưới ngón: lúc cả khối, lúc rải lên/xuống, lúc vài nốt ngẫu hứng.</li><li><b>Đừng</b> chơi giai điệu – chỉ dùng nốt của hợp âm, giữ cảm giác đơn giản, thong thả, tinh tế.</li><li>Pedal theo mỗi lần đổi hợp âm.</li></ul>'],
    ['<ul><li>For <b>very slow</b> songs with many chord changes.</li><li>The right hand <b>stays in the chord position</b> and plays with the notes under the fingers: full chord, sweeps up/down, a few free notes.</li><li><b>Don’t</b> play the melody – chord tones only; keep it simple, deliberate and subtle.</li><li>Pedal at each chord change.</li></ul>'],
    [song('s1-r10', 'Một mẫu gợi ý – hãy tự biến tấu.', 'One suggested pattern – feel free to vary it.')]);

  add('s1-19', '1.19', 'Rhythm 11 – Three Beat Bounce', 'Rhythm 11 – Three Beat Bounce',
    ['<ul><li>Cho bài nhịp <b>3/4</b>. Tay phải đều 3 phách.</li><li>Tay trái phách <b>1</b> + <b>nửa phách</b> sau phách 2 và sau phách 3.</li><li>Bản “nhẹ”: phách 2 và 3 tay phải chỉ dùng ngón cái.</li><li>Pedal theo mỗi ô/hợp âm.</li></ul>'],
    ['<ul><li>For songs in <b>3/4</b>. Right hand plays a steady 3 beats.</li><li>Left hand on beat <b>1</b> plus a <b>half beat</b> after beat 2 and after beat 3.</li><li>“Light” version: right-hand thumb only on beats 2 and 3.</li><li>Pedal per bar/chord.</li></ul>'],
    [song('s1-r11', 'Tay trái 1 · 2½ · 3½', 'Left hand 1 · 2½ · 3½')]);

  add('s1-20', '1.20', 'Rhythm 12 – Bossa Nova Bounce', 'Rhythm 12 – Bossa Nova Bounce',
    ['<ul><li>Tay phải chỉ <b>3 hợp âm mỗi ô</b>: phách <b>1</b>, giữa phách 2–3 (“2 <b>VÀ</b>”) và phách <b>4</b> – cảm giác 3 + 3 + 2.</li><li>Tay trái lặp nốt gốc ở phách 1, 3-và, 4-và.</li><li>Vỗ nhịp trên bàn, đếm to, chậm trước. Có thể dùng hoặc không dùng pedal.</li></ul>'],
    ['<ul><li>Right hand plays just <b>3 chords per bar</b>: beat <b>1</b>, between beats 2 and 3 (“2 <b>AND</b>”) and beat <b>4</b> – a 3 + 3 + 2 feel.</li><li>Left hand repeats the root on beat 1, the and of 3, and the and of 4.</li><li>Tap it on a table and count aloud, slowly at first. Pedal optional.</li></ul>'],
    [song('s1-r12', 'Tay phải 1 · 2½ · 4', 'Right hand 1 · 2½ · 4')]);

  add('s1-21', '1.21', 'Rhythm 13 – Twist #2', 'Rhythm 13 – Twist #2',
    ['<ul><li>Giữ nguyên <b>tay trái của Twist</b>, nhưng <b>bớt</b> phần lớn phách tay phải.</li><li>Kết quả: nhẹ, thư thả, hơi “funky” – hợp với bài không cần dày đặc.</li><li>Không pedal.</li></ul>'],
    ['<ul><li>Keep the <b>Twist left hand</b>, but <b>drop</b> most of the right-hand beats.</li><li>Result: lighter, laid-back and a little funky – good for songs that need space.</li><li>No pedal.</li></ul>'],
    [song('s1-r13', 'Tay phải: 1-và, 3-và, 4-và', 'Right hand: the and of 1, 3, and 4')]);

  add('s1-22', '1.22', 'Rhythm 14 – Reggae cơ bản', 'Rhythm 14 – Basic Reggae',
    ['<ul><li>Reggae chơi vào <b>phách nghịch</b> (off-beat) – giữa các phách chính.</li><li>Hợp âm <b>ngắn, gọn</b> (staccato), <b>không</b> pedal.</li><li>Chọn âm sắc <b>Electric Piano</b> nếu đàn có. Hãy <b>nghe và bắt chước cảm giác</b> hơn là đọc từng nốt.</li></ul>'],
    ['<ul><li>Reggae is played on the <b>off-beats</b> – between the main beats.</li><li><b>Short, clipped</b> chords (staccato), <b>no</b> pedal.</li><li>Pick an <b>Electric Piano</b> sound if available. <b>Listen and copy the feel</b> rather than reading every note.</li></ul>'],
    [song('s1-r14', 'Hợp âm ở các nửa phách “và”.', 'Chords on the “and” half beats.')]);

  add('s1-23', '1.23', 'Checkpoint Section 1', 'Section 1 Checkpoint',
    ['<p>Trước khi sang <b>Section 2 – Blues cơ bản</b>, hãy tự kiểm tra:</p>'],
    ['<p>Before moving on to <b>Section 2 – Basic Blues</b>, check yourself:</p>'],
    [{ t: 'check', items: [
      { vi: 'Gọi tên mọi phím trắng ngay lập tức', en: 'I can name every white key instantly' },
      { vi: 'Bấm được 7 hợp âm gia đình C + D, E, A, Bb', en: 'I can play the 7 C-family chords + D, E, A, Bb' },
      { vi: 'Tạo được hợp âm maj7 và 7 bằng mẹo “1 phím / 2 phím”', en: 'I can form maj7 and 7 chords with the “1 key / 2 keys” trick' },
      { vi: 'Hiểu khuông nhạc, ô nhịp, phách và trường độ cơ bản', en: 'I understand staves, bars, beats and basic note values' },
      { vi: 'Chơi được ít nhất 8/14 rhythm mà không cần nhìn hướng dẫn', en: 'I can play at least 8 of the 14 rhythms without the guide' },
      { vi: 'Dùng pedal sạch khi đổi hợp âm', en: 'I can pedal cleanly at chord changes' },
      { vi: 'Đã áp dụng các rhythm vào vài bài hát yêu thích', en: 'I have applied the rhythms to a few favourite songs' }] },
     { t: 'keys', mode: 'white', count: 15 }, { t: 'chords', chords: CF.concat(['D', 'E', 'A', 'Bb', 'C7', 'G7']), count: 12 }]);

  var sections = [{ id: 's1', n: 1, title: { vi: 'Section 1 – Hợp âm & nhịp đệm cơ bản', en: 'Section 1 – Basic Chords & Rhythms' }, lessons: L }];
  var soon = [
    ['Blues cơ bản', 'Basic Blues'], ['Thế đảo & tiến trình', 'Inversions & Progressions'], ['Hợp âm nâng cao & nhịp mới', 'Advanced Chords & New Rhythms'],
    ['Mẹo nhạc lý & tiến trình kinh điển', 'Theory Tricks & Classic Progressions'], ['Ballad', 'Ballads'], ['Jazz', 'Jazz'], ['Blues & ứng tấu', 'Blues & Improvisation'],
    ['Sáng tác giai điệu', 'Composing Melodies'], ['Gam, hợp âm rải & bài luyện', 'Scales, Arpeggios & Workouts'], ['Cổ điển', 'Classical']];
  soon.forEach(function (s, i) { sections.push({ id: 's' + (i + 2), n: i + 2, title: { vi: 'Section ' + (i + 2) + ' – ' + s[0], en: 'Section ' + (i + 2) + ' – ' + s[1] }, lessons: [], soon: true }); });

  window.ATELIER_KEYS_LESSONS = { sections: sections, songs: songs, rhVoicing: rhVoicing, parseChord: parseChord };
})();

/* v2.2: Section 1 repertoire. Page references are workbook physical pages. */
(()=>{
'use strict';
const A=window.ATELIER_KEYS_LESSONS;
const section=A.sections.find(s=>s.id==='s1');
const lesson=id=>section.lessons.find(l=>l.id==='s1-'+id);
const refs={
'05':[[26,'Blue Moon'],[26,'All I Have to Do Is Dream','The Everly Brothers'],[26,'Earth Angel','The Penguins'],[26,'A Teenager in Love','Dion and the Belmonts'],[26,'Beyond the Sea','Bobby Darin']],
'08':[[63,'Auld Lang Syne'],[65,'Carrickfergus'],[66,'Blue Moon'],[66,'Let It Be','The Beatles'],[67,'Lean on Me','Bill Withers'],[68,'Say Something','A Great Big World'],[68,'When We Were Young','Adele']],
'10':[[81,'Auld Lang Syne'],[81,'Carrickfergus'],[82,'Plaisir d’Amour'],[82,'Sometimes I Feel Like a Motherless Child'],[83,'No Woman, No Cry','Bob Marley'],[83,'Let It Be','The Beatles'],[83,'Jolene','Dolly Parton']],
'11':[[106,'Happy Birthday to You'],[107,'When the Saints Go Marching In'],[107,'Yankee Doodle'],[108,'Whiskey in the Jar'],[108,'Froggie Went A-Courtin’']],
'12':[[156,'The Wild Rover'],[158,'Blow the Man Down'],[158,'Lavender’s Blue'],[159,'We Wish You a Merry Christmas'],[160,'Molly Malone'],[161,'Daisy Bell (Bicycle Built for Two)'],[162,'My Bonnie Lies over the Ocean']],
'13':[[173,'O Holy Night'],[173,'Fallin’','Alicia Keys'],[174,'Swing Low, Sweet Chariot'],[175,'Plaisir d’Amour'],[175,'Silent Night'],[341,'House of the Rising Sun','traditional folk']],
'14':[[185,'Aura Lee'],[185,'Love Me Tender','Elvis Presley'],[186,'Happy Birthday to You']],
'15':[[208,'Swing Low, Sweet Chariot'],[208,'Auld Lang Syne'],[209,'Something','The Beatles'],[209,'Streets of London','Ralph McTell'],[210,'Hey There Delilah','Plain White T’s'],[211,'Jealous Guy','John Lennon']],
'16':[[236,'Jambalaya (On the Bayou)','Hank Williams','Oom Pah'],[236,'You Are My Sunshine','Johnny Cash','Oom Pah'],[239,'King of the Road','Roger Miller','12/8 Shuffle'],[239,'Crazy','Patsy Cline','12/8 Shuffle']],
'17':[[248,'Let’s Twist Again','Chubby Checker'],[250,'Stand by Me','Ben E. King'],[250,'Under the Boardwalk','The Drifters'],[250,'Barbara Ann','The Beach Boys'],[250,'Only the Lonely','Roy Orbison']],
'18':[[270,'Swing Low, Sweet Chariot'],[270,'Amazing Grace'],[270,'Auld Lang Syne'],[271,'Danny Boy'],[271,'Carrickfergus'],[272,'Abide with Me'],[273,'Aura Lee'],[274,'The Parting Glass']],
'19':[[289,'Plaisir d’Amour'],[289,'Silent Night'],[290,'Amazing Grace'],[291,'Jock Stewart'],[292,'Piano Man','Billy Joel'],[292,'Morning Has Broken','Cat Stevens']],
'20':[[304,'Trouble So Hard','Vera Hall'],[307,'Will You Love Me Tomorrow','Amy Winehouse'],[307,'Shape of You','Ed Sheeran']],
'21':[[320,'Whiskey in the Jar'],[321,'My Bonnie Lies over the Ocean'],[322,'Oh! Susanna'],[323,'Happy Birthday to You'],[325,'Only the Lonely','Roy Orbison'],[325,'Barbara Ann','The Beach Boys']],
'22':[[332,'Swing Low, Sweet Chariot','UB40'],[333,'I Shot the Sheriff','Bob Marley'],[333,'Three Little Birds','Bob Marley'],[333,'One Love','Bob Marley'],[333,'No Woman, No Cry','Bob Marley'],[334,'Could You Be Loved','Bob Marley'],[335,'Red Red Wine','UB40']]};
const drills=[
['08','auld-straight','Auld Lang Syne','straight',80,'4/4','C G C F C G F C',63],
['10','auld-bounce','Auld Lang Syne','bounce',76,'4/4','C G C F C G F C',81],
['11','saints-oom','When the Saints Go Marching In','oom',94,'4/4','C C C G7 C F C G7 C',107],
['11','yankee-oom','Yankee Doodle','oom',96,'4/4','C G7 C G7 C F C G7 C',107],
['12','wild-waltz','The Wild Rover','waltz',106,'3/4','G G G C G C D G',156],
['12','bonnie-waltz','My Bonnie Lies over the Ocean','waltz',102,'3/4','G C G G A A D D G C G G C D G G',162],
['12','malone-waltz','Molly Malone','waltz',96,'3/4','C Am Dm G C Am Dm G C Am Dm G C Am G C',160],
['12','lavender-waltz','Lavender’s Blue','waltz',96,'3/4','D G D A D G A D',158],
['13','rising-split','House of the Rising Sun','split68',84,'6/8','Am C D F Am C E E Am C D F Am E Am Am',341],
['13','silent-split','Silent Night','split68',70,'6/8','C C C C G G C C F F C C F F C C G G C C',175],
['14','aura-seventh','Aura Lee','bounce',72,'4/4','C D7 G7 C C D7 G7 C E7 Am C7 F C A7 D7 G7 C',185],
['15','auld-split','Auld Lang Syne','split44',76,'4/4','C G C F C G F C',208],
['18','grace-static','Amazing Grace','static',78,'3/4','C C F C C C G G C C F C C G C C',270],
['19','grace-bounce','Amazing Grace','bounce34',82,'3/4','C C F C C C G G C C F C C G C C',290],
['19','silent-bounce','Silent Night','bounce34',74,'3/4','C C C C G G C C F F C C F F C C G G C C',289],
['21','susanna-twist','Oh! Susanna','twist',88,'4/4','C C C G7 C C G7 C F F C G7 C C G7 C',322],
['21','bonnie-twist','My Bonnie Lies over the Ocean','twist',84,'4/4','G C G A D D G C G C D G',321],
['22','swing-reggae','Swing Low, Sweet Chariot','reggae',78,'4/4','C F C C C F G7 C C F C C C F G7 C',332]];
const labels={straight:'Straight Beat',bounce:'Half Beat Bounce',oom:'Oom Pah',waltz:'Oom Pah Pah',split68:'6/8 Split',split44:'Split Chord',static:'Static Broken Chord',bounce34:'Three Beat Bounce',twist:'Twist #2',reggae:'Reggae Off-beat'};
const songs=drills.map(([unit,slug,title,pattern,bpm,timeSig,chart,page])=>{
 const [num,den]=timeSig.split('/').map(Number), bar=num*4/den, notes=[], chords=chart.split(' ');
 chords.forEach((ch,b)=>{
  const rh=A.rhVoicing(ch), lo=rh[0]-12;
  const put=(hand,pitch,at,dur)=>[].concat(pitch).forEach(midi=>notes.push({hand,midi,time:b*bar+at,dur:Math.min(dur,bar-at),level:'easy'}));
  const l=(at,p=lo,d=.9)=>put('L',p,at,d), r=(at,p=rh,d=.8)=>put('R',p,at,d);
  if(pattern==='straight'){l(0,lo,2);l(2,lo,2);[0,1,2,3].forEach(i=>r(i));}
  if(pattern==='bounce'){[0,1,2,3].forEach(i=>r(i));[0,1.5,2,3.5].forEach(i=>l(i,lo,.45));}
  if(pattern==='oom'){[0,1,2,3].forEach(i=>r(i));l(0,lo,1.8);l(2,lo+7,1.8);}
  if(pattern==='waltz'){l(0,b>0&&chords[b-1]===ch&&b%2?lo-5:lo);r(1);r(2);}
  if(pattern==='split68'){l(0,lo,.45);l(.5,lo+7,.45);r(1,rh[0],.45);r(1.5,rh.slice(1),.45);r(2,rh[0],.45);l(2.5,lo+7,.45);}
  if(pattern==='split44'){l(0,lo,3.9);r(0);r(1,rh[0]);r(2,rh.slice(1));r(3,rh[0]);}
  if(pattern==='static'){l(0,lo,2.9);r(0);r(1,rh[0],.45);r(1.5,rh[1],.45);r(2,rh[2]);}
  if(pattern==='bounce34'){[0,1,2].forEach(i=>r(i));[0,1.5,2.5].forEach(i=>l(i,lo,.45));}
  if(pattern==='twist'){l(0,lo,1.4);l(1.5,lo+rh[1]-rh[0],1.4);l(3,lo+rh[2]-rh[0]);[.5,2.5,3.5].forEach(i=>r(i,rh,.4));}
  if(pattern==='reggae'){[0,1.25,2,3.25].forEach(i=>l(i,lo,.2));[.5,1.5,2.5,3.5].forEach(i=>r(i,rh,.24));}
 });
 notes.sort((a,b)=>a.time-b.time||a.midi-b.midi);
 const id='s1-app-'+slug, progression=chords.join(' | ');
 lesson(unit).ex.push({t:'song',song:id,note:{vi:`Bản đệm tập hát, không có giai điệu. Một hợp âm mỗi ô: ${progression}. Tham chiếu tr. 1-${page}.`,en:`Sing-along backing, no melody. One chord per bar: ${progression}. Reference p. 1-${page}.`}});
 return {id,title:title+' / '+labels[pattern],artist:'Atelier Keys',youtubeUrl:'',bpm,timeSig,notes,lesson:true};
});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const [id,rows] of Object.entries(refs))for(const lang of ['vi','en']){
 const vi=lang==='vi';
 const lines=rows.map(([page,title,artist,sub])=>{
  const url='https://www.youtube.com/results?search_query='+encodeURIComponent(title+' '+(artist||'')+' piano');
  const playable=drills.some(d=>d[0]===id&&d[2]===title);
  return `<li><b>${esc(title)}</b>${artist?' · '+esc(artist):''}${sub?' · '+esc(sub):''} <small>(1-${page})</small> · ${playable?(vi?'Có bản đệm bên dưới':'Backing exercise below'):(vi?'Nghe tham chiếu':'Listening reference')} · <a style="color:var(--gold)" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${vi?'Tìm bản nghe':'Find a recording'}</a></li>`;
 }).join('');
 lesson(id).body[lang].push(`<details class="tipbox"><summary>${vi?'Áp dụng vào bài hát':'Apply it to songs'} (${rows.length})</summary><p>${vi?'Nghe một đoạn ngắn, đếm phách, rồi tập phần đệm ở 60–70% tốc độ. Mẫu trong tài liệu có thể là biến thể, không phải nhịp nguyên bản của bản thu.':'Listen to a short phrase, count the pulse, then practise the backing at 60–70% speed. The workbook uses adaptations, not necessarily the groove of the original recording.'}</p><ul>${lines}</ul></details>`);
}
lesson('04').body.vi[0]='<p>Bài này dùng <b>hợp âm ba nốt</b>. Trong thế gốc, nốt đặt tên cho hợp âm ở dưới cùng. C, Am, F và G trong bài đều dùng phím trắng.</p>';
lesson('04').body.en[0]='<p>This lesson uses <b>three-note chords</b>. In root position, the note that names the chord is at the bottom. C, Am, F and G here use only white keys.</p>';
lesson('06').body.vi[1]='<ul><li>Khóa Sol đánh dấu dòng G4, khóa Fa đánh dấu dòng F3. Cả hai khóa đều có thể ghi nốt trên hoặc dưới C4 bằng dòng kẻ phụ.</li><li>Đọc từ trái sang phải; các nốt thẳng hàng dọc thường bắt đầu cùng lúc.</li><li>Trong 4/4: nốt tròn = 4 phách, trắng = 2, đen = 1, móc đơn = ½.</li></ul>';
lesson('06').body.en[1]='<ul><li>The treble clef marks G4; the bass clef marks F3. Either clef can use ledger lines for notes above or below middle C.</li><li>Read left to right; vertically aligned notes generally start together.</li><li>In 4/4: whole = 4 beats, half = 2, quarter = 1, eighth = ½.</li></ul>';
A.songs.push(...songs);
A.section1Repertoire={refs,songs};
})();
