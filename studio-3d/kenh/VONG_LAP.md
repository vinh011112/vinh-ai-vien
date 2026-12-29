# Vòng lặp hằng ngày (17:12 giờ Hàn)

Mỗi lần chạy: làm 3 tập mới → cho vào lịch → giao file → báo ngắn bằng tiếng Việt.

## 1. Đăng
**Từ 28/12/2026 không đăng qua vidIQ nữa (người dùng yêu cầu).** Bot trên máy người dùng tải video và hẹn lịch: xem `bot/README.md`. Phiên này chỉ làm tập mới, thêm vào `lich_dang.json` và giao file.

## 2. Làm tập mới
1. Lấy 3 tập chưa đánh dấu trong `KE_HOACH_100_TAP.md`, viết theo mục "Cách viết" của `KHO_CHUYEN_THAT.md`. Mẫu duy nhất: `episodes/ep038.js` (`fast:1`). Không viết theo kiểu ep001–ep037 nữa.
2. Bắt buộc: 40–55 giây, 30–40 cảnh, trung bình 1,2–1,6 giây một cảnh, đổi người/góc máy ở gần như mọi câu.
   - Thoại đặt trong `l:[[ai, chữ, tiếng Anh, {w, st, y}]]`; độ dài cảnh tự tính theo giọng thật, không điền `d` trừ cảnh không lời. `w` = nghỉ trước câu, `post` = nghỉ sau cảnh, `y` = chỗ đặt chữ (đừng che miệng). Mốc trong cảnh viết `'L0+.4'` (đầu câu 0) hoặc `'E0'` (cuối câu 0).
   - Diễn giọng `st`: shout, whisper, cry, panic, drag, flat, low, high, ghép bằng `+`. Mỗi tập ít nhất 6 kiểu khác nhau.
   - Hình: `zoom:[[giây, hệ số]]` cho cú giật máy, `shake`, `cam:'board'` + `props:['slide']` khi cần thấy bảng. Mỗi tập có ít nhất một hình tếu riêng (đạo cụ mới) thấy được ngay giây đầu.
   - Nhân vật: A, B, C, X (giám đốc tóc bạc). Hai người đứng sát nhau phải xem ảnh tĩnh, đầu không được lún vào nhau.
3. `bash build.sh`; `bash tts.sh ep031`, rồi ảnh tĩnh chia 4 luồng: `for k in 0 1 2 3;do node shot.js sheet ep031 $k 4 & done;wait` → `build/ep031/s/`.
4. `bash render.sh ep031` → `out/ep031.mp4`.
   Gài âm: viết `episodes/ep031.am.json` (mẫu `ep038.am.json`), chạy `python3 ghep_am.py ep031` ngay sau render, trước `can_tieng.sh`. Âm lấy trong `sfx/` (nguồn: `sfx/NGUON.md`, kho do người dùng chọn, CC0). 50–70 âm một tập: mỗi cú giật máy, tin nhắn, câu lật đều có tiếng; nhạc tắt hẳn ngay trước câu gây cười. Âm mạnh đặt trước hoặc sau câu nói, không đè lên chữ đầu.
5. `bash can_tieng.sh out/ep031.mp4` (đưa về −14 LUFS), rồi `bash kenh/cong_cu/kiem_tra.sh out/ep031.mp4`: không khung đen, khoảng −15 đến −13 LUFS, đỉnh dưới 0 dB, nghe máy trung bình từ 0.85. Câu nào dưới 0.75 thì đổi cách nói hoặc `patch.py` + `redraw.sh`. Tập không đạt thì không cho vào lịch.
   Không dùng nhiễu trắng làm nền hay hiệu ứng dài: người dùng đã phàn nàn tiếng "ồn ào ào". Âm mới phải là tiếng có cao độ hoặc nhiễu đã lọc trầm (`soft()` trong `audio.py`).
