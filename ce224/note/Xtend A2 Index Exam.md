# CE224 – Ôn tập cơ bản, bộ 2 (trắc nghiệm 30 câu)

Mỗi câu 1 đáp án đúng. Bộ này bám các chủ đề của track 1 Extend A nhưng đổi số liệu và góc hỏi.

---

**Câu 1.** ADC 10 bit có bao nhiêu mức mã?
A. 512 B. 1024 C. 2048 D. 10

**Câu 2.** ADC 10 bit, Vref = 5 V. Bước lượng tử q gần đúng là bao nhiêu?
A. 4,88 mV B. 5 mV C. 0,49 mV D. 1 mV

**Câu 3.** Cùng ADC ở câu 2, Vin = 1,955 V. Mã ADC là bao nhiêu?
A. 400 B. 200 C. 4000 D. 20

**Câu 4.** Bộ đếm 8 bit đang ở 0 và đếm lùi 1 đơn vị. Giá trị là bao nhiêu (đếm vòng)?
A. 255 B. 1 C. 0 D. −1

**Câu 5.** Cache ánh xạ trực tiếp 8 dòng, mỗi khối 4 byte, cache rỗng. Đọc lần lượt các địa chỉ 0, 4, 32, 36. Có bao nhiêu lần trượt?
A. 2 B. 4 C. 3 D. 1

**Câu 6.** UART 8N1 hoạt động với bao nhiêu bit trên dây cho mỗi byte dữ liệu?
A. 8 B. 9 C. 10 D. 11

**Câu 7.** UART 8N1 truyền 7 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian là bao nhiêu?
A. 7,29 ms B. 5,83 ms C. 0,73 ms D. 72,9 ms

**Câu 8.** I2C ở 400 kHz, gửi 2 byte dữ liệu, mỗi byte có ACK, bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu?
A. 45 µs B. 18 µs C. 90 µs D. 20 µs

**Câu 9.** SPI song công, truyền 1 byte ở xung clock 1 MHz. Thời gian là bao nhiêu?
A. 8 µs B. 1 µs C. 16 µs D. 4 µs

**Câu 10.** Timer có tick 1 µs, một chu kỳ gồm 500 nhịp. Tần số là bao nhiêu?
A. 2 kHz B. 500 Hz C. 20 kHz D. 5 kHz

**Câu 11.** Mức cao kéo dài 150 µs, chu kỳ 500 µs. Duty cycle là bao nhiêu?
A. 30% B. 15% C. 150% D. 33%

**Câu 12.** Timer 8 bit (M = 256). Lần chụp đầu là 250, lần chụp sau là 3. Số nhịp giữa hai lần chụp là bao nhiêu?
A. 9 B. 247 C. 253 D. 11

**Câu 13.** Tác vụ phát hành lúc 5 ms, hoàn tất lúc 12 ms. Thời gian đáp ứng R là bao nhiêu?
A. 7 ms B. 12 ms C. 5 ms D. 17 ms

**Câu 14.** Tác vụ phát hành lúc 10 ms, deadline tương đối 8 ms. Deadline tuyệt đối là bao nhiêu?
A. 18 ms B. 8 ms C. 10 ms D. 2 ms

**Câu 15.** Tác vụ A: C = 1 ms, T = 4 ms. Tác vụ B: C = 2 ms, T = 10 ms. Tổng tải CPU định kỳ là bao nhiêu?
A. 45% B. 20% C. 25% D. 65%

**Câu 16.** Pipeline hai tầng, tầng 1 mất 5 ms, tầng 2 mất 3 ms. Khoảng cách giữa hai kết quả liên tiếp khi pipeline đã đầy là bao nhiêu?
A. 5 ms B. 3 ms C. 8 ms D. 2 ms

**Câu 17.** Cùng pipeline ở câu 16, thời gian để kết quả đầu tiên ra khỏi pipeline (latency) là bao nhiêu?
A. 8 ms B. 5 ms C. 3 ms D. 15 ms

**Câu 18.** Hàng đợi có 100 gói. Nút sinh 1 gói/s, mạng gửi được 6 gói/s. Cần bao lâu để dọn hết hàng đợi?
A. 20 s B. 16,7 s C. 100 s D. 6 s

**Câu 19.** Mạng mất 30 s, nút sinh 4 gói/s trong thời gian đó. Cần ít nhất bao nhiêu chỗ để lưu hết?
A. 120 B. 30 C. 4 D. 60

**Câu 20.** Pin 500 mAh, dòng trung bình lý tưởng 5 mA. Thời gian hoạt động lý tưởng là bao nhiêu?
A. 100 h B. 500 h C. 5 h D. 2500 h

**Câu 21.** Watchdog nên được làm mới ở đâu để phát hiện được việc luồng chính bị treo?
A. Trong ISR định kỳ
B. Trong luồng chính, sau khi các công việc chính hoàn thành
C. Không cần làm mới
D. Chỉ một lần trong hàm main đầu tiên

**Câu 22.** Hai máy trạng thái, mỗi máy 2 trạng thái, ghép song song đồng bộ. Số trạng thái tối đa của hệ là bao nhiêu?
A. 4 B. 2 C. 3 D. 8

