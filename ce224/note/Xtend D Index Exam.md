# CE224 – Bộ chuyên dụng tự luận (15 câu)

Cấu trúc: mỗi câu có 4 ý: (a) vẽ sơ đồ, (b) tính toán thứ nhất, (c) tính toán thứ hai, (d) đề xuất.
Phân bổ:

- Nhóm R (regression, 4 câu): cùng một cách tính (UART: thời gian khung và tỷ lệ bận), thay số để ôn lặp.
- Nhóm V (vận dụng, 6 câu): mỗi chủ đề ADC, TIM, Cache, SPI, I2C, FSM một câu.
- Nhóm C (vận dụng cao, 5 câu): cận đáp ứng, lập lịch, thời gian đáp ứng, thông lượng, tranh chấp ngắt.

Nguồn: Revision V5, đề A, đề B. Thời gian đề nghị: 90 phút. Không dùng tài liệu; được dùng máy tính cầm tay.

---

## Nhóm R – Regression (UART: thời gian khung và tỷ lệ bận)

### Câu R1

Nút đo gửi bản tin 12 byte qua UART 8N1 ở 9600 bit/s đến bộ hiển thị, mỗi 250 ms.
a) Vẽ sơ đồ khối từ cảm biến đến bộ hiển thị, ghi giao thức ở mỗi nối.
b) Tính thời gian truyền một bản tin (bỏ qua phụ phí).
c) Tính tỷ lệ đường truyền bận.
d) Đề xuất một cách giảm tỷ lệ bận mà không mất dữ liệu.

### Câu R2

Nút đo gửi bản tin 20 byte qua UART 8N1 ở 19200 bit/s, mỗi 400 ms.
a) Vẽ sơ đồ khối từ cảm biến đến bộ hiển thị, ghi giao thức ở mỗi nối.
b) Tính thời gian truyền một bản tin.
c) Tính tỷ lệ đường truyền bận.
d) Đề xuất cách kiểm tra bản tin không bị gửi chồng lên bản tin kế tiếp.

### Câu R3

Nút đo gửi bản tin 30 byte qua UART 8N1 ở 115200 bit/s, mỗi 50 ms.
a) Vẽ sơ đồ khối từ cảm biến đến bộ hiển thị, ghi giao thức ở mỗi nối.
b) Tính thời gian truyền một bản tin.
c) Tính tỷ lệ đường truyền bận.
d) Đề xuất cách bảo đảm hạn nếu bản tin phải hoàn tất trong 30 ms.

### Câu R4

Nút đo gửi bản tin 8 byte qua UART 8N1 ở 4800 bit/s, mỗi 100 ms.
a) Vẽ sơ đồ khối từ cảm biến đến bộ hiển thị, ghi giao thức ở mỗi nối.
b) Tính thời gian truyền một bản tin.
c) Tính số bản tin tối đa truyền được trong 1 giây và tỷ lệ bận.
d) Đề xuất cách gom nhiều giá trị vào một bản tin để giảm tải đường truyền.

---

## Nhóm V – Vận dụng (mỗi chủ đề một câu)

### Câu V1 (ADC)

Cảm biến áp suất xuất 0–3,3 V. ADC 12 bit, Vref = 3,3 V. Mỗi mẫu lưu 2 byte, ghi 1000 mẫu.
a) Vẽ sơ đồ khối từ cảm biến đến bộ nhớ.
b) Tính bước lượng tử q và mã ADC khi Vin = 1,8 V.
c) Tính tổng dung lượng 1000 mẫu.
d) Đề xuất cách kiểm tra mã ADC ở hai đầu dải đo.

### Câu V2 (TIM)

Timer 8 bit (M = 256), tick 2 µs, đo PWM. Các lần chụp: cạnh lên tại 230, cạnh xuống tại 10, cạnh lên tiếp theo tại 70. Có một lần tràn giữa các lần chụp.
a) Vẽ sơ đồ khối đo PWM từ chân đầu vào đến phần mềm, ghi các lần chụp.
b) Tính thời gian mức cao và chu kỳ (dùng hiệu modulo).
c) Tính tần số và duty cycle.
d) Đề xuất một ca kiểm thử để xác nhận tính modulo khi có tràn.

### Câu V3 (Cache)

Cache ánh xạ trực tiếp 8 dòng, mỗi khối 16 byte, ban đầu rỗng. Chuỗi địa chỉ đọc: 0, 16, 0, 128, 0, 128.
a) Vẽ sơ đồ ánh xạ khối bộ nhớ vào dòng cache.
b) Tính số lần trượt và tỷ lệ trúng.
c) Tính AMAT, với hit cost 2 chu kỳ và miss cost 20 chu kỳ, theo công thức hit + miss rate × miss cost.
d) Đề xuất cách thay đổi truy cập để giảm trượt trong chuỗi này.

