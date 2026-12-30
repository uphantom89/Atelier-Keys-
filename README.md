# 🎹 Atelier Keys

**Interactive Falling-Notes Piano Trainer with Mic Pitch Detection & Piano Lessons**
Web app tĩnh, chạy miễn phí trên GitHub Pages, cài được dạng PWA trên iPhone. Giao diện và bài học song ngữ **Tiếng Việt / English** (nút **VI | EN** góc phải).

*Static web app, free on GitHub Pages, installable as a PWA on iPhone. UI and lessons are bilingual **Vietnamese / English** (toggle **VI | EN** top-right).*

---

## 🇻🇳 TIẾNG VIỆT

### 1. Tính năng
- **📚 Bài học (Piano Lesson):** lộ trình “hợp âm trước / rhythm-style”. Section 1 gồm **23 bài** (1.1 → 1.23): phương pháp, tư thế & cách tập, làm quen bàn phím, hợp âm C–Am–F–G, ký âm cơ bản, gia đình hợp âm C, 14 rhythm (Left note/Right chord, Straight beat, Half beat bounce, Oom pah, Oom pah pah, 6/8 split, Split chord, Country, Twist, Static broken chord, Three beat bounce, Bossa nova bounce, Twist #2, Reggae), hợp âm D/E/A/Bb & hợp âm 7, ballad hợp âm rải, checkpoint. Section 2–11 hiển thị “sắp có”.
- Mỗi bài có phần **Thực hành ngay trong app**:
  - Quiz gọi tên phím trắng / phím đen / đúng quãng tám
  - Quiz đọc nốt khóa Sol / khóa Fa
  - Thế bấm hợp âm (chạm để nghe & xem trên phím) + quiz bấm hợp âm (có Gợi ý, Nghe)
  - **17 bài tập nốt rơi** sinh tự động theo từng rhythm → “Nghe thử” hoặc “Tập ngay” (Chờ nốt)
  - Checklist tự kiểm tra; tiến độ lưu trên máy; quiz đạt khi ≥ 80%
  - Trả lời bằng **đàn thật qua micro**, **chạm phím ảo**, hoặc **bàn phím máy tính**
  - Tùy chọn **Hiện song ngữ VI + EN** để đọc cả hai ngôn ngữ cùng lúc
- **🎹 Tập luyện:** nốt rơi Canvas 60fps, tay phải 🔵 / tay trái 🟠, chế độ Chờ nốt / Theo nhịp / Nghe mẫu, Dễ/Vừa/Khó, tập từng tay, lặp ô, tốc độ 25–150%.
- **Micro:** YIN pitch detection, lọc nhiễu `minRMS`, chống rung, sai số ±25 cents, xử lý hợp âm (nốt cao nhất / nốt gốc / bất kỳ / đủ nốt).
- **Thêm bài:** Import MIDI/MusicXML, dán JSON, AI Prompt Builder (prompt theo ngôn ngữ giao diện), nhúng YouTube tham chiếu.

### 2. Cấu trúc
```
atelier-keys/
├── index.html            # UI + engine + i18n VI/EN + module Bài học
├── lessons.js            # Nội dung bài học song ngữ + bộ sinh bài tập rhythm
├── songs.js              # 6 bài mẫu public domain (easy/medium/hard)
├── sw.js                 # Service Worker (offline)
├── manifest.webmanifest  # PWA
├── icons/
└── README.md
```

### 3. Deploy lên GitHub Pages
1. Tạo repo (Public), upload toàn bộ file vào **thư mục gốc** nhánh `main`.
2. Vào **Settings của repo** (tab ngang của repo) → **Pages**. ⚠️ Không nhầm với **Account Settings** (avatar → Settings).
3. Source: **Deploy from a branch** → `main` / `/(root)` → **Save**. Link: `https://<username>.github.io/<repo>/`
4. Cập nhật mà iPhone vẫn hiện bản cũ → tăng `CACHE` trong `sw.js` (vd `atelier-keys-v2.0.1`) rồi mở app 2 lần.

### 4. Cài trên iPhone & dùng micro
1. Mở link bằng **Safari** → **Chia sẻ** → **Thêm vào MH chính**.
2. Bấm **🎤 Bật Micro & Tập** → **Cho phép**. Lỡ từ chối: **Cài đặt → Safari → Micro**.
3. **🎚 Chỉnh độ nhạy Micro** → **Tự đo tiếng ồn (2 giây)** khi im lặng. Phòng ồn → giảm độ nhạy; đánh nhẹ không nhận → tăng.
4. Bật **Chấp nhận lệch quãng 8**; với hợp âm chọn **“Chỉ cần nốt cao nhất”**. Trong quiz hợp âm, hãy **rải lần lượt** từng nốt.
5. Nghe YouTube khi bật micro → dùng **tai nghe**. Không có tiếng → kiểm tra **nút gạt im lặng**.

### 5. Thêm bài học cho Section 2–11
Mở `lessons.js`, thêm bài theo mẫu `add(id, n, tiêu đề VI, tiêu đề EN, [nội dung VI], [nội dung EN], [bài tập])` và đưa vào `sections`. Loại bài tập: `check`, `keys` (`white`/`black`/`octave`), `staff` (`treble`/`bass`), `chordShow`, `chords`, `song` (dùng `rhythmSong(...)` với pattern `r1`…`r14` hoặc tự thêm pattern).

> **Ghi chú nội dung:** Lộ trình bài học dựa theo phương pháp và cấu trúc khóa **Pianoforall** (© Robin Hall). Văn bản trong app là bản **tóm tắt viết lại** để thực hành, không sao chép tài liệu gốc; hãy học kèm video/PDF chính thức của khóa học. Bài tập nốt rơi là tiến trình hợp âm do app tự sinh.

---

## 🇬🇧 ENGLISH

### 1. Features
- **📚 Lessons:** a “chords-first / rhythm-style” path. Section 1 has **23 lessons** (1.1 → 1.23): the approach, posture & practice habits, the keyboard, C–Am–F–G, basic notation, the C-family chords, 14 rhythms, D/E/A/Bb & seventh chords, the broken-chord ballad and a checkpoint. Sections 2–11 show as “coming soon”.
- Every lesson has **in-app practice**: white/black/octave key quizzes, treble/bass note-reading quizzes, chord shapes (tap to hear) + chord quiz (Hint, Listen), **17 auto-generated falling-notes exercises** (Preview / Practise now in Wait mode), self-check lists. Progress is saved locally; quizzes pass at ≥ 80%. Answer with a **real piano via the mic**, the **on-screen keys** or the **computer keyboard**. Optional **Show both VI + EN**.
- **🎹 Practice:** 60 fps falling notes, right 🔵 / left 🟠 hands, Wait / Play / Demo modes, Easy/Medium/Hard, hand isolation, bar looping, 25–150% speed.
- **Mic:** YIN pitch detection, `minRMS` noise gate, debounce, ±25 cents tolerance, chord handling (top / root / any / all).
- **Add songs:** MIDI/MusicXML import, JSON paste, AI Prompt Builder (prompt follows UI language), YouTube reference player.

### 2. Deploy to GitHub Pages
1. Create a public repo and upload everything to the **root** of `main`.
2. Open the **repository’s Settings** tab → **Pages** (⚠️ not your **Account Settings** under the avatar).
3. Source: **Deploy from a branch** → `main` / `/(root)` → **Save**. URL: `https://<username>.github.io/<repo>/`
4. If the iPhone keeps the old version, bump `CACHE` in `sw.js` and reopen the app twice.

### 3. iPhone install & microphone
1. Open the URL in **Safari** → **Share** → **Add to Home Screen**.
2. Tap **🎤 Enable Mic & Practice** → **Allow**. If denied: **Settings → Safari → Microphone**.
3. **🎚 Mic sensitivity** → **Measure noise (2 s)** in silence; lower sensitivity in noisy rooms, raise it if soft playing isn’t detected.
4. Enable **Accept octave errors**; for chords use **“Top note only”**. In chord quizzes, **roll** the chord one note at a time.
5. Use **headphones** for YouTube while the mic is on. No sound? Check the **silent switch**.

> **Content note:** The lesson path follows the approach and structure of the **Pianoforall** course (© Robin Hall). In-app text is a **rewritten summary** for practice, not a copy of the course material – use it alongside the official videos/PDFs. Falling-notes exercises are app-generated chord progressions.

## Source notes / Tham chiếu
Section 1 workbook, Robin Hall (2021), pp. 1-237–238 (Country Shuffle), 1-301 (Bossa Nova Bounce), 1-316 (Twist #2). These exercises use original practice progressions; the PDF is not included. / Bài tập dùng vòng hợp âm tự soạn; không đính kèm PDF.

## v2.2 · Bản đầy đủ / Complete release

**VI:** Giải nén ZIP và chép **nội dung bên trong** vào đúng thư mục GitHub Pages đang dùng (`/ (root)` hoặc `/docs`). Giữ nguyên thư mục `icons/` và file `.nojekyll`. Không cần Python, npm hay script cập nhật. Giữ nguyên địa chỉ web của v2.1 để tiếp tục dùng bài riêng và tiến độ đã lưu trên cùng trình duyệt. Nếu vẫn thấy v2.1, mở trang khi có mạng, chờ vài giây rồi tải lại.

**EN:** Extract the ZIP and copy **its contents** into your existing GitHub Pages publishing directory (`/ (root)` or `/docs`). Keep `icons/` and `.nojekyll`. No Python, npm, or upgrade script is required. Keep your v2.1 site address to retain your own songs and progress in the same browser. If v2.1 is still displayed, open the site online, wait a few seconds, then reload.

- **VI:** Section 1 có 23 bài học. Phần mới bổ sung 18 bài đệm từ 13 ca khúc và 63 tựa nghe tham chiếu; mở **Bài học → 1.13 → House of the Rising Sun → Tập ngay** để thử nhịp 6/8. Các bản đệm không chứa giai điệu, lời hoặc bản thu gốc. Các liên kết tìm bản nghe cần Internet; bài tập nốt rơi dùng được offline sau khi app đã được lưu vào bộ nhớ đệm.
- **EN:** Section 1 contains 23 lessons. This release adds 18 backing exercises for 13 songs and 63 listening titles. Open **Lessons → 1.13 → House of the Rising Sun → Practice now** to try the 6/8 pattern. Backings contain no melody, lyrics, or original recordings. Listening links require internet; falling-note exercises work offline once the app is cached.
