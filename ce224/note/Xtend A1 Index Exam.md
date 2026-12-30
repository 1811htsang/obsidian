# CE224 – Ôn tập cơ bản, bộ 1 (trắc nghiệm 30 câu)

Mỗi câu 1 đáp án đúng. Bộ này bám các chủ đề của track 1 Extend A: ADC, bộ đếm, cache, UART, I2C, timer, bus, FSM, đa lõi, CAN, lịch tác vụ và pin.

---

**Câu 1.** ADC 8 bit có bao nhiêu mức mã?
A. 128 B. 256 C. 512 D. 8

**Câu 2.** Với công thức q = Vref / 2^N, khi Vref giảm (N giữ nguyên) thì bước lượng tử q:
A. Tăng B. Giảm C. Không đổi D. Bằng 0

**Câu 3.** ADC 8 bit, Vref = 2,56 V. Bước lượng tử q là bao nhiêu?
A. 10 mV B. 1 mV C. 100 mV D. 2,56 mV

**Câu 4.** Cùng ADC ở câu 3, Vin = 1,23 V. Mã ADC (lấy phần nguyên) là bao nhiêu?
A. 123 B. 124 C. 12 D. 1230

**Câu 5.** Bộ đếm 4 bit đang ở 14. Sau 3 xung tăng (đếm vòng), giá trị là bao nhiêu?
A. 1 B. 2 C. 17 D. 3

**Câu 6.** Cache ánh xạ trực tiếp 4 dòng, mỗi khối 8 byte, cache rỗng. Địa chỉ 37 vào dòng nào?
A. Dòng 0 B. Dòng 1 C. Dòng 2 D. Dòng 3

**Câu 7.** UART 8N1 truyền 4 byte ở 19200 bit/s, bỏ qua phụ phí. Thời gian là bao nhiêu?
A. 2,08 ms B. 4,17 ms C. 0,21 ms D. 20,8 ms

**Câu 8.** I2C ở 100 kHz, đọc 3 byte, mỗi byte có ACK, bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu?
A. 270 µs B. 300 µs C. 240 µs D. 30 µs

**Câu 9.** Timer có tick 0,5 µs, một chu kỳ gồm 200 nhịp. Tần số là bao nhiêu?
A. 10 kHz B. 5 kHz C. 2 kHz D. 100 kHz

**Câu 10.** Mức cao kéo dài 25 µs, chu kỳ 100 µs. Duty cycle là bao nhiêu?
A. 25% B. 75% C. 4% D. 250%

**Câu 11.** Timer 8 bit (M = 256). Lần chụp đầu là 240, lần chụp sau là 10. Số nhịp giữa hai lần chụp là bao nhiêu?
A. 26 B. 230 C. 250 D. 246

**Câu 12.** Bus địa chỉ có chức năng:
A. Truyền giá trị dữ liệu
B. Chọn ô nhớ hoặc thiết bị ngoại vi
C. Báo ngắt
D. Đọc/ghi

**Câu 13.** Bus dữ liệu mang:
A. Địa chỉ ô nhớ
B. Tín hiệu điều khiển
C. Giá trị thông tin được trao đổi
D. Xung đồng hồ

**Câu 14.** Bus điều khiển mang:
A. Địa chỉ
B. Dữ liệu
C. Tín hiệu đọc/ghi, ngắt, chờ
D. Điện áp nguồn

**Câu 15.** Nhược điểm chính của kết nối điểm-điểm so với bus dùng chung là:
A. Có tranh chấp đường truyền
B. Số đường dây tăng nhanh theo số thiết bị
C. Khó gắn thêm thiết bị
D. Chậm hơn

**Câu 16.** Nhược điểm chính của polling so với ngắt là:
A. Lãng phí tài nguyên CPU
B. Khó lập trình
C. Phản hồi nhanh hơn
D. Tiêu thụ ít điện hơn

**Câu 17.** Truy cập liên tiếp các ô nhớ liền kề thể hiện tính chất gì?
A. Cục bộ thời gian
B. Xung đột
C. Cục bộ không gian
D. Song song hóa

**Câu 18.** Cache hit nghĩa là:
A. Dữ liệu cần tìm đã có sẵn trong cache
B. Phải truy cập RAM
C. Bus đang bận
D. Có lỗi phần cứng

**Câu 19.** Valid bit trong cache dùng để:
A. Tăng tốc truy cập
B. Báo dòng cache đã được nạp hợp lệ, tránh đọc dữ liệu rác lúc khởi động
C. Đếm số xung nhịp
D. Chọn nguồn ngắt

**Câu 20.** Địa chỉ 32 bit, cache có 256 tập (set), mỗi khối 16 byte. Số bit Tag là bao nhiêu?
A. 20 B. 16 C. 12 D. 24

