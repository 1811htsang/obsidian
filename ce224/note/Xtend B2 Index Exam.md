# CE224 – Đề ôn tập vận dụng 2

Thời gian: 75 phút · Trắc nghiệm 30 câu × 0,25 điểm = 7,5 điểm · Tự luận 2,5 điểm
Không dùng tài liệu. Được dùng máy tính cầm tay.

---

## Phần I. Trắc nghiệm

**Câu 1.** Thiết bị có chu kỳ 60 s: ngủ 57 s với dòng 0,1 mA, đo 1 s với dòng 8 mA, gửi 2 s với dòng 40 mA. Dòng trung bình là bao nhiêu?
A. 0,16 mA
B. 1,00 mA
C. 3,2 mA
D. 1,56 mA

**Câu 2.** Pin lý tưởng 2000 mAh, dùng dòng trung bình chính xác 1,5617 mA ở câu 1. Thời gian hoạt động lý tưởng là bao nhiêu (làm tròn số nguyên giờ)?
A. 128 h
B. 1281 h
C. 3120 h
D. 12,8 h

**Câu 3.** ADC 10 bit, Vref = 3,0 V, Vin = 1,2 V. Mã ADC (lấy phần nguyên) là bao nhiêu?
A. 409
B. 410
C. 819
D. 307

**Câu 4.** Thiết bị có 4 kênh ADC, mỗi kênh lấy 1000 mẫu/s trong 10 s, mỗi mẫu 2 byte. Tổng dung lượng là bao nhiêu?
A. 40000 byte
B. 20000 byte
C. 80000 byte
D. 8000 byte

**Câu 5.** Timer có tần số 4 MHz, chu kỳ PWM gồm 2000 nhịp. Tần số PWM là bao nhiêu?
A. 4 kHz
B. 2 kHz
C. 500 Hz
D. 1 kHz

**Câu 6.** Timer 8 bit (M = 256). Lần chụp đầu là 180, lần chụp sau là 20 (có tràn). Số nhịp giữa hai lần chụp là bao nhiêu?
A. 160
B. 76
C. 180
D. 96

**Câu 7.** Cache ánh xạ trực tiếp 32 dòng, mỗi khối 64 byte. Địa chỉ 5000 thuộc dòng nào?
A. 14
B. 46
C. 22
D. 6

**Câu 8.** Cache ban đầu rỗng, ánh xạ trực tiếp 4 dòng, mỗi khối 8 byte. Đọc lần lượt các địa chỉ 0, 8, 16, 24, 0, 8, 16, 24. Tỷ lệ trúng là bao nhiêu?
A. 25%
B. 75%
C. 50%
D. 12,5%

**Câu 9.** UART 8E1 (11 bit mỗi byte) truyền 10 byte ở 19200 bit/s. Bỏ qua phụ phí, thời gian là bao nhiêu?
A. 5,21 ms
B. 5,73 ms
C. 4,17 ms
D. 10,4 ms

**Câu 10.** I2C 100 kHz, đọc 2 byte dữ liệu theo trình tự: địa chỉ ghi, byte thanh ghi, địa chỉ đọc, 2 byte dữ liệu (mỗi byte có ACK). Bỏ qua START/STOP, thời gian các xung SCL là bao nhiêu?
A. 180 µs
B. 90 µs
C. 360 µs
D. 450 µs

**Câu 11.** SPI song công, truyền 3 byte mỗi chiều ở xung clock 2 MHz. Thời gian là bao nhiêu?
A. 6 µs
B. 24 µs
C. 12 µs
D. 1,5 µs

**Câu 12.** Bản tin 25 byte UART 8N1 ở 9600 bit/s được gửi mỗi 2 s. Tỷ lệ đường truyền bận là bao nhiêu (làm tròn 2 chữ số)?
A. 1,30%
B. 2,6%
C. 13%
D. 0,65%

**Câu 13.** FIFO 512 byte ban đầu rỗng. Dữ liệu vào với tốc độ 600 byte/s, thẻ nhớ ngừng nhận. Sau bao lâu FIFO đầy?
A. 1,7 s
B. 0,5 s
C. 1 s
D. 0,85 s

**Câu 14.** Có 200 gói trong hàng đợi. Nút sinh 5 gói/s, mạng gửi được 13 gói/s. Cần bao lâu để dọn hết hàng đợi?
A. 40 s
B. 25 s
C. 20 s
D. 16 s

**Câu 15.** Pipeline 3 tầng mất 4, 2 và 6 ms. Kết quả thứ 4 hoàn tất lúc nào (tính từ lúc mẫu 1 vào, pipeline không bị nghẽn)?
A. 24 ms
B. 36 ms
C. 30 ms
D. 18 ms

**Câu 16.** Một tác vụ phát hành lúc 0, deadline tương đối 6 ms, hoàn tất lúc 9 ms. Kết luận nào đúng?
A. Trễ 3 ms
B. Dư 3 ms
C. Trễ 9 ms
D. Đạt hạn

