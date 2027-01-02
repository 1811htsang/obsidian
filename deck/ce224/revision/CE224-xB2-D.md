#flashcards/ce224/xB2

Câu 1: Thiết bị có chu kỳ 60 s: ngủ 57 s với dòng 0,1 mA, đo 1 s với dòng 8 mA, gửi 2 s với dòng 40 mA. Dòng trung bình là bao nhiêu? A. 0,16 mA · B. 1,00 mA · C. 3,2 mA · D. 1,56 mA::D. 1,56 mA, vì (0,1 × 57 + 8 × 1 + 40 × 2) / 60 = 93,7 / 60 ≈ 1,56

Câu 2: Pin lý tưởng 2000 mAh, dùng dòng trung bình 1,5617 mA (câu 1). Thời gian hoạt động lý tưởng là bao nhiêu (làm tròn số nguyên giờ)? A. 128 h · B. 1281 h · C. 3120 h · D. 12,8 h::B. 1281 h, vì 2000 / 1,5617 ≈ 1280,6 → 1281

Câu 3: ADC 10 bit, Vref = 3,0 V, Vin = 1,2 V. Mã ADC (lấy phần nguyên) là bao nhiêu? A. 409 · B. 410 · C. 819 · D. 307::A. 409, vì q = 3,0 / 1024 ≈ 2,93 mV; 1,2 / 0,00293 ≈ 409,6 → 409

Câu 4: Thiết bị có 4 kênh ADC, mỗi kênh lấy 1000 mẫu/s trong 10 s, mỗi mẫu 2 byte. Tổng dung lượng là bao nhiêu? A. 40000 byte · B. 20000 byte · C. 80000 byte · D. 8000 byte::C. 80000 byte, vì 4 × 1000 × 10 × 2

Câu 5: Timer có tần số 4 MHz, chu kỳ PWM gồm 2000 nhịp. Tần số PWM là bao nhiêu? A. 4 kHz · B. 2 kHz · C. 500 Hz · D. 1 kHz::B. 2 kHz, vì tick = 0,25 µs; T = 2000 × 0,25 µs = 500 µs; f = 2 kHz

Câu 6: Timer 8 bit (M = 256). Lần chụp đầu là 180, lần chụp sau là 20 (có tràn). Số nhịp giữa hai lần chụp là bao nhiêu? A. 160 · B. 76 · C. 180 · D. 96::D. 96, vì (20 − 180) mod 256 = 96

Câu 7: Cache ánh xạ trực tiếp 32 dòng, mỗi khối 64 byte. Địa chỉ 5000 thuộc dòng nào? A. 14 · B. 46 · C. 22 · D. 6::A. 14, vì ⌊5000 / 64⌋ = 78; 78 mod 32 = 14

Câu 8: Cache ban đầu rỗng, ánh xạ trực tiếp 4 dòng, mỗi khối 8 byte. Đọc lần lượt các địa chỉ 0, 8, 16, 24, 0, 8, 16, 24. Tỷ lệ trúng là bao nhiêu? A. 25% · B. 75% · C. 50% · D. 12,5%::C. 50%, vì 4 lần đầu đều trượt (mỗi địa chỉ một khối và một dòng riêng), 4 lần sau đều trúng; 4 trên 8 lần đọc

Câu 9: UART 8E1 (11 bit mỗi byte) truyền 10 byte ở 19200 bit/s. Bỏ qua phụ phí, thời gian là bao nhiêu? A. 5,21 ms · B. 5,73 ms · C. 4,17 ms · D. 10,4 ms::B. 5,73 ms, vì 10 × 11 = 110 bit; 110 / 19200 ≈ 5,73 ms

Câu 10: I2C 100 kHz, đọc 2 byte dữ liệu theo trình tự: 1-byte địa chỉ ghi, 1-byte thanh ghi, 1-byte địa chỉ đọc, 2-bytes dữ liệu (mỗi byte có ACK). Bỏ qua START/STOP, thời gian các xung SCL là bao nhiêu? A. 180 µs · B. 90 µs · C. 360 µs · D. 450 µs::D. 450 µs, vì 5 byte × 9 xung = 45 xung; 45 / 100 kHz = 450 µs