### Câu V4 (SPI)

Ba thiết bị SPI dùng chung SCLK và MOSI, mỗi thiết bị có CS riêng. Mỗi lần giao dịch truyền 4 byte song công ở 2 MHz. Ba giao dịch được thực hiện tuần tự.
a) Vẽ sơ đồ kết nối bộ điều khiển với ba thiết bị, ghi đường SCLK, MOSI, MISO, CS.
b) Tính số đường CS cần và thời gian một giao dịch.
c) Tính tổng thời gian cho ba giao dịch tuần tự.
d) Đề xuất cách kiểm tra cạnh lấy mẫu nếu dữ liệu nhận bị lệch bit.

### Câu V5 (I2C)

Đọc 2 byte dữ liệu từ thiết bị I2C ở 100 kHz. Trình tự: địa chỉ ghi, byte thanh ghi, địa chỉ đọc, 2 byte dữ liệu. Mỗi byte có ACK. Bỏ qua START/STOP.
a) Vẽ sơ đồ trình tự các byte trên bus, ghi ACK sau mỗi byte.
b) Tính tổng số xung SCL và thời gian giao dịch.
c) Tính tỷ lệ byte hữu ích trong giao dịch.
d) Đề xuất cách xử lý khi nhận NACK ở byte thanh ghi.

### Câu V6 (FSM)

Máy trạng thái có ba trạng thái: Chờ, Chạy, Dừng. Sự kiện: Start (Chờ → Chạy), Stop (Chạy → Dừng), Reset (Dừng → Chờ). Các sự kiện không có cung thì giữ nguyên trạng thái. Chuỗi sự kiện: Start, Start, Stop, Reset, Stop.
a) Vẽ sơ đồ trạng thái và các cung chuyển.
b) Tính số ô của bảng chuyển trạng thái và liệt kê trạng thái sau từng sự kiện.
c) Cho biết trạng thái cuối cùng và số lần có chuyển trạng thái thật.
d) Đề xuất cách xử lý sự kiện không hợp lệ và cách kiểm tra bằng chuỗi sự kiện.

---

## Nhóm C – Vận dụng cao (cận, lập lịch, đáp ứng, thông lượng, tranh chấp ngắt)

### Câu C1 (Cận đáp ứng)

Hệ đọc một chân cảm biến mỗi T ms. Cần 2 mẫu liên tiếp cùng mức để xác nhận. Xử lý mất 4 ms, đầu ra mất 2 ms. Hạn D = 40 ms. Ban đầu T = 12 ms.
a) Vẽ sơ đồ chuỗi đáp ứng từ sự kiện đến đầu ra, ghi mốc thời gian.
b) Tính cận trên R_max với T = 12 ms và kết luận đạt hay không.
c) Tìm T lớn nhất khi N = 2 và T lớn nhất khi N = 3.
d) Nếu sự kiện chỉ kéo dài 5 ms và T = 12 ms, nêu rủi ro bỏ lỡ và đề xuất cải thiện.

### Câu C2 (Lập lịch – ưu tiên cố định, chiếm quyền)

Tác vụ L (ưu tiên thấp) phát hành lúc 0, cần 5 ms CPU, deadline tương đối 6 ms. Tác vụ H (ưu tiên cao) phát hành lúc 3 ms, cần 2 ms CPU. Một lõi, hệ chiếm quyền.
a) Vẽ biểu đồ Gantt cho 0–8 ms, ghi thời điểm phát hành và deadline.
b) Tính thời điểm L hoàn tất và thời gian đáp ứng R_L.
c) Tính trễ so với deadline và tải CPU trong khoảng 0–8 ms.
d) Đề xuất cách đổi ưu tiên hoặc tách tác vụ để L đạt hạn.

### Câu C3 (Thời gian đáp ứng với ngắt)

Tác vụ phát hành lúc 40 ms, deadline tương đối 12 ms, cần 6 ms CPU. Trong lúc chạy, bị một ISR chiếm CPU 3 ms.
a) Vẽ sơ đồ thời gian: phát hành, bị ngắt, hoàn tất, deadline.
b) Tính thời điểm hoàn tất và thời gian đáp ứng R.
c) Tính thời gian dư (slack) và thời gian ngắt tối đa còn chịu được để vẫn đạt hạn.
d) Đề xuất cách giảm thời gian ISR trong tác vụ này.

### Câu C4 (Thông lượng pipeline)

