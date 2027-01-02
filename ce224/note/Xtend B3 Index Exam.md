# CE224 – Bộ vận dụng 1 (chuyên sâu về cận và bảo đảm hạn)

Nguồn duy nhất: Revision V5, đề tham khảo A, đề tham khảo B.
Thời gian: 90 phút · Trắc nghiệm 40 câu × 0,25 điểm = 10 điểm · Tự luận 2 câu lớn (tổng 10 điểm)
Không dùng tài liệu. Được dùng máy tính cầm tay.

---

## Phần I. Trắc nghiệm (40 câu)

**Câu 1.** ADC 10 bit, Vref = 5 V. Vin = 2,5 V thì mã ADC (lấy phần nguyên) là bao nhiêu?
A. 511
B. 256
C. 512
D. 1024

**Câu 2.** Timer 8 bit (M = 256), tick 1 µs. Lần chụp trước là 250, lần chụp sau là 5. Khoảng thời gian là bao nhiêu?
A. 11 µs
B. 245 µs
C. 255 µs
D. 256 µs

**Câu 3.** UART 8N1 truyền 16 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu?
A. 1,67 ms
B. 10 ms
C. 13,3 ms
D. 16,67 ms

**Câu 4.** Bản tin 16 byte ở câu 3 được gửi mỗi 200 ms. Tỷ lệ đường truyền bận là bao nhiêu?
A. 4,17%
B. 8,33%
C. 16,7%
D. 0,83%

**Câu 5.** Cache ánh xạ trực tiếp 8 dòng, mỗi khối 16 byte. Địa chỉ 200 thuộc dòng nào?
A. 4
B. 12
C. 8
D. 0

**Câu 6.** Cache ban đầu rỗng, khối 16 byte. Đọc tuần tự địa chỉ 0 đến 63. Tỷ lệ trúng là bao nhiêu?
A. 75%
B. 96%
C. 93,75%
D. 6,25%

**Câu 7.** Tác vụ A: C = 1 ms, T = 5 ms. Tác vụ B: C = 2 ms, T = 10 ms. Tổng tải CPU là bao nhiêu?
A. 20%
B. 40%
C. 60%
D. 30%

**Câu 8.** Tác vụ phát hành lúc 12 ms, deadline tương đối 8 ms. Deadline tuyệt đối là bao nhiêu?
A. 8 ms
B. 12 ms
C. 4 ms
D. 20 ms

**Câu 9.** Đọc cảm biến theo chu kỳ 10 ms, cần 2 mẫu liên tiếp để xác nhận, xử lý 2 ms, đầu ra 1 ms. Cận trên thời gian đáp ứng là bao nhiêu?
A. 23 ms
B. 21 ms
C. 20 ms
D. 25 ms

**Câu 10.** Pipeline 3 tầng mất 3, 4 và 2 ms. Kết quả thứ 3 hoàn tất lúc nào (tính từ lúc mẫu 1 vào, pipeline không bị nghẽn)?
A. 13 ms
B. 15 ms
C. 17 ms
D. 21 ms

**Câu 11.** Hàng đợi có 120 gói. Nút sinh 2 gói/s, mạng gửi được 6 gói/s. Thời gian để dọn hết hàng đợi là bao nhiêu?
A. 60 s
B. 20 s
C. 15 s
D. 30 s

**Câu 12.** Mạng mất 90 s, nút sinh 2 gói/s, mỗi gói 40 byte. Cần ít nhất bao nhiêu byte để lưu hết?
A. 3600 byte
B. 7200 byte
C. 1800 byte
D. 14400 byte

**Câu 13.** Pin lý tưởng 800 mAh, dòng trung bình 2 mA. Thời gian hoạt động lý tưởng là bao nhiêu?
A. 400 h
B. 1600 h
C. 40 h
D. 4 h

**Câu 14.** Chu kỳ 20 s: 4 mA trong 2 s, 0,2 mA trong 18 s. Dòng trung bình là bao nhiêu?
A. 0,4 mA
B. 4,2 mA
C. 0,58 mA
D. 2,3 mA