Câu 11: SPI song công, truyền 3 byte mỗi chiều ở xung clock 2 MHz. Thời gian là bao nhiêu? A. 6 µs · B. 24 µs · C. 12 µs · D. 1,5 µs::C. 12 µs, vì 3 byte × 8 xung = 24 xung; 24 / 2 MHz = 12 µs

Câu 12: Bản tin 25 byte UART 8N1 ở 9600 bit/s được gửi mỗi 2 s. Tỷ lệ đường truyền bận là bao nhiêu (làm tròn 2 chữ số)? A. 1,30% · B. 2,6% · C. 13% · D. 0,65%::A. 1,30%, vì 25 × 10 = 250 bit; 250 / 9600 ≈ 26,04 ms; 26,04 / 2000 ms ≈ 1,30%

Câu 13: FIFO 512 byte ban đầu rỗng. Dữ liệu vào với tốc độ 600 byte/s, thẻ nhớ ngừng nhận. Sau bao lâu FIFO đầy? A. 1,7 s · B. 0,5 s · C. 1 s · D. 0,85 s::D. 0,85 s, vì 512 / 600 ≈ 0,85 s

Câu 14: Có 200 gói trong hàng đợi. Nút sinh 5 gói/s, mạng gửi được 13 gói/s. Cần bao lâu để dọn hết hàng đợi? A. 40 s · B. 25 s · C. 20 s · D. 16 s::B. 25 s, vì 200 / (13 − 5) = 25

Câu 15: Pipeline 3 tầng mất 4, 2 và 6 ms. Kết quả thứ 4 hoàn tất lúc nào (tính từ lúc mẫu 1 vào, pipeline không bị nghẽn)? A. 24 ms · B. 36 ms · C. 30 ms · D. 18 ms::C. 30 ms, vì latency = 4 + 2 + 6 = 12 ms; khoảng ra = 6 ms; kết quả thứ 4 ra lúc 12 + 3 × 6 = 30 ms

Câu 16: Một tác vụ phát hành lúc 0, deadline tương đối 6 ms, hoàn tất lúc 9 ms. Kết luận nào đúng? A. Trễ 3 ms · B. Dư 3 ms · C. Trễ 9 ms · D. Đạt hạn::A. Trễ 3 ms, vì thời gian đáp ứng R = 9 ms, vượt deadline 6 ms một khoảng 3 ms

Câu 17: Hệ có 3 tác vụ theo Rate Monotonic, U = 0,75. Kết luận nào đúng? A. Không đảm bảo bằng điều kiện đủ · B. Đảm bảo, vì U nhỏ hơn ngưỡng RM 3 tác vụ (≈ 0,78) · C. Đảm bảo vì U nhỏ hơn 1, không cần kiểm tra · D. RM không liên quan đến U::B. Đảm bảo, vì ngưỡng RM cho n = 3 là 3(2^(1/3) − 1) ≈ 0,78 > 0,75 (Chương 7, mục 8)

Câu 18: Nhiều tác vụ dùng nhiều khóa có thể gây deadlock. Cách hiệu quả nhất để ngăn deadlock là gì? A. Tăng độ ưu tiên của tác vụ · B. Tăng kích thước ngăn xếp · C. Cho mọi tác vụ chạy trên cùng một lõi · D. Lấy khóa theo một thứ tự toàn cục thống nhất::D. Lấy khóa theo một thứ tự toàn cục thống nhất, vì phá vỡ điều kiện chờ vòng (Chương 2, mục 5)

Câu 19: Watchdog có timeout 1 s. Luồng chính treo 1,5 s kể từ lần làm mới cuối. Kết quả nào đúng? A. Có reset, vì treo vượt 1 s · B. Không reset · C. Reset sau 1,5 s nhưng chỉ khi có ngắt · D. Không xác định được::A. Có reset, vì thời gian treo 1,5 s vượt timeout 1 s (Đề A câu 27)

Câu 20: Đèn LED nhấp nháy có đầu ra chỉ phụ thuộc vào trạng thái hiện tại của máy. Đây là loại máy nào? A. Mealy · B. Harvard · C. Moore · D. Von Neumann::C. Moore, vì đầu ra chỉ phụ thuộc trạng thái (Chương 9, mục 2)

