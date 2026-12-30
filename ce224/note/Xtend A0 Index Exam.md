# CE224 – Đề ôn tập 1: Cơ bản

Thời gian: 75 phút · Trắc nghiệm 30 câu × 0,25 điểm = 7,5 điểm · Tự luận 2,5 điểm
Không dùng tài liệu. Được dùng máy tính cầm tay.

---

## Phần I. Trắc nghiệm

**Câu 1.** Điểm khác biệt cốt lõi giữa hệ nhúng và máy tính đa năng (PC) là gì?
A. Chạy được nhiều ứng dụng khác nhau
B. Thực hiện một chức năng chuyên biệt, mục đích chính là điều khiển
C. Luôn có màn hình hiển thị
D. Không cần phần mềm

**Câu 2.** Trong hệ thời gian thực cứng, khi trễ deadline thì:
A. Chỉ giảm chất lượng dịch vụ
B. Hệ thống bị coi là thất bại hoàn toàn
C. Hệ thống tự bỏ qua công việc
D. Không ảnh hưởng gì

**Câu 3.** ADC 12 bit, Vref = 3,3 V. Bước lượng tử q bằng bao nhiêu?
A. 0,806 mV
B. 3,3 mV
C. 0,8 V
D. 0,025 mV

**Câu 4.** ADC 10 bit, Vref = 4,096 V, Vin = 1,503 V. Mã ADC (lấy phần nguyên) là bao nhiêu?
A. 375
B. 376
C. 300
D. 1024

**Câu 5.** Bộ đếm 8 bit đang ở 250. Sau 10 xung tăng, giá trị đọc được là bao nhiêu (đếm vòng)?
A. 4
B. 260
C. 10
D. 0

**Câu 6.** Cache ánh xạ trực tiếp 4 dòng, mỗi khối 16 byte, cache rỗng. Địa chỉ 66 được đưa vào dòng nào?
A. Dòng 0
B. Dòng 1
C. Dòng 2
D. Dòng 3

**Câu 7.** UART 8N1 truyền 5 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu?
A. 5,21 ms
B. 4,80 ms
C. 0,52 ms
D. 480 ms

**Câu 8.** I2C ở 100 kHz, ghi 1 byte dữ liệu (không tính START/STOP). Thời gian của các xung SCL là bao nhiêu?
A. 90 µs
B. 80 µs
C. 72 µs
D. 10 µs

**Câu 9.** Timer có tick 2 µs, một chu kỳ PWM gồm 100 nhịp. Tần số là bao nhiêu?
A. 5 kHz
B. 500 Hz
C. 50 kHz
D. 2 kHz

**Câu 10.** Mức cao kéo dài 60 µs, chu kỳ 200 µs. Chu kỳ nhiệm vụ (duty) là bao nhiêu?
A. 30%
B. 60%
C. 3,3%
D. 300%

**Câu 11.** Timer 8 bit (M = 256). Lần chụp trước là 200, lần chụp sau là 20. Số nhịp giữa hai lần chụp là bao nhiêu (có tràn)?
A. 76
B. 180
C. 220
D. 256

**Câu 12.** Trên bus dùng chung, tại một thời điểm:
A. Tất cả thiết bị được phát dữ liệu cùng lúc
B. Chỉ một thiết bị được phát dữ liệu
C. Chỉ CPU được phép đọc
D. Không cần cơ chế phân xử

**Câu 13.** Kiến trúc nào có bộ nhớ lệnh và bộ nhớ dữ liệu tách biệt, dùng hai bus riêng?
A. Von Neumann
B. Mealy
C. Harvard
D. Moore

**Câu 14.** Loại bộ nhớ nào nhanh nhất, tích hợp trên chip và không cần làm tươi?
A. SRAM
B. DRAM
C. Flash NAND
D. EEPROM

**Câu 15.** Cần lưu mã nhận dạng: không mất khi tắt nguồn, đọc nhanh, ghi rất hiếm. Chọn nơi lưu nào?
A. Flash
B. SRAM
C. Thanh ghi CPU
D. Cache

**Câu 16.** Nhược điểm chính của phương pháp polling là:
A. Khó lập trình
B. Chiếm dụng CPU liên tục, lãng phí tài nguyên
C. Không đọc được thiết bị ngoại vi
D. Phải dùng ngắt phần cứng