**Câu 15.** Thiết bị ở câu 14 cần hoạt động 30 ngày (720 h). Dung lượng pin tối thiểu (lý tưởng) là bao nhiêu?
A. 200 mAh
B. 500 mAh
C. 300 mAh
D. 418 mAh

**Câu 16.** I2C 100 kHz, gửi 3 byte (địa chỉ, thanh ghi, dữ liệu), mỗi byte có ACK. Bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu?
A. 135 µs
B. 270 µs
C. 90 µs
D. 30 µs

**Câu 17.** Bus phục vụ độc quyền A trong 12 µs, sau đó B trong 9 µs. B yêu cầu bus ngay khi A bắt đầu. Bỏ qua chi phí chuyển. B hoàn tất sau bao lâu?
A. 21 µs
B. 9 µs
C. 12 µs
D. 3 µs

**Câu 18.** SPI 16 bit mỗi chiều, song công, xung clock 1 MHz. Thời gian truyền là bao nhiêu?
A. 8 µs
B. 32 µs
C. 16 µs
D. 4 µs

**Câu 19.** Nhiều sự kiện có thể đến trước khi tác vụ chạy, và cần giữ thứ tự cùng dấu thời gian của từng sự kiện. Cấu trúc phù hợp nhất là:
A. Cờ đơn
B. Biến đếm
C. Ngắt
D. Hàng đợi

**Câu 20.** Hệ thống có tổng tải CPU định kỳ 90%. Kết luận nào đúng?
A. Đảm bảo mọi tác vụ đúng hạn vì tải dưới 100%
B. Không tự bảo đảm mọi tác vụ đúng hạn; cần kiểm tra lịch
C. Đảm bảo mọi tác vụ đúng hạn vì có nhiều tác vụ
D. Không bao giờ đảm bảo đúng hạn

**Câu 21.** Tác vụ bắt đầu lúc 0, 12, 21, 30 ms. So với lịch lý tưởng 0, 10, 20, 30 ms, độ lệch tuyệt đối lớn nhất là bao nhiêu?
A. 1 ms
B. 3 ms
C. 2 ms
D. 12 ms

<!-- NOTE - không tính tổng mà tìm max giữa các lần delay -->

**Câu 22.** Pipeline 3 tầng mất 2, 5 và 3 ms. Khoảng cách giữa hai kết quả liên tiếp khi pipeline đã đầy là bao nhiêu?
A. 5 ms
B. 10 ms
C. 3 ms
D. 2 ms

**Câu 23.** Chương trình có 30 ms tuần tự và 60 ms chia đều cho ba lõi. Bỏ qua chi phí phối hợp. Thời gian mới là bao nhiêu?
A. 30 ms
B. 60 ms
C. 90 ms
D. 50 ms

**Câu 24.** Một đường truyền chỉ cho phép hai đầu luân phiên phát trên cùng kênh. Đây là kiểu truyền nào?
A. Đơn công
B. Bán song công
C. Song công toàn phần
D. Phát quảng bá một chiều

**Câu 25.** CPU có cache không nhất quán với DMA. DMA vừa ghi xong vào RAM, dòng cache cũ vẫn hợp lệ. Cần làm gì trước khi CPU đọc?
A. Vô hiệu hóa dòng cache cũ liên quan
B. Đọc lại chính dòng cache cũ
C. Tắt ngắt rồi đọc ngay
D. Ghi số 0 vào vùng nhận

**Câu 26.** Máy có ba trạng thái X, Y, Z. Mỗi xung chuyển X → Y → Z → X. Bắt đầu ở Y, sau 5 xung máy ở trạng thái nào?
A. Y
B. Z
C. X
D. Không xác định

**Câu 27.** Tác vụ A phát hành lúc 0, cần 4 ms CPU, deadline tương đối 6 ms. Tác vụ B ưu tiên cao hơn phát hành lúc 2 ms, cần 3 ms. A hoàn tất lúc 7 ms. Kết luận nào đúng?
A. Đúng hạn
B. Trễ 2 ms
C. Trễ 3 ms
D. Trễ 1 ms

**Câu 28.** Để cận đáp ứng không vượt 50 ms, với N = 2 mẫu, xử lý 4 ms và đầu ra 3 ms, chu kỳ lấy mẫu T lớn nhất (số nguyên) là bao nhiêu?
A. 25 ms
B. 21 ms
C. 22 ms
D. 43 ms