**Câu 17.** Hệ có 3 tác vụ theo Rate Monotonic, U = 0,75. Kết luận nào đúng?
A. Không đảm bảo bằng điều kiện đủ
B. Đảm bảo, vì U nhỏ hơn ngưỡng RM 3 tác vụ (≈ 0,78)
C. Đảm bảo vì U nhỏ hơn 1, không cần kiểm tra
D. RM không liên quan đến U

**Câu 18.** Nhiều tác vụ dùng nhiều khóa có thể gây deadlock. Cách hiệu quả nhất để ngăn deadlock là:
A. Tăng độ ưu tiên của tác vụ
B. Tăng kích thước ngăn xếp
C. Cho mọi tác vụ chạy trên cùng một lõi
D. Lấy khóa theo một thứ tự toàn cục thống nhất

**Câu 19.** Watchdog có timeout 1 s. Luồng chính treo 1,5 s kể từ lần làm mới cuối. Kết quả nào đúng?
A. Có reset, vì treo vượt 1 s
B. Không reset
C. Reset sau 1,5 s nhưng chỉ khi có ngắt
D. Không xác định được

**Câu 20.** Đèn LED nhấp nháy có đầu ra chỉ phụ thuộc vào trạng thái hiện tại của máy. Đây là loại máy nào?
A. Mealy
B. Harvard
C. Moore
D. Von Neumann

