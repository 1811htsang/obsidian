# CE224 – Bộ vận dụng 2 (cận, bảo đảm hạn và trường hợp đặc biệt)

Nguồn duy nhất: Revision V5, đề tham khảo A, đề tham khảo B.
Thời gian: 90 phút · Trắc nghiệm 40 câu × 0,25 điểm = 10 điểm · Tự luận 2 câu lớn (tổng 10 điểm)
Không dùng tài liệu. Được dùng máy tính cầm tay.

---

## Phần I. Trắc nghiệm (40 câu)

**Câu 1.** ADC 12 bit, Vref = 4,096 V. Vin = 3,3 V thì mã ADC (lấy phần nguyên) là bao nhiêu?
A. 3200
B. 3300
C. 3400
D. 330

**Câu 2.** Timer 8 bit (M = 256), tick 2 µs. Lần chụp trước là 190, lần chụp sau là 30. Khoảng thời gian là bao nhiêu?
A. 96 µs
B. 160 µs
C. 216 µs
D. 192 µs

**Câu 3.** Timer tick 1 µs, chu kỳ tín hiệu 500 µs, mức cao kéo dài 125 µs. Duty cycle là bao nhiêu?
A. 25%
B. 50%
C. 12,5%
D. 75%

**Câu 4.** Cache ánh xạ trực tiếp 8 dòng, mỗi khối 32 byte. Địa chỉ 1024 thuộc dòng nào?
A. 4
B. 2
C. 0
D. 6

**Câu 5.** Cache ban đầu rỗng, khối 32 byte. Đọc tuần tự địa chỉ 0 đến 95. Tỷ lệ trúng là bao nhiêu?
A. 90%
B. 99%
C. 96,875%
D. 3,125%

**Câu 6.** UART 8N1 truyền 20 byte ở 38400 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu?
A. 2,6 ms
B. 5,21 ms
C. 10,4 ms
D. 0,52 ms

**Câu 7.** I2C 400 kHz, đọc 1 byte theo trình tự: địa chỉ ghi, thanh ghi, địa chỉ đọc, 1 byte dữ liệu (mỗi byte có ACK). Bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu?
A. 45 µs
B. 18 µs
C. 180 µs
D. 90 µs

**Câu 8.** SPI 2 MHz, song công, truyền 4 byte mỗi chiều. Thời gian là bao nhiêu?
A. 16 µs
B. 8 µs
C. 32 µs
D. 4 µs

**Câu 9.** Polling mỗi 8 ms, cần 3 mẫu liên tiếp để xác nhận, xử lý 5 ms, đầu ra 2 ms. Cận trên thời gian đáp ứng là bao nhiêu?
A. 31 ms
B. 24 ms
C. 29 ms
D. 36 ms

**Câu 10.** Polling chu kỳ T, cần 2 mẫu xác nhận, xử lý 3 ms, đầu ra 1 ms. Hạn 30 ms. Chu kỳ T lớn nhất (số nguyên) để đạt hạn là bao nhiêu?
A. 15 ms
B. 14 ms
C. 13 ms
D. 12 ms

**Câu 11.** Hàng đợi có 240 gói. Nút sinh 1 gói/s, mạng gửi được 9 gói/s. Thời gian để dọn hết hàng đợi là bao nhiêu?
A. 24 s
B. 30 s
C. 60 s
D. 20 s

**Câu 12.** Mạng mất 45 s, nút sinh 3 gói/s, mỗi gói 30 byte. Cần ít nhất bao nhiêu byte để lưu hết?
A. 1350 byte
B. 2700 byte
C. 3000 byte
D. 4050 byte

**Câu 13.** Pin lý tưởng 600 mAh, dòng trung bình 1,5 mA. Thời gian hoạt động lý tưởng là bao nhiêu?
A. 400 h
B. 900 h
C. 40 h
D. 4 h

**Câu 14.** Chu kỳ 10 s: 10 mA trong 1 s, 0,5 mA trong 9 s. Dòng trung bình là bao nhiêu?
A. 5,25 mA
B. 1,45 mA
C. 0,95 mA
D. 10,5 mA

**Câu 15.** Thiết bị ở câu 14 hoạt động 24 h. Điện lượng tiêu thụ là bao nhiêu?
A. 12 mAh
B. 24 mAh
C. 34,8 mAh
D. 120 mAh

