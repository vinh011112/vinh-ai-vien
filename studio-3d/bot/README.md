# Bot đăng video 감자 대리 (chạy trên máy Windows)

## Dùng lần đầu
1. Giải nén vào một thư mục riêng, ví dụ `C:\CamchaBot`. Cần có Python (python.org) và Git (git-scm.com). Lần tải đầu, Git mở trình duyệt để đăng nhập GitHub một lần.
2. `0_cai_dat.bat`: cài một lần.
3. `1_dang_nhap.bat`: Edge mở ra, tự đăng nhập YouTube, chọn kênh Camcha Daily, rồi đóng cửa sổ. Bot không hỏi và không lưu mật khẩu; phiên đăng nhập nằm trong `ho_so_trinh_duyet` trên máy này. Không gửi thư mục đó cho ai.
4. `2_dang_thu_1_video.bat`: đăng thử một tập, mở YouTube Studio xem đúng ngày giờ chưa.
5. `3_chay_het.bat`: tải video về rồi hẹn lịch tối đa 10 tập (`moi_lan` trong `config.json`).
6. `4_tu_chay_moi_ngay.bat`: tự chạy lúc 20:00 giờ máy khi máy bật và đã đăng nhập Windows.
7. `6_cap_nhat_bot.bat`: lấy bản sửa mới nhất của bot, giữ nguyên đăng nhập và sổ đã đăng.

Bot dừng ở lỗi đầu tiên và lưu ảnh màn hình vào `anh_loi`. Tập bị dừng giữa chừng: xóa bản nháp trong YouTube Studio rồi chạy `5_lam_lai_tap_loi.bat`. Không xóa `da_dang.json`: đó là sổ ghi các tập đã đăng, mất nó thì bot có thể đăng trùng.

## Bot tải lấy video ở đâu (theo thứ tự)
1. Kho git riêng tư ghi ở `kho_git` trong `config.json` (`vinh011112/camcha-video`).
2. Thư mục Downloads, file đúng tên (`h006.mp4`, `ep032.mp4`…).
3. `links.json` nếu có: `{"h006.mp4": {"url": "…", "size": 123}}`.

Lịch, tiêu đề và mô tả lấy từ `kenh/lich_dang.json` trên GitHub mỗi lần chạy.

## Giao video mới (cho phiên làm video)
Đẩy file vào nhánh `main` của kho riêng tư `vinh011112/camcha-video` (gắn bằng `add_repo`, quyền push), mỗi lần đẩy tối đa 5 file, tên file như trong `lich_dang.json`. Không đẩy được thì gửi file trong chat để người dùng tải về Downloads. Không đưa video chưa đăng lên kho công khai này. Không tải qua vidIQ.