**Câu 21.** Điều kiện `if ((a || b) && c)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu?
A. 3
B. 4
C. 6
D. 8

**Câu 22.** Amdahl với p = 0,7 và 4 lõi. Tốc độ tăng là bao nhiêu (làm tròn 2 chữ số)?
A. 1,75
B. 2,8
C. 3,5
D. 2,11

**Câu 23.** Gustafson với p = 0,7 và 4 lõi. Tốc độ tăng là bao nhiêu?
A. 2,8
B. 2,1
C. 3,1
D. 4

**Câu 24.** Trên CAN, hai nút cùng gửi một ID giống nhau. Kết quả là gì?
A. Xung đột, không có cơ chế phân xử để chọn một nút thắng
B. Nút có ID nhỏ thắng
C. Nút có dữ liệu lớn hơn thắng
D. Không ảnh hưởng gì

**Câu 25.** Theo MESI, P0 và P1 cùng giữ dòng cache ở trạng thái S. P1 ghi vào địa chỉ đó. Trạng thái của P0 sau đó là gì?
A. S
B. M
C. E
D. I

**Câu 26.** Sau khi DMA ghi dữ liệu mới vào RAM, CPU đọc vùng đó qua cache có nguy cơ đọc dữ liệu cũ. Cần làm gì trước khi đọc?
A. Ghi lại dòng cache
B. Vô hiệu hóa (invalidate) dòng cache liên quan
C. Clean dòng cache
D. Tắt toàn bộ cache

**Câu 27.** Ba nút cùng gửi 40 byte mỗi 100 ms. Bên nhận phải xử lý tổng cộng bao nhiêu byte mỗi giây?
A. 400 byte/s
B. 4000 byte/s
C. 1200 byte/s
D. 120 byte/s

**Câu 28.** Yêu cầu nào có thể kiểm thử trực tiếp bằng phép đo?
A. Với 1000 lần thử, ít nhất 99% lần đèn sáng trong 2 s sau khi nhấn nút
B. Thiết bị phải đẹp
C. Giao diện phải dễ dùng
D. Thiết bị phải thông minh

**Câu 29.** Hai tác vụ cùng cập nhật một biến 32 bit, MCU 16 bit. Cách làm đúng để bảo vệ việc đọc là gì?
A. Không cần làm gì
B. Dùng volatile là đủ
C. Tăng kích thước biến lên 64 bit
D. Bảo vệ khi đọc bằng khóa hoặc tắt ngắt trong thời gian ngắn

**Câu 30.** Hai sự kiện có thể đến sát nhau trước khi tác vụ chạy, và cần ghi nhận cả hai. Cấu trúc phù hợp nhất là:
A. Cờ đơn
B. Hàng đợi
C. Biến int dùng chung
D. Đèn báo

---

## Phần II. Tự luận (2,5 điểm)

Một thiết bị đo chu kỳ tín hiệu PWM bằng timer 8 bit (M = 256), tick 0,5 µs. Chụp timer khi cạnh lên xuất hiện tại giá trị 200, chụp khi cạnh xuống xuất hiện tại giá trị 230, và chụp khi cạnh lên tiếp theo xuất hiện tại giá trị 60. Có một lần tràn giữa các lần chụp.

a) Vẽ sơ đồ khối đo PWM từ đầu vào đến phần mềm, ghi các lần chụp và cách tính. (1,0 điểm)

b) Tính thời gian mức cao, chu kỳ, tần số và duty cycle. (1,0 điểm)

c) Đề xuất một ca kiểm thử để xác nhận hệ đo đúng và nêu kết quả kỳ vọng. (0,5 điểm)

---

## Phần III. Đáp án và cách chấm

### A. Đáp án trắc nghiệm

| Câu | Đáp án | Cách tính / lý do | Nguồn |
| --- | --- | --- | --- |
| 1 | D | (0,1×57 + 8×1 + 40×2)/60 = 93,7/60 ≈ 1,56 mA | Revision tr.22 |
| 2 | B | 2000 / 1,5617 ≈ 1280,6 → 1281 h | Revision tr.22 |
| 3 | A | q = 3,0/1024 ≈ 2,93 mV; 1,2/0,00293 ≈ 409,6 → 409 | Revision tr.4–5 |
| 4 | C | 4 × 1000 × 10 × 2 = 80000 byte | Revision tr.5 |
| 5 | B | T = 2000 × 0,25 µs = 500 µs; f = 2 kHz | Revision tr.6 |
| 6 | D | (20 − 180) mod 256 = 96 | Revision tr.6 |
| 7 | A | ⌊5000/64⌋ = 78; 78 mod 32 = 14 | Revision tr.8 |
| 8 | C | 4 lần trượt, 4 lần trúng trên 8 lần → 50% | Revision tr.8–9 |
| 9 | B | 110 bit / 19200 ≈ 5,73 ms | Chương 8, mục 4 |
| 10 | D | 5 byte × 9 xung = 45 / 100 kHz = 450 µs | Chương 8, mục 4 |
| 11 | C | 3 byte × 8 xung = 24 / 2 MHz = 12 µs | Revision tr.10–11 |
| 12 | A | 250 bit / 9600 ≈ 26,04 ms; 26,04 / 2000 ≈ 1,30% | Revision tr.10 |
| 13 | D | 512 / 600 ≈ 0,85 s | Đề A, tự luận ý b |
| 14 | B | 200 / (13 − 5) = 25 s | Revision tr.20 |
| 15 | C | Latency = 4+2+6 = 12; 12 + 3 × 6 = 30 ms | Revision tr.18 |
| 16 | A | R = 9; trễ = 9 − 6 = 3 ms | Revision tr.14 |
| 17 | B | n(2^(1/n) − 1) với n = 3 ≈ 0,78; U = 0,75 nhỏ hơn | Chương 7, mục 8 |
| 18 | D | Thứ tự khóa toàn cục | Chương 2, mục 5 |
| 19 | A | Treo 1,5 s vượt timeout 1 s | Đề A câu 27 |
| 20 | C | Moore: đầu ra theo trạng thái | Chương 9, mục 2 |
| 21 | B | n + 1 với n = 3 → 4 | Chương 9, mục 6 |
| 22 | D | 1/(0,3 + 0,7/4) ≈ 2,11 | Chương 7, mục 1 |
| 23 | C | 0,3 + 0,7 × 4 = 3,1 | Chương 7, mục 1 |
| 24 | A | ID trùng nhau gây xung đột, không có phân xử đúng | Chương 8, mục 5 |
| 25 | D | P1 ghi → các bản sao khác bị vô hiệu hóa | Chương 7, mục 5 |
| 26 | B | Invalidate dòng cache liên quan trước khi đọc | Chương 7, mục 5 |
| 27 | C | 3 × 10 × 40 = 1200 byte/s | Revision (mở rộng) |
| 28 | A | Có tải, số lần thử và ngưỡng đo | Revision tr.24 |
| 29 | D | Đọc 32 bit trên MCU 16 bit cần bảo vệ | Chương 2, mục 5 |
| 30 | B | Hàng đợi giữ từng sự kiện | Revision tr.16–17 |

### B. Đáp án tự luận

a) Đầu vào PWM → chân đầu vào capture (cạnh lên, cạnh xuống) → timer 8 bit tick 0,5 µs → lưu giá trị chụp → phần mềm tính hiệu modulo 256 → kết quả duty và tần số. Ghi rõ ba lần chụp 200, 230 và 60.

b) Mức cao: (230 − 200) = 30 nhịp × 0,5 µs = **15 µs**.
Chu kỳ: (60 − 200) mod 256 = 116 nhịp × 0,5 µs = **58 µs**.
Tần số: f = 1 / 58 µs ≈ **17,24 kHz**.
Duty: 15 / 58 ≈ **25,9%**.

c) Ca kiểm thử: đưa vào PWM biết trước có chu kỳ 100 µs và duty 50%. Kỳ vọng: đo được chu kỳ 100 µs và duty khoảng 50%, sai số không vượt một tick (0,5 µs) cho chu kỳ. Ca thứ hai: đặt cạnh xuống sát mốc tràn timer để kiểm tra hiệu modulo.

Cách chấm: đúng công thức và đơn vị được điểm tối đa; câu c cần có đầu vào và kết quả kỳ vọng.
