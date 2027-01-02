# CE224 – Đề ôn tập 3: Dự phòng (trọng điểm, dễ đánh đố)

Thời gian: 75 phút · Trắc nghiệm 30 câu × 0,25 điểm = 7,5 điểm · Tự luận 2,5 điểm
Không dùng tài liệu. Được dùng máy tính cầm tay.

Đề này tập trung các chỗ thường bị nhầm: đếm bit khung UART, số xung I2C, modulo khi đếm vòng, công thức AMAT, điều kiện MC/DC, phân xử CAN, giới hạn RM, watchdog.

---

## Phần I. Trắc nghiệm

**Câu 1.** Trong hệ thời gian thực mềm, khi trễ deadline thì:
A. Giảm chất lượng dịch vụ (QoS), hệ thống không thất bại
B. Hệ thống thất bại hoàn toàn
C. Hệ thống dừng vĩnh viễn
D. Không có ảnh hưởng

**Câu 2.** Ai là người đề xuất khái niệm Cyber-Physical Systems năm 2006?
A. Helen Gill
B. Dennis Ritchie
C. John von Neumann
D. Ada Lovelace

**Câu 3.** Cache ánh xạ trực tiếp 64 dòng, mỗi khối 16 byte, địa chỉ 16 bit. Số bit Tag là bao nhiêu?
A. 4
B. 6
C. 10
D. 16

**Câu 4.** ADC 10 bit, Vref = 5 V, Vin = 2,5 V. Mã ADC là bao nhiêu?
A. 511
B. 512
C. 1024
D. 256

**Câu 5.** UART 8E1 (có bit parity chẵn), truyền 3 byte ở 9600 bit/s. Bỏ qua phụ phí, thời gian là bao nhiêu?
A. 3,44 ms
B. 3,13 ms
C. 2,50 ms
D. 4,00 ms

**Câu 6.** I2C ở 400 kHz, truyền 3 byte (địa chỉ, thanh ghi, dữ liệu), mỗi byte có ACK. Bỏ qua START/STOP, thời gian các xung SCL là bao nhiêu?
A. 67,5 µs
B. 60 µs
C. 24 µs
D. 75 µs

**Câu 7.** SPI song công, gửi và nhận đồng thời 2 byte mỗi chiều. Số xung clock tối thiểu là bao nhiêu?
A. 8
B. 16
C. 32
D. 24

**Câu 8.** So với Mealy, máy Moore có đặc điểm gì khi cùng một chuỗi đầu vào?
A. Đầu ra xuất hiện ngay trên cạnh chuyển
B. Đầu ra theo trạng thái, nên thường trễ một bước phản ứng
C. Hai loại hoàn toàn giống nhau
D. Không xác định được đầu ra

**Câu 9.** Ghép song song đồng bộ ba máy, mỗi máy có 3 trạng thái. Số trạng thái tối đa là bao nhiêu?
A. 9
B. 27
C. 6
D. 18

