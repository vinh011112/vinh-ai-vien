# Bot đăng video 감자 대리 (chạy trên máy Windows)

## Dùng lần đầu
1. Giải nén vào một thư mục riêng, ví dụ `C:\CamchaBot`. Cần có Python (python.org) và Git (git-scm.com). Lần tải đầu, Git mở trình duyệt để đăng nhập GitHub một lần.
2. `0_cai_dat.bat`: cài một lần.
3. `1_dang_nhap.bat` (không bắt buộc: bot tự hỏi khi chưa đăng nhập): trình duyệt riêng của bot mở ra (Chrome nếu máy có, không thì Chromium bot tự tải), đăng nhập YouTube, chọn kênh Camcha Daily, đóng cửa sổ. Không dùng Edge vì Windows dồn cửa sổ bot vào Edge đang mở. Bot không lưu mật khẩu; phiên đăng nhập nằm trong `ho_so_bot`, không gửi thư mục đó cho ai.
4. `BAM_FILE_NAY.bat`: cập nhật bot, tải mọi video chưa đăng, hẹn thử một tập, chờ người dùng xem lại, rồi cài lịch tự chạy và hẹn hết phần còn lại.

Từ đó, 20:00 mỗi ngày (giờ máy; máy tắt thì chạy khi bật lại) `chay_ngam.bat` tự quét video mới, tải và hẹn lịch, ghi vào `nhat_ky.txt`. Hết lượt tải của YouTube thì lần sau làm tiếp. Tập lỡ giờ hoặc trùng giờ được dời sang khung trống kế tiếp.

Các file lẻ: `2` hẹn thử một tập, `3` hẹn hết, `4` cài lịch tự chạy.
`6_cap_nhat_bot.bat`: lấy bản sửa mới nhất của bot, giữ nguyên đăng nhập và sổ đã đăng.

Bot dừng ở lỗi đầu tiên và lưu ảnh màn hình vào `anh_loi`. Tập bị dừng giữa chừng: lần chạy sau bot tự mở trang của tập đó xem đã hẹn lịch chưa; không rõ thì hỏi. Không xóa `da_dang.json`: đó là sổ ghi các tập đã đăng, mất nó thì bot có thể đăng trùng.

## Bot tải lấy video ở đâu (theo thứ tự)
1. Kho git riêng tư ghi ở `kho_git` trong `config.json` (`vinh011112/camcha-video`).
2. Thư mục Downloads, file đúng tên (`h006.mp4`, `ep032.mp4`…).
3. `links.json` nếu có: `{"h006.mp4": {"url": "…", "size": 123}}`.

Lịch, tiêu đề và mô tả lấy từ `kenh/lich_dang.json` trên GitHub mỗi lần chạy.

## Giao video mới (cho phiên làm video)
Đẩy file vào nhánh `main` của kho riêng tư `vinh011112/camcha-video` (gắn bằng `add_repo`, quyền push), mỗi lần đẩy tối đa 5 file, tên file như trong `lich_dang.json`. Không đẩy được thì gửi file trong chat để người dùng tải về Downloads. Không đưa video chưa đăng lên kho công khai này. Không tải qua vidIQ.