Câu 21: Điều kiện `if ((a || b) && c)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu? A. 3 · B. 4 · C. 6 · D. 8::B. 4, vì n + 1 với n = 3 (Chương 9, mục 6)

Câu 22: Amdahl với p = 0,7 và 4 lõi. Tốc độ tăng là bao nhiêu (làm tròn 2 chữ số)? A. 1,75 · B. 2,8 · C. 3,5 · D. 2,11::D. 2,11, vì 1 / (0,3 + 0,7 / 4) ≈ 2,11 (Chương 7, mục 1)

Câu 23: Gustafson với p = 0,7 và 4 lõi. Tốc độ tăng là bao nhiêu? A. 2,8 · B. 2,1 · C. 3,1 · D. 4::C. 3,1, vì 0,3 + 0,7 × 4 = 3,1 (Chương 7, mục 1)

Câu 24: Trên CAN, hai nút cùng gửi một ID giống nhau. Kết quả là gì? A. Xung đột, không có cơ chế phân xử để chọn một nút thắng · B. Nút có ID nhỏ thắng · C. Nút có dữ liệu lớn hơn thắng · D. Không ảnh hưởng gì::A. Xung đột, vì ID trùng nhau khiến phân xử không chọn được nút thắng (Chương 8, mục 5)

Câu 25: Theo MESI, P0 và P1 cùng giữ dòng cache ở trạng thái S. P1 ghi vào địa chỉ đó. Trạng thái của P0 sau đó là gì? A. S · B. M · C. E · D. I::D. I, vì khi P1 ghi, các bản sao khác bị vô hiệu hóa (Chương 7, mục 5)

Câu 26: Sau khi DMA ghi dữ liệu mới vào RAM, CPU đọc vùng đó qua cache có nguy cơ đọc dữ liệu cũ. Cần làm gì trước khi đọc? A. Ghi lại dòng cache · B. Vô hiệu hóa (invalidate) dòng cache liên quan · C. Clean dòng cache · D. Tắt toàn bộ cache::B. Vô hiệu hóa (invalidate) dòng cache liên quan, để CPU nạp lại dữ liệu mới từ RAM (Chương 7, mục 5)

Câu 27: Ba nút cùng gửi 40 byte mỗi 100 ms. Bên nhận phải xử lý tổng cộng bao nhiêu byte mỗi giây? A. 400 byte/s · B. 4000 byte/s · C. 1200 byte/s · D. 120 byte/s::C. 1200 byte/s, vì 3 × 40 byte × 10 lần mỗi giây

Câu 28: Yêu cầu nào có thể kiểm thử trực tiếp bằng phép đo? A. Với 1000 lần thử, ít nhất 99% lần đèn sáng trong 2 s sau khi nhấn nút · B. Thiết bị phải đẹp · C. Giao diện phải dễ dùng · D. Thiết bị phải thông minh::A. Với 1000 lần thử, ít nhất 99% lần đèn sáng trong 2 s, vì có số lần thử và ngưỡng đo rõ ràng (Revision tr.24)

Câu 29: Hai tác vụ cùng cập nhật một biến 32 bit, MCU 16 bit. Cách làm đúng để bảo vệ việc đọc là gì? A. Không cần làm gì · B. Dùng volatile là đủ · C. Tăng kích thước biến lên 64 bit · D. Bảo vệ khi đọc bằng khóa hoặc tắt ngắt trong thời gian ngắn::D. Bảo vệ khi đọc bằng khóa hoặc tắt ngắt trong thời gian ngắn, vì đọc 32 bit trên MCU 16 bit cần nhiều lệnh và có thể bị chen ngang (Chương 2, mục 5)

Câu 30: Hai sự kiện có thể đến sát nhau trước khi tác vụ chạy, và cần ghi nhận cả hai. Cấu trúc phù hợp nhất là gì? A. Cờ đơn · B. Hàng đợi · C. Biến int dùng chung · D. Đèn báo::B. Hàng đợi, vì giữ được từng sự kiện theo thứ tự (Revision tr.16–17)