**Câu 21.** Trong máy Mealy, đầu ra phụ thuộc vào:
A. Chỉ trạng thái
B. Trạng thái hiện tại và đầu vào hiện tại
C. Chỉ đầu vào
D. Không phụ thuộc gì

**Câu 22.** Trong máy Moore, đầu ra phụ thuộc vào:
A. Chỉ đầu vào
B. Chỉ trạng thái
C. Cạnh chuyển
D. Xung đồng hồ

**Câu 23.** Điều kiện `if (a || b)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu?
A. 2 B. 3 C. 4 D. 8

**Câu 24.** Định luật Amdahl với p = 0,75 khi số lõi tiến tới vô hạn. Tốc độ tăng tối đa là bao nhiêu?
A. 4 B. 3 C. 0,25 D. 7,5

**Câu 25.** Định luật Gustafson với p = 0,5 và n = 2 lõi. Tốc độ tăng là bao nhiêu?
A. 1,5 B. 1 C. 2 D. 2,5

**Câu 26.** Trên đường I2C open drain, khi một thiết bị kéo xuống mức thấp còn thiết bị khác thả, đường truyền ở mức:
A. Thấp (0)
B. Cao (1)
C. Không xác định
D. Trung bình

**Câu 27.** Hai nút CAN gửi ID 0x200 và 0x1FF cùng lúc. Khung nào thắng phân xử?
A. 0x1FF B. 0x200 C. Cả hai cùng thành công D. Cả hai đều hỏng

**Câu 28.** Thiết bị dùng 10 mA trong 1 s và 1 mA trong 4 s, chu kỳ 5 s. Dòng trung bình là bao nhiêu?
A. 2,8 mA B. 5,5 mA C. 11 mA D. 1,4 mA

**Câu 29.** Pipeline hai tầng mất 3 ms và 4 ms. Khoảng cách giữa hai kết quả liên tiếp (khi pipeline đã đầy) là bao nhiêu?
A. 7 ms B. 4 ms C. 3 ms D. 12 ms

**Câu 30.** Yêu cầu thời gian thực cứng, một lần vượt deadline. Kết luận đúng là:
A. Đạt vì đa số lần đúng hạn
B. Chưa đạt yêu cầu
C. Đạt vì trung bình thấp
D. Không ảnh hưởng

---

## Đáp án và nguồn đối chiếu

| Câu | Đáp án | Cách tính / lý do | Nguồn |
| --- | --- | --- | --- |
| 1 | B | 2^8 = 256 | Revision tr.4 |
| 2 | B | q tỷ lệ thuận với Vref | Revision tr.4 |
| 3 | A | 2,56 / 256 = 0,01 V | Revision tr.4 |
| 4 | A | 1,23 / 0,01 = 123 | Revision tr.5 |
| 5 | A | (14 + 3) mod 16 = 1 | Revision tr.6 |
| 6 | A | ⌊37/8⌋ = 4; 4 mod 4 = 0 | Revision tr.8 |
| 7 | A | 4 × 10 = 40 bit; 40/19200 ≈ 2,08 ms | Revision tr.10–11 |
| 8 | A | 27 xung / 100 kHz = 270 µs | Chương 8, mục 4 |
| 9 | A | T = 200 × 0,5 µs = 100 µs; f = 10 kHz | Revision tr.6 |
| 10 | A | 25/100 | Revision tr.6 |
| 11 | A | (10 − 240) mod 256 = 26 | Revision tr.6 |
| 12 | B | Bus địa chỉ | Chương 2, mục 1 |
| 13 | C | Bus dữ liệu | Chương 2, mục 1 |
| 14 | C | Bus điều khiển | Chương 2, mục 1 |
| 15 | B | Số dây tăng nhanh | Chương 2, mục 1 |
| 16 | A | Polling chiếm CPU | Chương 2, mục 3 |
| 17 | C | Cục bộ không gian | Chương 3, mục 3 |
| 18 | A | Định nghĩa cache hit | Chương 3, mục 4 |
| 19 | B | Valid bit | Chương 3, mục 4 |
| 20 | A | 32 − (8 + 4) = 20 | Chương 3, mục 5 |
| 21 | B | Mealy | Chương 9, mục 2 |
| 22 | B | Moore | Chương 9, mục 2 |
| 23 | B | n + 1 = 3 | Chương 9, mục 6 |
| 24 | A | 1/(1 − 0,75) = 4 | Chương 7, mục 1 |
| 25 | A | 0,5 + 0,5 × 2 = 1,5 | Chương 7, mục 1 |
| 26 | A | Mức 0 luôn thắng | Chương 8, mục 4 |
| 27 | A | ID nhỏ hơn thắng | Chương 8, mục 5 |
| 28 | A | (10 × 1 + 1 × 4)/5 = 2,8 mA | Revision tr.22 |
| 29 | B | Khoảng ra = tầng chậm nhất | Revision tr.18 |
| 30 | B | Hard real-time: một lần trễ là thất bại | Chương 1, mục 3 |