**Câu 29.** Timer tick 0,5 µs, mức cao kéo dài 300 nhịp. Thời gian mức cao là bao nhiêu?
A. 600 µs
B. 75 µs
C. 150 µs
D. 300 µs

**Câu 30.** Để kiểm tra cận trễ lớn nhất của hệ lấy mẫu định kỳ, ca thử nên làm gì?
A. Đặt sự kiện ngay sau mốc lấy mẫu
B. Đặt sự kiện ngẫu nhiên
C. Đặt sự kiện ngay trước mốc đọc đầu tiên rồi dừng thử
D. Bỏ qua ca thử này

**Câu 31.** Yêu cầu nào có thể xác minh trực tiếp bằng phép đo?
A. Hệ thống phải rất nhanh
B. Thiết bị nên ít hao pin
C. Phần mềm phải dễ dùng
D. Với tải 50 gói/s, 95% phản hồi ≤ 20 ms trong 1 giờ

**Câu 32.** Nút IoT mất mạng 90 s, sinh 2 bản ghi/s. Cần ít nhất bao nhiêu chỗ trống để lưu hết?
A. 90
B. 180
C. 45
D. 360

**Câu 33.** Hàng đợi FIFO. Phần tử nào được lấy ra tiếp theo?
A. Phần tử vào sớm nhất
B. Phần tử vào muộn nhất
C. Phần tử ngẫu nhiên
D. Phần tử cuối hàng

**Câu 34.** Chu kỳ tín hiệu 1250 µs. Tần số là bao nhiêu?
A. 8 kHz
B. 80 Hz
C. 800 Hz
D. 1,25 kHz

**Câu 35.** Chu kỳ 1 ms, duty 20%. Thời gian mức cao là bao nhiêu?
A. 20 µs
B. 2 ms
C. 800 µs
D. 200 µs

**Câu 36.** DMA đang ghi vào một vùng nhớ, CPU cần xử lý khối dữ liệu trước đó. Cách tổ chức tốt nhất là:
A. Đọc vùng đang ghi từ cuối lên
B. Dùng hai vùng và đổi vai khi DMA hoàn tất
C. Cho CPU xóa vùng DMA đang dùng
D. Bỏ tín hiệu hoàn tất

**Câu 37.** Truyền 24 byte UART 8N1 ở 115200 bit/s. Thời gian truyền là bao nhiêu?
A. 0,21 ms
B. 20,8 ms
C. 2,08 ms
D. 4,17 ms

**Câu 38.** Trong pipeline, nhịp kết quả liên tiếp được quyết định bởi:
A. Tầng chậm nhất
B. Tầng nhanh nhất
C. Tổng thời gian các tầng
D. Không tầng nào

**Câu 39.** Bộ nhận phát hiện CRC sai. Kết luận nào có cơ sở nhất?
A. Dữ liệu chắc chắn được mã hóa
B. Biết chính xác bit bị lỗi
C. CRC có thể sửa mọi lỗi
D. Khung không vượt qua kiểm tra toàn vẹn

**Câu 40.** Để cô lập ảnh hưởng của thay đổi mã khi so sánh hai phiên bản, cách đúng là:
A. Đổi phần cứng
B. Phát lại cùng chuỗi đầu vào trên cùng bo mạch
C. Đổi cảm biến
D. Đổi tải

---

## Phần II. Tự luận lớn (10 điểm, hai câu)

### Câu T1 (5 điểm): Cận đáp ứng của chuỗi cảm biến có lấy mẫu định kỳ

Cảm biến xuất điện áp 0–2,5 V. Tín hiệu đi qua ADC 10 bit, Vref = 3,3 V. Hệ lấy mẫu định kỳ mỗi T = 20 ms, cần 2 mẫu liên tiếp cùng mức để xác nhận sự kiện. Xử lý mất 4 ms, đầu ra (bật đèn) mất 3 ms. Hạn tương đối D = 50 ms.