**Câu 17.** Một vòng lặp truy cập lặp lại cùng một biến trong thời gian ngắn thể hiện tính chất nào?
A. Cục bộ không gian
B. Phân xử bus
C. Cục bộ thời gian
D. Song song dữ liệu

**Câu 18.** Khi tăng dung lượng cache, hit cost tăng từ 3 lên 4 chu kỳ, còn miss rate giảm rất ít. Kết luận nào đúng về AMAT?
A. Luôn giảm
B. Có thể tăng
C. Luôn không đổi
D. Luôn bằng 0

**Câu 19.** Trong cơ chế write-back, bit Dirty được đặt bằng 1 khi:
A. Khối cache bị đọc
B. Khối cache đã bị ghi sửa so với RAM
C. Có ngắt xảy ra
D. Cache đang rỗng

**Câu 20.** Kết quả chương trình phụ thuộc thứ tự thực thi hoặc thời điểm chen ngắt. Đây là lỗi gì?
A. Race condition
B. Lỗi biên dịch
C. Lỗi cú pháp
D. Lỗi chuyển đổi kiểu

**Câu 21.** Trong máy Moore, đầu ra:
A. Chỉ phụ thuộc trạng thái hiện tại
B. Phụ thuộc vào cạnh chuyển trạng thái
C. Không tồn tại
D. Luôn bằng 0

**Câu 22.** Trong FSM, trạng thái là:
A. Mức điện áp đầu vào
B. Phần quá khứ cần nhớ để quyết định phản ứng tiếp theo
C. Số dòng lệnh của chương trình
D. Chu kỳ của xung nhịp