**Câu 16.** UART 8N1 ở 1200 bit/s, gửi bản tin 4 byte. Thời gian truyền là bao nhiêu?
A. 3,33 ms
B. 8,33 ms
C. 0,83 ms
D. 33,3 ms

**Câu 17.** Bus phục vụ độc quyền A trong 7 µs, sau đó B trong 5 µs. B yêu cầu bus ngay khi A bắt đầu. Bỏ qua chi phí chuyển. B hoàn tất sau bao lâu?
A. 5 µs
B. 12 µs
C. 7 µs
D. 2 µs

**Câu 18.** Tổng tải CPU định kỳ là 85%. Kết luận nào đúng?
A. Không tự bảo đảm mọi tác vụ đúng hạn; cần kiểm tra lịch
B. Đảm bảo vì tải dưới 100%
C. Đảm bảo vì có nhiều tác vụ
D. Không bao giờ đảm bảo đúng hạn

**Câu 19.** Tác vụ phát hành lúc 3 ms, hoàn tất lúc 12 ms. Thời gian đáp ứng R là bao nhiêu?
A. 15 ms
B. 12 ms
C. 9 ms
D. 3 ms

**Câu 20.** Tác vụ bắt đầu lúc 0, 9, 21, 30 ms. So với lịch lý tưởng 0, 10, 20, 30 ms, độ lệch tuyệt đối lớn nhất là bao nhiêu?
A. 2 ms
B. 9 ms
C. 11 ms
D. 1 ms

**Câu 21.** Pipeline 3 tầng mất 5, 3 và 2 ms. Khoảng cách giữa hai kết quả liên tiếp khi pipeline đã đầy là bao nhiêu?
A. 5 ms
B. 3 ms
C. 10 ms
D. 2 ms

**Câu 22.** Chương trình có 30 ms tuần tự và 60 ms chia đều cho hai lõi. Bỏ qua chi phí phối hợp. Thời gian mới là bao nhiêu?
A. 30 ms
B. 60 ms
C. 90 ms
D. 45 ms

**Câu 23.** Nếu lỗi SPI do chọn sai cạnh lấy mẫu, cần kiểm tra cặp thông số nào trước?
A. Địa chỉ IP và cổng
B. Độ phân giải và điện áp ADC
C. CPOL và CPHA
D. Bit đầu và bit dừng UART

**Câu 24.** Bản tin 12 byte chứa header, 36 byte là nội dung (tổng 48 byte). Tỷ lệ byte hữu ích trong gói là bao nhiêu?
A. 25%
B. 33%
C. 50%
D. 75%

**Câu 25.** DMA vừa ghi xong dữ liệu mới vào RAM, dòng cache cũ vẫn hợp lệ. Cần làm gì trước khi CPU đọc?
A. Đọc lại chính dòng cache cũ
B. Vô hiệu hóa dòng cache cũ liên quan
C. Tắt ngắt rồi đọc ngay
D. Ghi số 0 vào vùng nhận

**Câu 26.** Để tránh deadlock khi hai tác vụ cùng cần hai khóa K1 và K2, cách đúng là:
A. Mọi tác vụ lấy K1 trước K2
B. Tăng độ ưu tiên một tác vụ
C. Tăng kích thước ngăn xếp
D. Giữ khóa lâu hơn

**Câu 27.** Watchdog được làm mới trong ngắt định kỳ dù luồng chính đã treo. Hệ quả đáng lo nhất là:
A. Hệ thống luôn khởi động lại ngay
B. Ngắt dừng luồng chính
C. Watchdog có thể bỏ sót lỗi treo luồng chính
D. Dung lượng Flash giảm

**Câu 28.** Ba nút cùng gửi 80 byte mỗi 200 ms. Bên nhận phải xử lý tổng cộng bao nhiêu byte mỗi giây?
A. 400 byte/s
B. 4800 byte/s
C. 240 byte/s
D. 1200 byte/s

**Câu 29.** Khi thử mất điện giữa lúc lưu cấu hình, tiêu chí nào kiểm tra đúng khả năng phục hồi?
A. Khởi động lại với bản cũ hoặc bản mới hợp lệ
B. CPU không nóng lên
C. Đèn nguồn tắt ngay
D. Ghi được nhiều byte hơn