6. Giao file theo mục "Giao video mới" trong `bot/README.md`.
7. Thêm vào cuối `lich_dang.json`, khung trống kế tiếp 11:00 / 15:00 / 19:00 giờ Hàn. Tiêu đề: `<tình huống> | 감자 대리 N화`. Mô tả: một câu mồi + dòng `#감자대리 #직장인공감 #<chủ đề>`. Đánh dấu `[x]`, commit, push.

Tập 1–24 (bản trước khi có hook) gắn thêm bằng `bash hook.sh 001 …` rồi `can_tieng.sh` → `out/h001.mp4`, bảng cảnh ở `hook.json`.

## 2b. Làm lại các tập kiểu cũ (người dùng yêu cầu 28/12/2026)
- Danh sách: `kenh/cho_lam_lai.json` (30 tập). Tập 5, 6, 7 đã được gỡ lịch trên YouTube, đang để riêng tư. **Làm lại hết danh sách này trước, rồi mới làm tập 39 trở đi.** 10 video đầu quyết định kênh có được đề xuất hay không, nên chọn chuyện mạnh nhất trước.
- Viết lại hoàn toàn theo chuẩn mới, chỉ giữ tình huống. File nguồn: `episodes/m001.js` (`id:'m001'`), âm: `episodes/m001.am.json`, video: `out/m001.mp4`.
- Trong `lich_dang.json` ghi `"ep":"1m"`, `"file":"out/m001.mp4"`: sổ của bot trên máy người dùng đã đánh dấu tập 6, 7 là đăng rồi và máy đã có file cũ, nên không được dùng lại số và tên file cũ. Tiêu đề vẫn ghi `감자 대리 1화`. Xong thì `python3 kenh/cong_cu/giao.py m001 1 "tiêu đề" "câu mô tả" thẻ`: tự lấy giờ trống tiếp theo, ghi lịch, xóa khỏi `cho_lam_lai.json`, chép video sang `camcha-video` (rồi commit và push cả hai kho). Đã xong 29/12: m001, m009, m010, m014, m016, m020, m024, m026, m028, m011, m013, m035.
- Độ dài 42–55 giây (28–36 cảnh). Câu thì thầm, `drag`, `panic+high` máy nghe hay sai: câu gây cười chính phải nói rõ, không dùng các kiểu đó; chỉ giao khi phần nghe đã chạy hết. Thêm cảnh vào tập đã có âm: `kenh/cong_cu/chen.py`. Thay file đã giao: đổi tên file mới (vd. `m010b.mp4`).
- Sau `render.sh m001`: `bash kenh/cong_cu/hoan_thien.sh m001` làm hết phần âm và kiểm tra, ảnh tổng quan ở `build/m001/tong_quan.jpg`. Chạy lại `ghep_am.py` thì phải cân tiếng lại.

## 3. Khi máy (container) mới
- `git fetch origin claude/brave-dijkstra-x91cac && git checkout claude/brave-dijkstra-x91cac && cd studio-3d && npm i`.
- `python3 -m venv <v>`; `pip install sherpa-onnx numpy faster-whisper`; đặt `TTS_PY=<v>/bin/python`.
- Giọng: tải và giải nén `npm pack @3sln/donki-lle-voice-multi@0.1.1` cùng `-2`, `-3` vào `dl/<tên gói>/package`, tạo `model/`, chạy `python3 kenh/cong_cu/ghep_giong.py` từ thư mục chứa `dl` → `TTS_MODEL=…/model`.
- Nghe máy: `npm pack @skillninja/shortmovie-telop-model-p0` … `-p3`, ghép `cat model.bin.part0 … part3 > model.bin` rồi gộp thành thư mục Whisper small CTranslate2 (`config.json, model.bin, tokenizer.json, vocabulary.json, preprocessor_config.json`) → `ASR_MODEL`.
- Video cũ không cần dựng lại: bản đã tải lên nằm trong vidIQ theo `uploadId`.

## 4. Không làm
Không chép nguyên văn bài của người khác, không dùng tên thật. Không đổi tập đã hẹn giờ trên YouTube. Không tạo pull request. Dừng và xóa lịch khi đủ 100 tập hoặc khi người dùng bảo dừng.
