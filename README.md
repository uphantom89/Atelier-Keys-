# 🎹 Atelier Keys

**Interactive Falling-Notes Piano Trainer with Mic Pitch Detection** — web app tĩnh, chạy miễn phí trên GitHub Pages, cài được dạng PWA trên iPhone.

- Nốt rơi (falling notes) Canvas 60fps, bàn phím 2 tay (🔵 Tay phải · 🟠 Tay trái)
- Nghe đàn thật qua micro (thuật toán YIN, lọc nhiễu `minRMS`, chống rung `debounce`)
- Chế độ **Chờ nốt (Wait-for-Note)**, **Theo nhịp (Play)**, **Nghe mẫu (Demo)**
- 3 cấp độ **Dễ / Vừa / Khó**, tập **Tay phải / Tay trái / Cả 2 tay**, lặp ô nhịp, chỉnh tốc độ
- Import **MIDI / MusicXML**, dán **JSON**, **AI Prompt Builder**, nhúng **YouTube** làm bản tham chiếu
- Chạy offline sau lần mở đầu tiên (Service Worker)

---

## 1. Cấu trúc project

```
atelier-keys/
├── index.html            # Toàn bộ UI + engine (canvas, micro, pitch detection, import, prompt builder)
├── songs.js              # Kho bài mẫu: window.ATELIER_KEYS_SONGS (6 bài public domain, đủ 3 cấp độ)
├── sw.js                 # Service Worker cache app shell
├── manifest.webmanifest  # Cấu hình PWA
├── icons/                # Icon 192, 512, apple-touch-icon 180
├── .nojekyll
└── README.md
```

Bài có sẵn: Twinkle Twinkle Little Star · Ode to Joy · Jingle Bells (Chorus) · Minuet in G · Canon in D (Theme) · Für Elise (Opening).

---

## 2. Deploy lên GitHub Pages (repo-level)

1. Tạo repo mới trên GitHub, ví dụ `atelier-keys` (chọn **Public**).
2. Upload toàn bộ file/thư mục ở trên vào **thư mục gốc** của repo (nhánh `main`).
3. Mở **trang của repo** → tab **Settings** (thanh tab ngang của repo: Code · Issues · … · **Settings**).
   > ⚠️ Không nhầm với **Account Settings** (bấm avatar góc phải → Settings). Mục Pages chỉ nằm trong Settings **của repo**.
4. Cột trái chọn **Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main** / **/(root)** → **Save**.
5. Chờ 1–2 phút, link sẽ là: `https://<username>.github.io/atelier-keys/`

**Cập nhật phiên bản:** sửa file → commit. Nếu iPhone vẫn hiện bản cũ, tăng số trong `sw.js` (`const CACHE = 'atelier-keys-v1.0.1'`) rồi mở lại app 2 lần.

---

## 3. Cài lên iPhone (PWA)

1. Mở link GitHub Pages bằng **Safari**.
2. Bấm nút **Chia sẻ** (ô vuông mũi tên lên) → **Thêm vào MH chính / Add to Home Screen** → **Thêm**.
3. Mở app từ icon **Atelier Keys**. Nên xoay **ngang** để bàn phím rộng hơn.

---

## 4. Dùng micro trên iOS Safari

1. Bấm **🎤 Bật Micro & Tập** → chọn **Cho phép**. (Micro chỉ chạy trên HTTPS – GitHub Pages đã có sẵn.)
2. Nếu lỡ bấm *Không cho phép*: **Cài đặt → Safari → Micro → Hỏi / Cho phép**, rồi tải lại trang. iOS có thể hỏi lại quyền mỗi lần mở app.
3. Bấm **🎚 Chỉnh độ nhạy Micro**:
   - Giữ im lặng, bấm **Tự đo tiếng ồn (2 giây)** để app tự đặt ngưỡng.
   - Phòng ồn / dùng loa ngoài → **giảm độ nhạy**. Đánh nhẹ không nhận → **tăng độ nhạy**.
   - **Sai số ±25 cents** mặc định; đàn hơi lệch chuẩn thì tăng lên 35–50, hoặc chỉnh **A4** (430–450 Hz).
   - Bật **Chấp nhận lệch quãng 8** vì micro điện thoại hay bắt nhầm bồi âm (nhất là nốt bass).