**Câu 30.** Bộ đệm FIFO ban đầu rỗng, các phần tử được lấy ra theo thứ tự nào?
A. Phần tử mới nhất trước
B. Phần tử cũ nhất trước
C. Phần tử ngẫu nhiên
D. Phần tử cuối hàng trước

**Câu 31.** Sau khi sửa một lỗi phần mềm, để kiểm tra hai phiên bản công bằng, cần làm gì?
A. Chỉ xem kích thước tệp
B. Dùng hai tải chưa đo
C. Phát lại cùng chuỗi đầu vào trên cùng bo mạch
D. Thay cả cảm biến và chương trình

**Câu 32.** Chu kỳ 1 ms, tick 1 µs. Số nhịp timer trong một chu kỳ là bao nhiêu?
A. 100
B. 500
C. 10000
D. 1000

**Câu 33.** Một cờ đơn (flag) trong ISR cho biết điều gì?
A. Ít nhất một sự kiện đã xảy ra
B. Đúng ba sự kiện đã xảy ra
C. Thời điểm sự kiện
D. Thứ tự các sự kiện

**Câu 34.** Tác vụ phát hành lúc 7 ms, hoàn tất lúc 20 ms. Thời gian đáp ứng là bao nhiêu?
A. 27 ms
B. 13 ms
C. 7 ms
D. 20 ms

**Câu 35.** Tác vụ phát hành lúc 7 ms, deadline tương đối 10 ms. Deadline tuyệt đối là bao nhiêu?
A. 10 ms
B. 7 ms
C. 17 ms
D. 3 ms

**Câu 36.** Pipeline có hai tầng 2 ms và 5 ms, bắt đầu từ lúc 7 ms (mẫu 1 vào lúc 7 ms). Kết quả thứ 3 hoàn tất lúc nào?
A. 12 ms
B. 15 ms
C. 7 ms
D. 17 ms

**Câu 37.** Hệ thống yêu cầu mọi lần trễ hạn là lỗi. Trong một lần đo, một lần trễ hạn xảy ra dù trung bình thấp. Kết luận nào đúng?
A. Đạt vì trung bình thấp
B. Chưa đạt yêu cầu
C. Đạt nếu đa số lần đúng hạn
D. Tùy trường hợp

**Câu 38.** ADC 12 bit. Kiểm thử biên nên dùng hai đầu vào nào?
A. 0 V và Vref (mã 0 và 4095)
B. 0 V và mã 4096
C. Mã 1 và mã 4094
D. Vref và 0 đảo lại

**Câu 39.** Hàng đợi sự kiện có backlog 180 gói. Sinh thêm 2 gói/s, cần dọn trong 20 s. Tốc độ gửi tối thiểu là bao nhiêu?
A. 9 gói/s
B. 10 gói/s
C. 11 gói/s
D. 13 gói/s

**Câu 40.** Yêu cầu phản hồi không quá 50 ms. Chu kỳ phân tích R_max = 30 ms. Kết luận nào đúng?
A. Không đạt
B. Chưa đủ dữ kiện
C. Đạt nhưng không có dự phòng
D. Đạt với dự phòng 20 ms

---

## Phần II. Tự luận lớn (10 điểm, hai câu)

### Câu T1 (5 điểm): Cận đáp ứng và trường hợp đặc biệt khi lấy mẫu định kỳ

Thiết bị đọc một chân cảm biến mỗi T ms. Cần N mẫu liên tiếp cùng mức để xác nhận sự kiện. Xử lý mất 2 ms, đầu ra mất 1 ms. Hạn tương đối D = 25 ms.

Ban đầu T = 10 ms, N = 2, xử lý 3 ms, đầu ra 2 ms.

a) Tính R_max và kết luận đạt hay không. (1,0 điểm)
b) Tìm T lớn nhất khi N = 2. Sau đó tìm T lớn nhất khi N = 3. (1,5 điểm)
c) Nêu một ca thử biên: sự kiện đến ngay sau mốc lấy mẫu, và kết quả kỳ vọng. Nêu ca thứ hai: sự kiện bị nhiễu làm một mẫu đầu không khớp. Hệ sẽ phản hồi lúc nào? (1,5 điểm)
d) Nếu sự kiện chỉ kéo dài 4 ms và chu kỳ lấy mẫu là 10 ms, có thể bỏ lỡ sự kiện không? Đề xuất một thay đổi thiết kế để không bỏ lỡ. (1,0 điểm)