a) Tính bước lượng tử q và mã ADC khi Vin = 2,5 V. (1,0 điểm)
b) Viết công thức cận trên thời gian đáp ứng R_max, tính R_max với T = 20 ms và kết luận đạt hay không. (1,5 điểm)
c) Tìm chu kỳ lấy mẫu T lớn nhất (số nguyên ms) để vẫn đạt hạn. Nêu rõ trường hợp biên: sự kiện đến ngay sau một mốc lấy mẫu. (1,5 điểm)
d) Nếu yêu cầu xác nhận tăng lên 3 mẫu liên tiếp, T tối đa còn bao nhiêu? (1,0 điểm)

### Câu T2 (5 điểm): Mất mạng, bộ đệm và bảo đảm hạn trong trường hợp đặc biệt

Một nút IoT sinh 4 gói/s. Mỗi gói là bản tin 12 byte gửi qua UART 8N1 ở 9600 bit/s đến bộ chuyển tiếp. Bộ chuyển tiếp gửi lên mạng với tốc độ hữu ích 10 gói/s khi kết nối. Mạng mất đúng 60 s rồi kết nối lại. Các gói được gửi theo thứ tự đến trước gửi trước. Yêu cầu: mỗi gói phải đến được máy chủ trong vòng 50 s kể từ lúc được sinh ra.

a) Tính thời gian truyền UART một bản tin và tỷ lệ UART bận khi nút sinh 4 gói/s. (1,0 điểm)
b) Tính số gói tồn đọng khi mạng kết nối lại và dung lượng byte cần để lưu (12 byte mỗi gói). (1,0 điểm)
c) Tính thời gian dọn hết tồn đọng kể từ lúc kết nối lại. (1,0 điểm)
d) Gói đầu tiên sinh ra lúc mạng bắt đầu mất có độ trễ đến máy chủ là bao nhiêu? Yêu cầu 50 s có đạt không? Nêu nguyên nhân và một hướng thiết kế hợp lý, vì tăng tốc mạng không đủ. (2,0 điểm)

---

## Phần III. Đáp án và cách chấm

### A. Đáp án trắc nghiệm

| Câu | Đáp án | Cách tính / lý do | Nguồn |
| --- | --- | --- | --- |
| 1 | C | q = 5/1024; 2,5/q = 512 | Revision tr.4–5 |
| 2 | A | (5 − 250) mod 256 = 11 nhịp × 1 µs | Revision tr.6 |
| 3 | D | 160 bit / 9600 ≈ 16,67 ms | Revision tr.10–11 |
| 4 | B | 16,67 / 200 ≈ 8,33% | Revision tr.10 |
| 5 | A | ⌊200/16⌋ = 12; 12 mod 8 = 4 | Revision tr.8 |
| 6 | C | 4 lần trượt trên 64 lần đọc → 60/64 = 93,75% | Revision tr.8–9 |
| 7 | B | 1/5 + 2/10 = 0,4 | Revision tr.14 |
| 8 | D | 12 + 8 = 20 ms | Revision tr.14 |
| 9 | A | 10 × 2 + 2 + 1 = 23 ms | Revision tr.24 |
| 10 | C | Latency = 9 ms; 9 + 2 × 4 = 17 ms | Revision tr.18 |
| 11 | D | 120 / (6 − 2) = 30 s | Revision tr.20 |
| 12 | B | 90 s × 2 gói/s × 40 byte = 7200 byte | Revision tr.20 |
| 13 | A | 800 / 2 = 400 h | Revision tr.22 |
| 14 | C | (4 × 2 + 0,2 × 18)/20 = 0,58 mA | Revision tr.22 |
| 15 | D | 0,58 × 720 ≈ 418 mAh | Revision tr.22 |
| 16 | B | 27 xung / 100 kHz = 270 µs | Revision tr.10 |
| 17 | A | B chờ 12 µs rồi dùng 9 µs: 21 µs | Đề A câu 14 |
| 18 | C | 16 xung / 1 MHz = 16 µs | Revision tr.10–11 |
| 19 | D | Hàng đợi giữ từng sự kiện và thứ tự | Revision tr.16–17 |
| 20 | B | Tải dưới 100% không tự bảo đảm đúng hạn | Revision tr.14 |
| 21 | C | Độ lệch: 0, 2, 1, 0 → lớn nhất 2 ms | Đề A câu 21 |
| 22 | A | max(2, 5, 3) = 5 ms | Revision tr.18–19 |
| 23 | D | 30 + 60/3 = 50 ms | Đề B câu 24 |
| 24 | B | Luân phiên phát trên một kênh: bán song công | Đề B câu 12 |
| 25 | A | Vô hiệu hóa dòng cache cũ trước khi đọc | Đề B câu 14 |
| 26 | C | 5 bước: Z, X, Y, Z, X | Đề B câu 16 |
| 27 | D | R = 7 ms; trễ = 7 − 6 = 1 ms | Revision tr.14 |
| 28 | B | (50 − 7)/2 = 21,5 → 21 ms | Revision tr.24 |
| 29 | C | 300 × 0,5 µs = 150 µs | Revision tr.6 |
| 30 | A | Đặt sự kiện ngay sau mốc lấy mẫu | Revision tr.24 |
| 31 | D | Có tải, tỷ lệ và ngưỡng đo được | Đề B câu 30 |
| 32 | B | 90 × 2 = 180 bản ghi | Đề A câu 25 |
| 33 | A | FIFO lấy phần tử vào sớm nhất | Đề A câu 18 |
| 34 | C | f = 1/1250 µs = 800 Hz | Revision tr.6 |
| 35 | D | 0,2 × 1 ms = 200 µs | Revision tr.6 |
| 36 | B | Hai vùng đệm, đổi vai khi hoàn tất | Đề A câu 12 |
| 37 | C | 240 bit / 115200 ≈ 2,08 ms | Revision tr.10–11 |
| 38 | A | Tầng chậm nhất quyết định nhịp ra | Revision tr.18 |
| 39 | D | CRC sai chỉ báo khung không hợp lệ | Đề A câu 13 |
| 40 | B | Phát lại cùng đầu vào trên cùng phần cứng | Đề A câu 29 |