**Câu 10.** Điều kiện `if (a || b || c)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu?
A. 3
B. 4
C. 6
D. 8

**Câu 11.** Cache rỗng, khối 16 byte, đọc tuần tự các địa chỉ 0 đến 31. Có bao nhiêu lần trượt?
A. 1
B. 2
C. 16
D. 32

**Câu 12.** Tăng dung lượng cache có luôn làm hệ thống nhanh hơn không?
A. Luôn nhanh hơn
B. Không nhất thiết, vì hit cost tăng có thể làm AMAT tăng
C. Luôn chậm hơn
D. Luôn bằng nhau

**Câu 13.** Trong cơ chế write-through, bit Dirty có cần thiết không?
A. Có, luôn cần
B. Không cần thiết
C. Luôn bằng 1
D. Bằng miss rate

**Câu 14.** Hai nút CAN gửi ID 0x0FF và 0x100 cùng lúc. Khung nào thắng?
A. 0x100
B. 0x0FF
C. Cả hai thành công
D. Cả hai hỏng

**Câu 15.** Khung CAN 8 byte trường hợp xấu nhất có 135 bit, tốc độ 500 kbit/s. Thời gian truyền là bao nhiêu?
A. 270 µs
B. 135 µs
C. 240 µs
D. 16 µs

<!-- NOTE - 135-bits nghĩa là tổng số lượng bit trên khung CAN, 8-bytes chỉ là nội dung payload -->

**Câu 16.** Định luật Amdahl với p = 0,5 và số lõi tiến tới vô hạn. Tốc độ tăng tối đa là bao nhiêu?
A. 2
B. 0,5
C. 500
D. 1000

**Câu 17.** Gustafson với p = 0,9 và 10 lõi. Tốc độ tăng là bao nhiêu?
A. 9,1
B. 1,0
C. 0,9
D. 10

**Câu 18.** Pipeline ba tầng mất 2, 6 và 4 ms. Thời gian để kết quả đầu tiên ra khỏi pipeline (latency) là bao nhiêu?
A. 6 ms
B. 12 ms
C. 4 ms
D. 24 ms

**Câu 19.** Tác vụ phát hành lúc 0, hoàn tất lúc 9 ms, deadline tương đối 8 ms. Kết luận nào đúng?
A. Đạt hạn
B. Trễ 1 ms
C. Dư 1 ms
D. Không tính được thời gian đáp ứng

**Câu 20.** Hai tác vụ theo Rate Monotonic, U = 0,85. Kết luận nào đúng?
A. Đảm bảo vì U < 1
B. Không chứng minh được đảm bảo bằng ngưỡng RM cho 2 tác vụ (≈ 0,828)
C. Đảm bảo vì có hai tác vụ
D. RM luôn tốt hơn EDF trong mọi trường hợp

**Câu 21.** Trong MESI, một CPU đọc địa chỉ X mà không có cache khác giữ bản sao. Trạng thái dòng cache là gì?
A. M
B. S
C. E
D. I

**Câu 22.** Cách nào ngăn bế tắc hiệu quả nhất khi nhiều tác vụ dùng nhiều khóa?
A. Thứ tự lấy khóa toàn cục thống nhất
B. Tăng số lượng khóa
C. Tăng độ ưu tiên của một tác vụ
D. Giảm thời gian giữ khóa xuống 0

**Câu 23.** Watchdog được làm mới trong ngắt định kỳ, trong khi luồng chính bị treo. Hệ quả nguy hiểm nhất là gì?
A. Hệ thống luôn khởi động lại ngay
B. Watchdog không phát hiện được lỗi treo luồng chính
C. Ngắt tự động dừng luồng chính
D. Flash bị giảm dung lượng

**Câu 24.** Trung bình thời gian đáp ứng 10 ms, nhưng một lần đạt 60 ms với deadline cứng 50 ms. Kết luận nào đúng?
A. Đạt, vì trung bình dưới deadline
B. Đạt nếu đa số lần đúng hạn
C. Chưa đạt yêu cầu thời gian thực cứng
D. Chỉ cần kiểm tra RAM

**Câu 25.** Pin 290 mAh. Chu kỳ 10 s: 2 mA trong 1 s, 0,1 mA trong 9 s. Thời gian hoạt động lý tưởng là bao nhiêu?
A. 1000 h
B. 290 h
C. 2,9 h
D. 100 h

**Câu 26.** Backlog 240 gói, nút tiếp tục sinh 3 gói/s. Muốn dọn hết trong 30 s, tốc độ gửi tối thiểu là bao nhiêu?
A. 8 gói/s
B. 11 gói/s
C. 3 gói/s
D. 240 gói/s

**Câu 27.** Để cô lập ảnh hưởng của một thay đổi phần mềm khi so sánh hai phiên bản, cần giữ cố định yếu tố nào?
A. Chỉ đổi phần cứng
B. Phần cứng, đầu vào và tải như nhau, phát lại cùng chuỗi đầu vào
C. Đổi đồng thời mọi thứ
D. Không đo đạc gì

**Câu 28.** Trong các yêu cầu sau, yêu cầu nào có thể kiểm thử được?
A. Hệ thống phải ổn định
B. Giao diện phải đẹp
C. Phản hồi ≤ 20 ms trong 95% trường hợp với tải 50 gói/s
D. Hệ thống phải thông minh

**Câu 29.** Rủi ro có mức nghiêm trọng S = 8, khả năng xảy ra O = 3, khó phát hiện D = 5. Chỉ số RPN là bao nhiêu?
A. 16
B. 80
C. 120
D. 150

**Câu 30.** Cửa thoát hiểm cần mở khi mất nguồn để đảm bảo an toàn người. Loại thiết kế nào phù hợp?
A. Fail-secure
B. Fail-safe
C. Fail-random
D. Fail-silent

---

## Phần II. Tự luận (2,5 điểm)

Một cache ánh xạ trực tiếp có 64 dòng, mỗi khối 16 byte, địa chỉ 16 bit. Cache ban đầu rỗng.

a) Phân rã địa chỉ 0x1234 thành Tag, Set/Index và Block Offset; vẽ sơ đồ bit. (1,0 điểm)

b) Hit cost = 3 chu kỳ, miss rate = 6%, miss cost = 40 chu kỳ. Tính AMAT theo công thức có trọng số (1 − m) và theo công thức hit + m × miss. Nêu rõ công thức nào được dùng khi làm bài. (0,75 điểm)

c) Hai tác vụ cập nhật cặp toạ độ (x, y). Một tác vụ đọc đôi khi thấy x mới nhưng y cũ. Nêu nguyên nhân, đề xuất cách sửa và một ca kiểm thử phát hiện lỗi. (0,75 điểm)

---

## Phần III. Đáp án và cách chấm

### A. Đáp án trắc nghiệm

| Câu | Đáp án | Nguồn đối chiếu | Bẫy cần tránh |
| --- | --- | --- | --- |
| 1 | A | Chương 1, mục 3 | Soft real-time không "thất bại" |
| 2 | A | Chương 1, mục 2 | Helen Gill (NSF) |
| 3 | B | Chương 3, mục 5 | Tag = 16 − (6 + 4) = 6 |
| 4 | B | Revision tr.4 | 2,5/(5/1024) = 512; không phải 511 |
| 5 | A | Chương 8; Revision tr.10 | 8E1 có 11 bit/byte: 33/9600 ≈ 3,44 ms |
| 6 | A | Chương 8, mục 4; Revision tr.10 | 3 × 9 = 27 xung; 27/400 kHz = 67,5 µs |
| 7 | B | Chương 8, mục 4; Revision tr.10 | Song công không nhân đôi số xung |
| 8 | B | Chương 9, mục 2 | Moore trễ một phản ứng so với Mealy |
| 9 | B | Chương 9, mục 4 | 3³ = 27 |
| 10 | B | Chương 9, mục 6 | n + 1 = 4 |
| 11 | B | Chương 3, mục 4; Đề A câu 8 | Chỉ 2 miss (khối 0 và 1) |
| 12 | B | Chương 3, mục 7 | Không nhất thiết |
| 13 | B | Chương 3, mục 6 | Dirty chỉ cần cho write-back |
| 14 | B | Chương 8, mục 5 | 0x0FF < 0x100 |
| 15 | A | Chương 8, mục 5 | 135 / 500 kbit/s = 270 µs |
| 16 | A | Chương 7, mục 1 | 1/(1 − 0,5) = 2 |
| 17 | A | Chương 7, mục 1 | 0,1 + 0,9 × 10 = 9,1 |
| 18 | B | Revision tr.18–19 | Latency = tổng 2 + 6 + 4 = 12 (không phải nhịp 6) |
| 19 | B | Revision tr.14 | R = 9 > 8 → trễ 1 ms |
| 20 | B | Chương 7, mục 8 | 2(2^(1/2) − 1) ≈ 0,828 < 0,85 |
| 21 | C | Chương 7, mục 5 | Không có bản sao khác → E |
| 22 | A | Chương 2, mục 5; Chương 7 | Thứ tự khóa toàn cục |
| 23 | B | Đề A câu 27; Chương 2, mục 6 | Watchdog không thấy luồng chính treo |
| 24 | C | Revision tr.14; Đề A câu 30 | Một lần vượt hạn cứng là chưa đạt |
| 25 | A | Revision tr.22 (mở rộng) | I_TB = (2 + 0,9)/10 = 0,29 mA; 290/0,29 = 1000 h |
| 26 | B | Revision tr.20 (mở rộng) | 240/30 + 3 = 11 gói/s |
| 27 | B | Revision tr.24; Đề B câu 30 | Kiểm soát biến để cô lập ảnh hưởng |
| 28 | C | Chương 9, mục 1 | Yêu cầu kiểm được có số đo |
| 29 | C | Chương 9, mục 6 | 8 × 3 × 5 = 120 |
| 30 | B | Chương 9, mục 7 | Cửa thoát hiểm = fail-safe |

### B. Đáp án tự luận

a) Địa chỉ 0x1234 = 4660.
Offset = 4660 mod 16 = 4 (4 bit).
Block = ⌊4660/16⌋ = 291.
Index = 291 mod 64 = **35** (6 bit).
Tag = ⌊291/64⌋ = **4** (6 bit).
Sơ đồ bit: [Tag 6 bit | Index 6 bit | Offset 4 bit].

b) Theo công thức có trọng số (dùng trong ghi chú Chương 3, mục 7):
AMAT = (1 − 0,06) × 3 + 0,06 × 40 = 2,82 + 2,40 = **5,22 chu kỳ**.
Theo công thức hit + m × miss (dùng trong Revision và giáo trình phổ biến):
AMAT = 3 + 0,06 × 40 = **5,40 chu kỳ**.
Lưu ý: tài liệu ôn tập và ghi chú bài giảng dùng hai cách khác nhau. Khi thi, phải theo công thức đề cho; nếu đề không nói, ghi rõ công thức đang dùng.

c) Nguyên nhân: cập nhật x và y không nằm trong cùng vùng găng, nên tác vụ đọc có thể xen vào giữa hai lần ghi. Cách sửa: bảo vệ cả cặp bằng một mutex, hoặc sao chép (snapshot) cả cặp dưới cùng khóa. Ca kiểm thử: cho một tác vụ ghi lặp (x, y) = (k, k) hàng triệu lần, tác vụ kia đọc liên tục; nếu thấy x ≠ y thì lỗi vẫn còn.

Cách chấm: đúng công thức và đơn vị được điểm tối đa; ý c) phải nêu được nguyên nhân và cách kiểm thử phát hiện lỗi.