### Câu T2 (5 điểm): Bảo đảm hạn của bộ đệm cảm biến khi thẻ nhớ bận

Cảm biến SPI lấy 500 mẫu/s, mỗi mẫu 2 byte, đưa vào FIFO 512 byte ban đầu rỗng. Thẻ nhớ có thể bận. Yêu cầu: không được mất mẫu khi thẻ bận.

a) Vẽ sơ đồ khối từ cảm biến đến thẻ nhớ, nêu vị trí FIFO và giao tiếp ở mỗi nối. (1,0 điểm)
b) Tính tốc độ ghi vào FIFO (byte/s) và thời gian tối đa thẻ có thể bận mà không mất mẫu, khi FIFO ban đầu rỗng. (1,5 điểm)
c) Nếu thẻ bận 600 ms, có bao nhiêu byte bị mất? Yêu cầu "không mất mẫu" có đạt không? (1,5 điểm)
d) Đề xuất hai ca thử sát biên đầy FIFO và nêu kết quả kỳ vọng nếu hệ bỏ mẫu mới khi hết chỗ. (1,0 điểm)

---

## Phần III. Đáp án và cách chấm

### A. Đáp án trắc nghiệm

| Câu | Đáp án | Cách tính / lý do | Nguồn |
| --- | --- | --- | --- |
| 1 | B | q = 4,096/4096 = 1 mV; 3,3/0,001 = 3300 | Revision tr.4–5 |
| 2 | D | (30 − 190) mod 256 = 96 nhịp × 2 µs = 192 µs | Revision tr.6 |
| 3 | A | 125/500 = 25% | Revision tr.6 |
| 4 | C | ⌊1024/32⌋ = 32; 32 mod 8 = 0 | Revision tr.8 |
| 5 | C | 3 lần trượt trên 96 lần đọc → 93/96 = 96,875% | Revision tr.8–9 |
| 6 | B | 200 bit / 38400 ≈ 5,21 ms | Revision tr.10–11 |
| 7 | D | 4 byte × 9 xung = 36 / 400 kHz = 90 µs | Revision tr.10 |
| 8 | A | 4 byte × 8 = 32 xung / 2 MHz = 16 µs | Revision tr.10–11 |
| 9 | A | 8 × 3 + 5 + 2 = 31 ms | Revision tr.24 |
| 10 | C | 2T + 3 + 1 ≤ 30 → T ≤ 13 ms | Revision tr.24 |
| 11 | B | 240 / (9 − 1) = 30 s | Revision tr.20 |
| 12 | D | 45 s × 3 gói/s = 135 gói × 30 byte = 4050 byte | Revision tr.20 |
| 13 | A | 600 / 1,5 = 400 h | Revision tr.22 |
| 14 | B | (10 × 1 + 0,5 × 9)/10 = 1,45 mA | Revision tr.22 |
| 15 | C | 1,45 × 24 = 34,8 mAh | Revision tr.22 |
| 16 | D | 40 bit / 1200 ≈ 33,3 ms | Revision tr.10–11 |
| 17 | B | B chờ 7 µs rồi dùng 5 µs: 12 µs | Đề A câu 14 |
| 18 | A | Tải dưới 100% không tự bảo đảm đúng hạn | Revision tr.14 |
| 19 | C | 12 − 3 = 9 ms | Revision tr.14 |
| 20 | D | Độ lệch 0, 1, 1, 0 → lớn nhất 1 ms | Đề A câu 21 |
| 21 | A | max(5, 3, 2) = 5 ms | Revision tr.18–19 |
| 22 | B | 30 + 60/2 = 60 ms | Đề B câu 24 |
| 23 | C | CPOL và CPHA quyết định cạnh lấy mẫu | Đề A câu 15 |
| 24 | D | 36/48 = 75% | Đề B câu 15 |
| 25 | B | Vô hiệu hóa dòng cache cũ liên quan | Đề B câu 14 |
| 26 | A | Thứ tự khóa toàn cục | Đề B câu 19 |
| 27 | C | Watchdog vẫn được làm mới nên không thấy luồng chính treo | Đề A câu 27 |
| 28 | D | 3 × 5 × 80 = 1200 byte/s | Đề B câu 28 |
| 29 | A | Khởi động lại với bản cũ hoặc mới hợp lệ | Đề B câu 29 |
| 30 | B | FIFO: cũ nhất lấy trước | Đề A câu 18 |
| 31 | C | Cùng đầu vào, cùng bo mạch để cô lập thay đổi mã | Đề A câu 29 |
| 32 | D | 1 ms / 1 µs = 1000 nhịp | Revision tr.6 |
| 33 | A | Cờ đơn chỉ cho biết ít nhất một sự kiện đã xảy ra | Revision tr.16 |
| 34 | B | 20 − 7 = 13 ms | Revision tr.14 |
| 35 | C | 7 + 10 = 17 ms | Revision tr.14 |
| 36 | D | Latency = 7 ms; 7 + 2 × 5 = 17 ms | Revision tr.18 |
| 37 | B | Hard real-time: một lần trễ là chưa đạt | Đề A câu 30 |
| 38 | A | Mã 0 và 4095 (12 bit) | Revision tr.4–5 |
| 39 | C | 2 + 180/20 = 11 gói/s | Revision (mở rộng tr.20) |
| 40 | D | R_max = 30 ms ≤ 50 ms; dự phòng 50 − 30 = 20 ms | Revision tr.24 |