Pipeline 4 tầng mất 3, 6, 2 và 4 ms, không bị nghẽn do tài nguyên dùng chung.
a) Vẽ sơ đồ pipeline và biểu đồ thời gian cho 3 mẫu đầu.
b) Tính latency (mẫu đầu tiên) và khoảng cách giữa các kết quả khi pipeline đã đầy.
c) Tính thời điểm kết quả thứ 10 hoàn tất và thông lượng (kết quả/ms) khi pipeline đầy.
d) Nếu tầng 6 ms được nhân đôi để chạy song song hai bản, nêu tầng nào trở thành nút thắt và khoảng ra mới.

### Câu C5 (Tranh chấp ngắt và biến dùng chung)

Biến đếm dùng chung dem. Tác vụ chính cập nhật dem bằng đọc–sửa–ghi. ISR cũng tăng dem và có thể chen vào giữa đọc và ghi của tác vụ. Trong 2000 lần cập nhật của tác vụ chính, có 37 lần bị ISR chen vào đúng khoảng đọc–ghi, mỗi lần làm mất một lần tăng. ISR chạy 200 lần/s, mỗi lần 30 µs.
a) Vẽ sơ đồ chuỗi đọc–sửa–ghi của tác vụ và điểm ISR chen vào, cho trường hợp dem = 5.
b) Tính giá trị cuối của dem (giả sử cả tác vụ và ISR đều tăng đúng số lần, trừ các lần mất).
c) Tính tỷ lệ CPU bị ISR chiếm trong 1 giây.
d) Đề xuất hai cách bảo vệ dem (ví dụ: thao tác nguyên tử hoặc khóa) và nêu chi phí của mỗi cách.

---

## Phần đáp án và cách tính

### Nhóm R

**R1.** (b) 12 × 10 = 120 bit; 120 / 9600 = **12,5 ms**. (c) 12,5 / 250 = **5%**. (d) Gộp nhiều giá trị vào một bản tin, hoặc tăng tốc độ baud nếu thiết bị cho phép. Nguồn: Revision tr.10–11.

**R2.** (b) 20 × 10 = 200 bit; 200 / 19200 = **10,42 ms**. (c) 10,42 / 400 ≈ **2,6%**. (d) Kiểm tra thời gian truyền nhỏ hơn chu kỳ gửi; đặt bộ đệm để tránh chồng bản tin.

**R3.** (b) 30 × 10 = 300 bit; 300 / 115200 ≈ **2,60 ms**. (c) 2,60 / 50 ≈ **5,2%**. (d) Bản tin 2,6 ms ≪ 30 ms nên hạn đạt; cần kiểm tra cả độ trễ hàng đợi nếu nhiều bản tin đến cùng lúc.

**R4.** (b) 8 × 10 = 80 bit; 80 / 4800 ≈ **16,67 ms**. (c) 1000 / 16,67 ≈ **60 bản tin/s** nếu gửi liên tục; trong chu kỳ 100 ms, bận = 16,67 / 100 ≈ **16,7%**. (d) Gom 4 giá trị vào một khung 32 byte giảm số lần phải trả chi phí khung (khung = 10 bit/byte).

### Nhóm V

**V1.** (b) q = 3,3 / 4096 ≈ 0,8057 mV; mã = 1,8 / 0,0008057 ≈ 2234,1 → **2234**. (c) 1000 × 2 = **2000 byte**. (d) Kiểm tra 0 V (mã 0) và 3,3 V (mã 4095); ghi đúng số bước với đơn vị.

**V2.** (b) Mức cao: (10 − 230) mod 256 = 36 nhịp → 36 × 2 µs = **72 µs**. Chu kỳ: (70 − 230) mod 256 = 96 nhịp → **192 µs**. (c) f = 1/192 µs ≈ **5,21 kHz**; D = 72/192 = **37,5%**. (d) Ca có tràn: đặt cạnh lên ngay trước và sau mốc 255→0, kết quả phải vẫn cho 36 và 96 nhịp.

**V3.** Khối: 0 → block 0, dòng 0; 16 → block 1, dòng 1; 128 → block 8, dòng 0.
(b) Lần đọc: 0 trượt; 16 trượt; 0 trúng; 128 trượt (thay block 0); 0 trượt (thay block 8); 128 trượt. Tổng **5 trượt, 1 trúng**, tỷ lệ trúng **1/6 ≈ 16,7%**.
(c) AMAT = 2 + (5/6) × 20 = 2 + 16,67 = **18,67 chu kỳ** (theo công thức hit + miss rate × miss cost).
(d) Đổi thứ tự hoặc dùng cache nhiều way để hai block cùng ánh xạ vào dòng 0 không loại nhau.

