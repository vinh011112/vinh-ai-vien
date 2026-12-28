# Vòng lặp hằng ngày (17:12 giờ Hàn)

Mỗi lần chạy: làm 3 tập mới → cho vào lịch → giao file → báo ngắn bằng tiếng Việt.

## 1. Đăng
**Từ 28/12/2026 không đăng qua vidIQ nữa (người dùng yêu cầu).** Bot trên máy người dùng tải video và hẹn lịch: xem `bot/README.md`. Phiên này chỉ làm tập mới, thêm vào `lich_dang.json` và giao file.

## 2. Làm tập mới
1. Lấy 3 tập chưa đánh dấu trong `KE_HOACH_100_TAP.md`, viết theo mục "Cách viết" của `KHO_CHUYEN_THAT.md`. Mẫu tốt nhất: `episodes/ep026.js`, `ep027.js`.
2. Bắt buộc: cảnh đầu 3 giây là khoảnh khắc sốc nhất, có dòng chữ lớn ở trên (`y:240,size:130`) và có tiếng động ngay từ giây 0; cảnh cuối `...CTA[n]` (xoay vòng 0–3); tổng 75–85 giây.
3. `bash build.sh`; xem ảnh tĩnh: `cd build && node st.js ep031:1:.5 …` (tập:cảnh:tỉ lệ; chép `kenh/cong_cu/st.js` vào `build/` trước).
4. `bash render.sh ep031` → `out/ep031.mp4`.
5. `bash can_tieng.sh out/ep031.mp4` (đưa về −14 LUFS), rồi `bash kenh/cong_cu/kiem_tra.sh out/ep031.mp4`: không khung đen, khoảng −15 đến −13 LUFS, đỉnh dưới 0 dB, nghe máy trung bình từ 0.85. Câu nào dưới 0.75 thì đổi cách nói hoặc `patch.py` + `redraw.sh`. Tập không đạt thì không cho vào lịch.
   Không dùng nhiễu trắng làm nền hay hiệu ứng dài: người dùng đã phàn nàn tiếng "ồn ào ào". Âm mới phải là tiếng có cao độ hoặc nhiễu đã lọc trầm (`soft()` trong `audio.py`).
6. Giao file theo mục "Giao video mới" trong `bot/README.md`.
7. Thêm vào cuối `lich_dang.json`, khung trống kế tiếp 11:00 / 15:00 / 19:00 giờ Hàn. Tiêu đề: `<tình huống> | 감자 대리 N화`. Mô tả: một câu mồi + dòng `#감자대리 #직장인공감 #<chủ đề>`. Đánh dấu `[x]`, commit, push.

Tập 1–24 (bản trước khi có hook) gắn thêm bằng `bash hook.sh 001 …` rồi `can_tieng.sh` → `out/h001.mp4`, bảng cảnh ở `hook.json`.

## 3. Khi máy (container) mới
- `git fetch origin claude/brave-dijkstra-x91cac && git checkout claude/brave-dijkstra-x91cac && cd studio-3d && npm i`.
- `python3 -m venv <v>`; `pip install sherpa-onnx numpy faster-whisper`; đặt `TTS_PY=<v>/bin/python`.
- Giọng: tải và giải nén `npm pack @3sln/donki-lle-voice-multi@0.1.1` cùng `-2`, `-3` vào `dl/<tên gói>/package`, tạo `model/`, chạy `python3 kenh/cong_cu/ghep_giong.py` từ thư mục chứa `dl` → `TTS_MODEL=…/model`.
- Nghe máy: `npm pack @skillninja/shortmovie-telop-model-p0` … `-p3`, ghép `cat model.bin.part0 … part3 > model.bin` rồi gộp thành thư mục Whisper small CTranslate2 (`config.json, model.bin, tokenizer.json, vocabulary.json, preprocessor_config.json`) → `ASR_MODEL`.
- Video cũ không cần dựng lại: bản đã tải lên nằm trong vidIQ theo `uploadId`.

## 4. Không làm
Không chép nguyên văn bài của người khác, không dùng tên thật. Không đổi tập đã hẹn giờ trên YouTube. Không tạo pull request. Dừng và xóa lịch khi đủ 100 tập hoặc khi người dùng bảo dừng.