### B. Đáp án tự luận

**T1.**
a) R_max = T × N + T_xử lý + T_đầu ra = 10 × 2 + 3 + 2 = **25 ms** ≤ 25 ms → **đạt** (đúng biên).
b) N = 2: 2T + 5 ≤ 25 → T ≤ 10 ms → **T = 10 ms**.
N = 3: 3T + 5 ≤ 25 → T ≤ 6,67 → **T = 6 ms**. Như vậy việc tăng số mẫu xác nhận từ 2 lên 3 buộc phải giảm chu kỳ, hoặc hạn sẽ không đạt.
c) Ca 1: sự kiện đến ngay sau mốc lấy mẫu. Kỳ vọng đáp ứng gần R_max = 25 ms, đạt đúng biên. Ca 2: một mẫu đầu không khớp do nhiễu, hệ phải bắt đầu lại việc xác nhận, nên mất thêm chu kỳ và có thể vượt hạn. Kỳ vọng: phản hồi vượt 25 ms, đây là tình huống cần ghi nhận.
d) Chu kỳ 10 ms lớn hơn độ rộng 4 ms, nên có thể cả hai lần đọc đều thấy mức thấp và bỏ lỡ sự kiện. Đề xuất: dùng capture hoặc ngắt cạnh của phần cứng để không phụ thuộc vào thời điểm đọc, rồi vẫn xác nhận bằng N mẫu trong phần mềm.

**T2.**
a) Cảm biến SPI → MCU nhận mẫu → FIFO trong RAM → bộ ghi → thẻ nhớ. FIFO nằm sau MCU và trước thẻ, vì MCU tiếp tục nhận mẫu khi thẻ bận.
b) Tốc độ vào FIFO: 500 × 2 = **1000 byte/s**. Thời gian đầy: 512 / 1000 = **0,512 s = 512 ms**. Đó là thời gian tối đa thẻ có thể bận mà không mất mẫu.
c) Thẻ bận 600 ms: dữ liệu đến 1000 × 0,6 = 600 byte. Sau 512 ms FIFO đầy. 88 byte (tức 44 mẫu) bị bỏ. Yêu cầu không mất mẫu **không đạt**.
d) Ca 1: đưa đúng 256 mẫu (512 byte) khi thẻ bận. Kỳ vọng: FIFO đầy đúng, không mất mẫu. Ca 2: đưa mẫu thứ 257 khi chưa giải phóng. Kỳ vọng: mẫu 257 bị bỏ, 256 mẫu cũ giữ nguyên, có cờ overflow và số mẫu nhận/lưu để phát hiện lỗi.

Cách chấm: đúng công thức và đơn vị được điểm tối đa; T1b và T2c phải nêu được kết luận đạt hay không đạt.