**V4.** (b) Cần **3 đường CS** (SCLK, MOSI, MISO dùng chung). Một giao dịch: 4 × 8 = 32 xung; 32 / 2 MHz = **16 µs**. (c) 3 × 16 = **48 µs**. (d) Kiểm tra CPOL và CPHA của từng thiết bị, vì cạnh lấy mẫu lệch gây lỗi bit.

**V5.** (b) 4 byte trong trình tự (địa chỉ ghi, thanh ghi, địa chỉ đọc, dữ liệu) + 2 byte dữ liệu = 5 byte × 9 xung = **45 xung**; 45 / 100 kHz = **450 µs**. (c) Byte hữu ích 2 trong 5 byte = **40%**. (d) Khi NACK ở byte thanh ghi: dừng giao dịch, gửi STOP, thử lại có giới hạn số lần và ghi nhận lỗi.

**V6.** (b) Bảng chuyển: 3 trạng thái × 3 sự kiện = **9 ô**. Sau các sự kiện: Start → Chạy; Start → Chạy (không chuyển); Stop → Dừng; Reset → Chờ; Stop → Chờ (không chuyển). (c) Trạng thái cuối: **Chờ**; số lần chuyển thật: **3**. (d) Sự kiện không có cung giữ nguyên trạng thái và ghi log; kiểm thử bằng chuỗi sự kiện bao phủ mọi ô bảng.

### Nhóm C

**C1.** (a) Sự kiện (t=0) → lấy mẫu 1 → lấy mẫu 2 → xử lý → đầu ra. (b) R_max = 12 × 2 + 4 + 2 = **30 ms** ≤ 40 ms → **đạt**. (c) N = 2: 2T + 6 ≤ 40 → **T ≤ 17 ms**. N = 3: 3T + 6 ≤ 40 → **T ≤ 11 ms**. (d) Sự kiện 5 ms ngắn hơn chu kỳ 12 ms nên có thể bị bỏ lỡ; đề xuất dùng ngắt cạnh hoặc bộ chụp phần cứng.

**C2.** (a) L chạy 0–3; H chạy 3–5 (chiếm quyền); L chạy 5–7. (b) L hoàn tất lúc **7 ms**; R_L = 7 − 0 = **7 ms**. (c) Deadline 6 ms nên trễ **1 ms**. Tải 0–8 ms: CPU bận 0–7 (7 ms), rảnh 7–8 → **7/8 = 87,5%**. (d) Cho L ưu tiên cao hơn hoặc tách H sang lõi khác; khi đó L hoàn tất lúc 5 ms ≤ 6 ms, đạt.

**C3.** (a) Phát hành 40; chạy 40–43; ISR 43–46; chạy 46–49; hoàn tất 49; deadline 52. (b) Hoàn tất lúc **49 ms**, R = 49 − 40 = **9 ms**. (c) Slack = 12 − 9 = **3 ms**. Thời gian ngắt tối đa còn chịu được = 12 − 6 = **6 ms**. (d) Đưa phần xử lý dài của ISR sang tác vụ, ISR chỉ xác nhận và đánh dấu sự kiện.

**C4.** (b) Latency = 3 + 6 + 2 + 4 = **15 ms**; khoảng ra khi đầy = max(3, 6, 2, 4) = **6 ms**. (c) Kết quả thứ 10: 15 + 9 × 6 = **69 ms**; thông lượng khi đầy = 1/6 kết quả/ms ≈ **0,167 kết quả/ms**. (d) Tầng 4 ms trở thành nút thắt; khoảng ra mới = max(3, 3, 2, 4) = **4 ms**.

**C5.** (a) Tác vụ: đọc dem = 5 → tính 6 → ghi 6. ISR chen giữa: đọc 5 → tính 6 → ghi 6; tác vụ ghi 6 sau khi ISR đã ghi 6, nên mất một lần tăng. (b) Tổng lần cập nhật 2000 (tác vụ), mất 37 lần → giá trị cuối **1963** (theo giả thiết mỗi lần chen mất một lần tăng). (c) ISR chiếm: 200 × 30 µs = 6000 µs = **6 ms/s = 0,6%** CPU. (d) Đặt thao tác tăng thành nguyên tử (lệnh atomic) hoặc bọc đọc–sửa–ghi trong khóa; chi phí: lệnh atomic gần như không đáng kể, khóa tốn thời gian chờ và có nguy cơ bế tắc nếu nhiều khóa.

---

Cách chấm: mỗi ý (a)–(d) có thể đạt điểm độc lập. Sơ đồ phải ghi được các mốc thời gian hoặc giao thức. Tính toán phải ghi công thức, đơn vị và kết quả. Đề xuất phải nêu được lý do và tác động.
