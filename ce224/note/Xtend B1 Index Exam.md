# CE224 – Đề ôn tập vận dụng 1

Thời gian: 75 phút · Trắc nghiệm 30 câu × 0,25 điểm = 7,5 điểm · Tự luận 2,5 điểm
Không dùng tài liệu. Được dùng máy tính cầm tay.

---

## Phần I. Trắc nghiệm

**Câu 1.** Thiết bị có chu kỳ 30 s: đo 15 mA trong 3 s, ngủ 0,4 mA trong 27 s. Dòng trung bình là bao nhiêu?
A. 0,93 mA
B. 3,6 mA
C. 1,86 mA
D. 15 mA

**Câu 2.** Pin lý tưởng 1200 mAh, dùng với dòng trung bình ở câu 1. Thời gian hoạt động lý tưởng là bao nhiêu?
A. 645,2 h
B. 40 h
C. 1,86 h
D. 2400 h

**Câu 3.** ADC 12 bit, Vref = 3,3 V, Vin = 2,2 V. Mã ADC (lấy phần nguyên) là bao nhiêu?
A. 2731
B. 2048
C. 2600
D. 2730

**Câu 4.** Thiết bị ghi 3 kênh ADC, mỗi kênh 500 mẫu, mỗi mẫu 2 byte. Tổng dung lượng là bao nhiêu?
A. 1000 byte
B. 3000 byte
C. 1500 byte
D. 6000 byte

**Câu 5.** Timer 8 bit (M = 256), tick 2 µs. Lần chụp đầu là 220, lần chụp sau là 60 (có tràn). Khoảng thời gian giữa hai lần chụp là bao nhiêu?
A. 96 µs
B. 160 µs
C. 192 µs
D. 248 µs

**Câu 6.** Cùng timer ở câu 5, mức cao kéo dài 96 nhịp, chu kỳ 320 nhịp. Duty cycle là bao nhiêu?
A. 30%
B. 96%
C. 3,2%
D. 0,3%

**Câu 7.** Cache ánh xạ trực tiếp 16 dòng, mỗi khối 32 byte. Địa chỉ 1000 thuộc dòng nào?
A. Dòng 0
B. Dòng 7
C. Dòng 11
D. Dòng 15

**Câu 8.** Cache ban đầu rỗng, ánh xạ trực tiếp 16 dòng, mỗi khối 32 byte. Đọc tuần tự địa chỉ 0 đến 127. Tỷ lệ trúng là bao nhiêu?
A. 96%
B. 96,875%
C. 75%
D. 3,125%

**Câu 9.** UART 8E1 (có parity, 11 bit mỗi byte) truyền 5 byte ở 115200 bit/s. Bỏ qua phụ phí, thời gian là bao nhiêu?
A. 0,43 ms
B. 0,50 ms
C. 0,48 ms
D. 0,52 ms

**Câu 10.** I2C 400 kHz, giao dịch đọc 1 byte gồm: địa chỉ ghi, byte thanh ghi, địa chỉ đọc, 1 byte dữ liệu (mỗi byte có ACK). Bỏ qua START/STOP, thời gian các xung SCL là bao nhiêu?
A. 90 µs
B. 72 µs
C. 45 µs
D. 9 µs

**Câu 11.** SPI, 3 chip dùng chung SCLK và MOSI, mỗi chip cần CS riêng. Truyền song công 2 byte mỗi chiều ở xung clock 2 MHz. Thời gian là bao nhiêu?
A. 4 µs
B. 16 µs
C. 2 µs
D. 8 µs

**Câu 12.** Bản tin 12 byte UART 8N1 ở 9600 bit/s được gửi mỗi 250 ms. Tỷ lệ đường truyền bận là bao nhiêu?
A. 2,5%
B. 5%
C. 12,5%
D. 10%

**Câu 13.** Bộ đệm vòng 16 ô, chỉ số đọc là 14, chỉ số ghi là 3 (đếm vòng). Số phần tử đang chứa là bao nhiêu?
A. 5
B. 11
C. 3
D. 13

**Câu 14.** Có 480 gói trong hàng đợi. Nút sinh 4 gói/s, mạng gửi được 16 gói/s. Cần bao lâu để dọn hết hàng đợi?
A. 30 s
B. 60 s
C. 40 s
D. 120 s

**Câu 15.** Ba tác vụ định kỳ: (C = 2 ms, T = 8 ms), (C = 3 ms, T = 12 ms), (C = 4 ms, T = 24 ms). Tổng tải CPU là bao nhiêu?
A. 50%
B. 75%
C. 60%
D. 66,7%