**Câu 23.** Cửa kho tiền khi mất nguồn cần khóa lại để bảo vệ tài sản. Kiểu thiết kế phù hợp là:
A. Fail-safe (mở khi lỗi)
B. Fail-secure (khóa khi lỗi)
C. Không xác định
D. Fail-random

**Câu 24.** Hệ thời gian thực mềm bị trễ deadline thì:
A. Hệ thống thất bại hoàn toàn
B. Chỉ giảm chất lượng dịch vụ
C. Hệ thống dừng vĩnh viễn
D. Reset tự động

**Câu 25.** Trong hệ thống CPS, thế giới vật lý (physical) gồm:
A. Phần mềm và trình biên dịch
B. Cảm biến và cơ cấu chấp hành
C. Bảng dữ liệu
D. Mạng Internet

**Câu 26.** Định luật Amdahl với p = 0,9 và 10 lõi. Tốc độ tăng là bao nhiêu (làm tròn 2 chữ số)?
A. 5,26 B. 9 C. 10 D. 1,9

**Câu 27.** Hai tác vụ: A giữ khóa X và chờ khóa Y; B giữ khóa Y và chờ khóa X. Tình huống này là gì?
A. Deadlock
B. Race condition
C. Starvation
D. Overflow

**Câu 28.** Hai nút CAN gửi ID 0x7FF và 0x001 cùng lúc. Khung nào thắng?
A. 0x7FF B. 0x001 C. Cả hai thành công D. Cả hai hỏng

**Câu 29.** Theo MESI, P0 đang giữ dòng cache ở trạng thái M. P1 đọc cùng địa chỉ. Trạng thái của P0 sau đó là gì?
A. I B. S C. M D. E

**Câu 30.** Cache write-back, khi một khối dirty bị thay thế, khối đó cần:
A. Không ghi gì
B. Ghi xuống RAM
C. Bị xóa mà không lưu
D. Gửi qua UART

---

## Đáp án và nguồn đối chiếu

| Câu | Đáp án | Cách tính / lý do                                                      | Nguồn                  |
| --- | ------ | ---------------------------------------------------------------------- | ---------------------- |
| 1   | B      | 2^10 = 1024                                                            | Revision tr.4          |
| 2   | A      | 5 / 1024 ≈ 4,88 mV                                                     | Revision tr.4          |
| 3   | A      | q = 5/1024 ≈ 4,883 mV; 1,955 / 0,0048828 ≈ 400,4 → phần nguyên 400     | Revision tr.5          |
| 4   | A      | 0 − 1 mod 256 = 255                                                    | Revision tr.6          |
| 5   | B      | 0 (trượt), 4 (trượt), 32 (cùng dòng 0, trượt), 36 (cùng dòng 1, trượt) | Revision tr.8–9        |
| 6   | C      | Start + 8 data + stop                                                  | Revision tr.10         |
| 7   | A      | 70 bit / 9600 ≈ 7,29 ms                                                | Revision tr.10–11      |
| 8   | A      | 2 × 9 = 18 xung / 400 kHz = 45 µs                                      | Chương 8, mục 4        |
| 9   | A      | 8 xung / 1 MHz = 8 µs                                                  | Revision tr.10         |
| 10  | A      | T = 500 µs; f = 2 kHz                                                  | Revision tr.6          |
| 11  | A      | 150/500 = 30%                                                          | Revision tr.6          |
| 12  | A      | (3 − 250) mod 256 = 9                                                  | Revision tr.6          |
| 13  | A      | 12 − 5 = 7                                                             | Revision tr.14         |
| 14  | A      | 10 + 8 = 18                                                            | Revision tr.14         |
| 15  | A      | 1/4 + 2/10 = 0,45                                                      | Revision tr.14         |
| 16  | A      | Khoảng ra = max(5, 3) = 5                                              | Revision tr.18         |
| 17  | A      | 5 + 3 = 8                                                              | Revision tr.18         |
| 18  | A      | 100 / (6 − 1) = 20 s                                                   | Revision tr.20         |
| 19  | A      | 30 × 4 = 120                                                           | Revision tr.20         |
| 20  | A      | 500/5 = 100 h                                                          | Revision tr.22         |
| 21  | B      | Watchdog phải phản ánh luồng chính                                     | Chương 9 / Đề A câu 27 |
| 22  | A      | 2 × 2 = 4                                                              | Chương 9, mục 4        |
| 23  | B      | Cửa kho tiền: fail-secure                                              | Chương 9, mục 7        |
| 24  | B      | Soft real-time                                                         | Chương 1, mục 3        |
| 25  | B      | Physical: cảm biến, cơ cấu chấp hành                                   | Chương 1, mục 2        |
| 26  | A      | 1/(0,1 + 0,9/10) ≈ 5,26                                                | Chương 7, mục 1        |
| 27  | A      | Chu trình chờ hai khóa                                                 | Chương 2, mục 5        |
| 28  | B      | ID nhỏ hơn thắng                                                       | Chương 8, mục 5        |
| 29  | B      | M → S khi nhận BusRd (flush)                                           | Chương 7, mục 5        |
| 30  | B      | Dirty block phải ghi xuống RAM                                         | Chương 3, mục 6        |