### B. Đáp án tự luận

**T1.**
a) q = 3,3 / 1024 ≈ 3,223 mV. Với 2,5 V: 2,5 / 0,0032227 ≈ 775,7 → **mã 775**.
b) R_max ≈ T × N + T_xử lý + T_đầu ra = 20 × 2 + 4 + 3 = **47 ms** ≤ 50 ms → **đạt**. Giả thiết: sự kiện đến ngay sau một lần đọc, nên phải chờ thêm một chu kỳ cho mỗi mẫu xác nhận.
c) 2T + 7 ≤ 50 → T ≤ 21,5 → **T = 21 ms** (2 × 21 + 7 = 49 ms). Ca biên: sự kiện đến ngay sau mốc lấy mẫu, cộng hai chu kỳ xác nhận, xử lý và đầu ra, tổng 49 ms.
d) 3T + 7 ≤ 50 → T ≤ 14,33 → **T = 14 ms** (3 × 14 + 7 = 49 ms).

**T2.**
a) Một bản tin: 12 × 10 = 120 bit; 120 / 9600 = **12,5 ms**. Nút sinh 4 gói/s nên UART bận 4 × 12,5 = 50 ms mỗi giây, tức **5%**.
b) Mất 60 s, sinh 4 gói/s → **240 gói**. Dung lượng: 240 × 12 = **2880 byte**.
c) Sau khi kết nối, gửi 10 gói/s trong khi vẫn sinh 4 gói/s. Thời gian dọn: 240 / (10 − 4) = **40 s**.
d) Gói đầu tiên sinh ra lúc mạng bắt đầu mất phải chờ đúng 60 s trong lúc mạng mất, nên độ trễ tối thiểu là **60 s** (chưa kể thời gian gửi). Vì 60 > 50 nên **không đạt**. Không có tốc độ gửi nào khắc phục được, vì gói này không thể đến máy chủ khi mạng còn mất. Hướng thiết kế hợp lý: kênh dự phòng để giảm thời gian mất mạng hệ phải chịu; hoặc định nghĩa lại hạn tính từ lúc mạng khôi phục; hoặc chấp nhận vi phạm có kiểm soát và ghi nhận số gói trễ.

Cách chấm: đúng công thức và đơn vị được điểm tối đa; T2d phải nêu được nguyên nhân không đạt hạn không phụ thuộc tốc độ gửi.