**Câu 16.** Pipeline 4 tầng mất 2, 4, 3 và 5 ms. Kết quả thứ 6 hoàn tất lúc nào (tính từ lúc mẫu 1 vào, pipeline không bị nghẽn)?
A. 34 ms
B. 39 ms
C. 44 ms
D. 30 ms

**Câu 17.** Polling mỗi 10 ms, cần 3 mẫu liên tiếp để xác nhận, xử lý 2 ms, đầu ra 1 ms. Cận trên thời gian đáp ứng là bao nhiêu?
A. 30 ms
B. 31 ms
C. 33 ms
D. 36 ms

**Câu 18.** Watchdog có timeout 500 ms. ISR định kỳ làm mới watchdog mỗi 100 ms, còn luồng chính bị treo. Kết luận nào đúng?
A. Watchdog không reset, không phát hiện được treo luồng chính
B. Watchdog reset ngay lập tức
C. Watchdog reset sau 100 ms
D. Watchdog reset sau 500 ms

**Câu 19.** Cửa thoát hiểm phải mở khi mất điện để đảm bảo an toàn cho người. Loại thiết kế phù hợp là:
A. Fail-secure
B. Fail-silent
C. Fail-random
D. Fail-safe

**Câu 20.** Hai tác vụ RM, U = 0,8. Kết luận nào đúng?
A. Không đảm bảo vì U lớn hơn 0,5
B. Đảm bảo vì U nhỏ hơn ngưỡng RM 2 tác vụ (≈ 0,828)
C. Chỉ EDF đảm bảo, RM không bao giờ đảm bảo
D. Không thể xác định