4. **Hợp âm:** micro khó tách nhiều nốt piano cùng lúc → chọn **“Chỉ cần đánh đúng nốt cao nhất (giai điệu)”** hoặc **“nốt gốc”** để không bị kẹt.
5. Đặt điện thoại cách đàn 30–60 cm. Khi bật micro, app tự tắt âm hướng dẫn (trừ khi bạn tích “dùng tai nghe”).
6. Nghe YouTube khi đang bật micro: **dùng tai nghe**, nếu không micro sẽ nghe cả loa. Khi micro bật, iOS có thể giảm âm lượng loa – đây là hành vi của hệ thống.
7. Không có âm thanh khi chạm phím ảo? Kiểm tra **nút gạt im lặng** bên hông iPhone.

**Không có đàn/micro?** Chạm trực tiếp lên phím ảo, hoặc dùng bàn phím máy tính: `A W S E D F T G Y H U J K` = C→C, `Z/X` đổi quãng 8, `Space` chạy/dừng.

---

## 5. Thêm bài mới

| Cách | Mô tả |
|---|---|
| **Import MIDI / MusicXML** | `.mid/.midi` đọc bằng `@tonejs/midi` (CDN, có bộ đọc dự phòng offline). `.musicxml/.xml` không nén. File nhập là bản **Hard**; app tự giản lược ra Easy/Medium. |
| **AI Prompt Builder** | Nhập tên bài / link YouTube, cấp độ, số ô nhịp → **Copy prompt** → gửi AI khác → dán JSON trả về vào ô **Dán JSON**. |
| **Dán JSON** | Tự bỏ fence ```json nếu có, kiểm tra lỗi từng nốt, tự đổi id nếu trùng. |
| **Sửa `songs.js`** | Thêm object vào `window.ATELIER_KEYS_SONGS` để mọi người dùng đều có bài. |

> **Vì sao không tự tách nốt từ link YouTube?** GitHub Pages là hosting tĩnh (không backend) và YouTube chặn tải dữ liệu chéo (CORS), nên trình duyệt không thể lấy audio để phổ nốt. Link YouTube chỉ dùng để **nhúng player tham chiếu** (hỗ trợ `watch?v=`, `youtu.be/`, `shorts/`, `embed/`, `live/`, tham số `t=`).

### Schema JSON

```json
{
  "id": "unique-slug",
  "title": "Tên bài",
  "artist": "Nghệ sĩ",
  "youtubeUrl": "",
  "bpm": 88,
  "timeSig": "4/4",
  "notes": [
    { "hand": "R", "midi": 64, "time": 0, "dur": 1, "level": "easy" },
    { "hand": "L", "midi": 48, "time": 0, "dur": 4, "level": "easy" }
  ]
}
```

- `time`, `dur`: tính bằng **phách nốt đen** (ô 4/4 = 4, 3/4 = 3, 6/8 = 3). `bpm` theo nốt đen.
- `midi`: C4 = 60, A4 = 69. `hand`: `R` (giai điệu) / `L` (bass/đệm).
- `level`: cấp độ **thấp nhất** mà nốt xuất hiện (cộng dồn): `easy` ⊂ `medium` ⊂ `hard`.
- Bài **không có** `level` (MIDI, MusicXML, JSON thiếu level) → app **tự giản lược**:
  - **Easy:** RH giữ nốt cao nhất mỗi thời điểm, bỏ nốt lướt ngắn lệch phách; LH 1 nốt gốc đầu mỗi ô nhịp.
  - **Medium:** RH tối đa 2 nốt; LH quãng 5 / hợp âm ≤ 3 nốt mỗi nửa ô nhịp.
  - **Hard:** giữ nguyên bản gốc.

---

## 6. Giới hạn đã biết

- Micro điện thoại nhận diện **1 nốt** tốt nhất; hợp âm dùng chế độ “nốt cao nhất / nốt gốc”.
- Nốt rất trầm (dưới ~G1) khó nhận do micro điện thoại bắt yếu tần số thấp.
- Bài của bạn lưu trong `localStorage` của từng trình duyệt; dùng **Thư viện → Xuất bài của tôi** để sao lưu/chia sẻ.
- `.mxl` (MusicXML nén) chưa hỗ trợ – xuất lại dạng `.musicxml`.