**Câu 23.** Điều kiện `if (a && b)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu?
A. 2
B. 3
C. 4
D. 8

**Câu 24.** Định luật Amdahl với tỷ lệ phần song song p = 0,9. Tốc độ tăng tối đa khi số lõi tiến tới vô hạn là bao nhiêu?
A. 10
B. 9
C. 0,1
D. 1000

**Câu 25.** Hai nút CAN cùng gửi khung có ID 0x120 và 0x1F0. Khung nào thắng phân xử?
A. 0x120
B. 0x1F0
C. Cả hai cùng thành công
D. Cả hai đều hỏng

**Câu 26.** Trên I2C (open drain), khi một thiết bị kéo đường xuống mức thấp và thiết bị khác thả đường, trạng thái chung của đường là:
A. Mức 0
B. Mức 1
C. Không xác định
D. Trung bình của hai mức

**Câu 27.** Sau khi sửa một lỗi phần mềm, cần chạy lại bộ kiểm thử cũ để đảm bảo sửa lỗi không gây lỗi ở chức năng khác. Đây là kiểu kiểm thử gì?
A. Kiểm thử hồi quy
B. Kiểm thử đơn vị
C. Kiểm thử ngẫu nhiên
D. Đo công suất

**Câu 28.** Thiết bị dùng 30 mA trong 2 s và 5 mA trong 8 s, lặp lại mỗi chu kỳ 10 s. Dòng trung bình là bao nhiêu?
A. 3,5 mA
B. 10 mA
C. 17,5 mA
D. 12 mA

**Câu 29.** Pipeline 3 tầng mất 2, 6 và 4 ms. Khoảng cách giữa hai kết quả đầu ra liên tiếp (khi pipeline đã đầy) là bao nhiêu?
A. 2 ms
B. 6 ms
C. 4 ms
D. 12 ms

**Câu 30.** Bản mới giảm thời gian đáp ứng trung bình nhưng có một lần vượt deadline cứng. Kết luận phù hợp là:
A. Đạt, vì trung bình giảm
B. Đạt, nếu đa số lần đúng hạn
C. Chưa đạt yêu cầu thời gian thực cứng
D. Chỉ cần kiểm tra dung lượng RAM

---

## Phần II. Tự luận (2,5 điểm)

Một cảm biến nhiệt xuất điện áp 0–2,5 V. Tín hiệu được đưa vào ADC 10 bit, Vref = 3,3 V. MCU đọc ADC mỗi 100 ms và ghi lại 500 mẫu, mỗi mẫu 2 byte.

a) Vẽ sơ đồ khối từ cảm biến đến bộ nhớ, ghi tín hiệu hoặc giao tiếp tại mỗi đường nối. (1,0 điểm)

b) Tính bước lượng tử q; tính mã ADC khi Vin = 1,2 V; tính tổng dung lượng 500 mẫu. (1,0 điểm)

c) Đề xuất hai ca thử ở hai biên của dải đo và nêu kết quả kỳ vọng. (0,5 điểm)

---

## Phần III. Đáp án và cách chấm

### A. Đáp án trắc nghiệm

| Câu | Đáp án | Nguồn đối chiếu | Ghi chú |
| --- | --- | --- | --- |
| 1 | B | Chương 1, mục 1 | Hệ nhúng chuyên biệt, mục đích điều khiển |
| 2 | B | Chương 1, mục 3 | Hard real-time: trễ = thất bại |
| 3 | A | Revision tr.4 | q = 3,3 / 4096 ≈ 0,806 mV |
| 4 | A | Revision tr.5 | q = 4,096/1024 = 4 mV; 1503/4 = 375,75 → 375 |
| 5 | A | Revision tr.6 | (250 + 10) mod 256 = 4 |
| 6 | A | Revision tr.8–9 | Khối = ⌊66/16⌋ = 4; dòng = 4 mod 4 = 0 |
| 7 | A | Revision tr.10–11 | 5 × 10 = 50 bit; 50/9600 ≈ 5,21 ms |
| 8 | A | Revision tr.10; Chương 2 | 9 xung × 1/100 kHz = 90 µs |
| 9 | A | Revision tr.6 | T = 100 × 2 µs = 200 µs; f = 5 kHz |
| 10 | A | Revision tr.6 | D = 60/200 = 30% |
| 11 | A | Revision tr.6 | (20 − 200) mod 256 = 76 |
| 12 | B | Chương 2, mục 1 | Bus dùng chung, một thiết bị phát tại một thời điểm |
| 13 | C | Chương 2, mục 2 | Harvard: hai bus riêng |
| 14 | A | Chương 2, mục 2 | SRAM tích hợp, không cần refresh |
| 15 | A | Chương 2, mục 2 | Flash giữ dữ liệu khi mất nguồn |
| 16 | B | Chương 2, mục 3; Chương 3, mục 2 | Polling chiếm CPU |
| 17 | C | Chương 3, mục 3 | Cục bộ thời gian |
| 18 | B | Chương 3, mục 7 | Hit cost tăng có thể làm AMAT tăng |
| 19 | B | Chương 3, mục 6 | Dirty = 1 khi khối bị sửa |
| 20 | A | Chương 2, mục 5 | Race condition |
| 21 | A | Chương 9, mục 2 | Moore: đầu ra theo trạng thái |
| 22 | B | Chương 9, mục 2 | Trạng thái = phần quá khứ cần nhớ |
| 23 | B | Chương 9, mục 6 | n + 1 = 2 + 1 = 3 ca |
| 24 | A | Chương 7, mục 1 | S_max = 1/(1 − 0,9) = 10 |
| 25 | A | Chương 8, mục 5 | ID nhỏ hơn thắng |
| 26 | A | Chương 8, mục 4 | Open drain: 0 luôn thắng |
| 27 | A | Chương 2, mục 6 | Kiểm thử hồi quy |
| 28 | B | Revision tr.22 (mở rộng) | (30×2 + 5×8)/10 = 10 mA |
| 29 | B | Revision tr.18 | Khoảng ra = tầng chậm nhất = 6 ms |
| 30 | C | Revision tr.14; Đề A câu 30 | Một lần vượt hạn cứng là chưa đạt |

### B. Đáp án tự luận

a) Cảm biến → ADC (10 bit, Vref = 3,3 V) → MCU (đọc mỗi 100 ms) → RAM (bộ đệm 500 mẫu × 2 byte). Mỗi đường nối ghi rõ loại tín hiệu (analog, số, bus).

b) q = 3,3 / 1024 ≈ 3,223 mV.
Mã ADC: ⌊1,2 / 0,003223⌋ = ⌊372,3⌋ = **372**.
Dung lượng: 500 × 2 = **1000 byte**.

c) Ca 1: Vin = 0 V, kỳ vọng mã **0**.
Ca 2: Vin = 2,5 V, kỳ vọng mã ⌊2,5 / 0,003223⌋ = ⌊775,7⌋ = **775**.

Cách chấm: mỗi ý đúng công thức và đơn vị được điểm tối đa; chấp nhận phương án tương đương nếu giải thích đúng.