**Câu 21.** Điều kiện `if (a && b && c)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu?
A. 3
B. 6
C. 4
D. 8

**Câu 22.** Amdahl với p = 0,6 và 3 lõi. Tốc độ tăng là bao nhiêu (làm tròn 2 chữ số)?
A. 1,67
B. 2,5
C. 1,2
D. 3

**Câu 23.** Gustafson với p = 0,6 và 3 lõi. Tốc độ tăng là bao nhiêu?
A. 1,67
B. 1,8
C. 2,5
D. 2,2

**Câu 24.** Thiết bị mất mạng 2 phút, sinh 2 gói/s, mỗi gói 50 byte. Cần ít nhất bao nhiêu byte để lưu hết?
A. 6000 byte
B. 12000 byte
C. 2400 byte
D. 24000 byte

**Câu 25.** P0 đang giữ dòng cache ở trạng thái M. P1 ghi vào cùng địa chỉ. Trạng thái của P0 sau đó là gì (theo MESI)?
A. S
B. E
C. I
D. M

**Câu 26.** Để ngăn deadlock hiệu quả giữa nhiều tác vụ dùng nhiều khóa, cách tốt nhất là:
A. Lấy khóa theo một thứ tự toàn cục thống nhất
B. Tăng độ ưu tiên của một tác vụ
C. Tăng kích thước ngăn xếp
D. Giữ khóa lâu hơn

**Câu 27.** Hai nút CAN gửi ID 0x3A0 và 0x39F cùng lúc. Khung nào thắng phân xử?
A. 0x3A0
B. Cả hai cùng thành công
C. Không khung nào
D. 0x39F

**Câu 28.** Trên CAN 500 kbit/s, khung xấu nhất 135 bit, gửi 10 khung mỗi giây. Tỷ lệ đường truyền bận là bao nhiêu?
A. 27%
B. 0,27%
C. 2,7%
D. 13,5%

**Câu 29.** Hệ thống có deadline tương đối 12 ms. Tác vụ phát hành lúc 20 ms và hoàn tất lúc 33 ms. Kết luận nào đúng?
A. Đúng hạn
B. Trễ 13 ms
C. Trễ 1 ms
D. Dư 1 ms

**Câu 30.** Yêu cầu nào có thể kiểm thử trực tiếp bằng phép đo?
A. Hệ thống phải dễ sử dụng
B. Thiết bị nên tiết kiệm điện
C. 98% yêu cầu hoàn thành trong 2 s khi tải 10 yêu cầu/s trong 1 giờ
D. Hiệu năng phải tốt

---

## Phần II. Tự luận (2,5 điểm)

Một thiết bị đo dùng ADC 12 bit, Vref = 3,3 V, lấy 200 mẫu mỗi giây trong 10 giây. Mỗi mẫu lưu 2 byte. Sau đó thiết bị gửi một bản tin 24 byte qua UART 8N1 ở 115200 bit/s mỗi 1 giây.

a) Vẽ sơ đồ khối từ cảm biến đến đường truyền UART và ghi giao tiếp ở mỗi nối. (1,0 điểm)

b) Tính bước lượng tử q; mã ADC khi Vin = 1,65 V; tổng dung lượng 10 giây dữ liệu. (0,75 điểm)

c) Tính thời gian truyền một bản tin và tỷ lệ bận đường truyền. (0,75 điểm)

---

## Phần III. Đáp án và cách chấm

### A. Đáp án trắc nghiệm

| Câu | Đáp án | Cách tính / lý do | Nguồn |
| --- | --- | --- | --- |
| 1 | C | (15×3 + 0,4×27)/30 = 1,86 mA | Revision tr.22 |
| 2 | A | 1200/1,86 ≈ 645,2 h | Revision tr.22 |
| 3 | D | q = 3,3/4096; 2,2/q ≈ 2730,7 → 2730 | Revision tr.4–5 |
| 4 | B | 3 × 500 × 2 = 3000 byte | Revision tr.5 |
| 5 | C | (60 − 220) mod 256 = 96 nhịp × 2 µs = 192 µs | Revision tr.6 |
| 6 | A | 96/320 = 30% | Revision tr.6 |
| 7 | D | ⌊1000/32⌋ = 31; 31 mod 16 = 15 | Revision tr.8 |
| 8 | B | 4 lần trượt trên 128 lần đọc → 124/128 = 96,875% | Revision tr.8–9 |
| 9 | C | 55 bit / 115200 ≈ 0,48 ms | Chương 8, mục 4 |
| 10 | A | 4 byte × 9 xung = 36 / 400 kHz = 90 µs | Chương 8, mục 4 |
| 11 | D | 2 byte × 8 xung = 16 xung / 2 MHz = 8 µs | Revision tr.10–11 |
| 12 | B | 120 bit / 9600 = 12,5 ms; 12,5/250 = 5% | Revision tr.10 |
| 13 | A | (3 − 14) mod 16 = 5 | Chương 3 / Revision |
| 14 | C | 480 / (16 − 4) = 40 s | Revision tr.20 |
| 15 | D | 2/8 + 3/12 + 4/24 ≈ 0,667 | Revision tr.14 |
| 16 | B | Latency = 2+4+3+5 = 14; 14 + 5 × 5 = 39 ms | Revision tr.18–19 |
| 17 | C | 10 × 3 + 2 + 1 = 33 ms | Revision tr.24 |
| 18 | A | ISR làm mới watchdog nên không reset | Đề A câu 27 |
| 19 | D | Cửa thoát hiểm: fail-safe | Chương 9, mục 7 |
| 20 | B | 2(2^(1/2) − 1) ≈ 0,828 > 0,8 | Chương 7, mục 8 |
| 21 | C | n + 1 = 4 | Chương 9, mục 6 |
| 22 | A | 1/(0,4 + 0,6/3) = 1,67 | Chương 7, mục 1 |
| 23 | D | 0,4 + 0,6 × 3 = 2,2 | Chương 7, mục 1 |
| 24 | B | 120 s × 2 gói/s × 50 byte = 12000 byte | Revision tr.20 |
| 25 | C | P1 ghi → P0 bị vô hiệu hóa | Chương 7, mục 5 |
| 26 | A | Thứ tự khóa toàn cục | Chương 2, mục 5 |
| 27 | D | ID nhỏ hơn thắng: 0x39F < 0x3A0 nên 0x39F thắng | Chương 8, mục 5 |
| 28 | B | 135 × 10 = 1350 bit/s; 1350 / 500 000 = 0,27% | Chương 8, mục 5 |
| 29 | C | R = 13, trễ 1 ms | Revision tr.14 |
| 30 | C | Có tải, khoảng quan sát và ngưỡng | Revision tr.24 |

### B. Đáp án tự luận

a) Cảm biến → ADC (12 bit, Vref = 3,3 V) → MCU → RAM (2000 mẫu × 2 byte) → UART 8N1 → thiết bị nhận. Ghi rõ đường analog, bus số và giao thức UART.

b) q = 3,3 / 4096 ≈ 0,806 mV.
Mã ADC: 1,65 / 0,000806 ≈ 2048.
Dung lượng: 200 × 10 × 2 = **4000 byte**.

c) Một bản tin: 24 × 10 = 240 bit; 240 / 115200 ≈ **2,08 ms**.
Tỷ lệ bận: 2,08 ms / 1 s ≈ **0,21%**.

Cách chấm: đúng công thức và đơn vị được điểm tối đa.
