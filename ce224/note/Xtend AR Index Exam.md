# CE224 · Câu hỏi tự luyện và đáp số

Nguồn: Tài liệu ôn tập chi tiết V5, mục "Tự luyện" của từng chuyên đề và trang "Đáp số tự luyện" (Phần 1 và Phần 2).

## Chuyên đề 1 · Từ yêu cầu đến sơ đồ khối

Nếu cảm biến xuất 0–5 V và bộ chia lý tưởng có tỷ lệ 0.6, dải ADC còn 0–3 V. Nêu thêm hai điều kiện phần cứng phải kiểm tra trước khi nối.

## Chuyên đề 2 · ADC, mã số và dung lượng lưu

ADC 12 bit, Vref = 3.072 V: tính q, số bước ứng với 3 mV và bộ nhớ cho 1200 mẫu 16 bit.

## Chuyên đề 3 · Timer, chu kỳ, duty và tràn

Timer 2 MHz: chu kỳ 800 nhịp, mức cao 300 nhịp. Tính T, f và D; giải thích vì sao không cần giả định giá trị đếm bắt đầu bằng 0.

## Chuyên đề 4 · Cache ánh xạ trực tiếp

Với cùng cache bắt đầu rỗng, truy cập 14, 15, 16, 17, 14. Đánh dấu từng khối và dòng; giải thích vì sao lượt cuối trúng.

## Chuyên đề 5 · Giao tiếp và thời gian truyền

I2C gửi một byte địa chỉ, một byte chọn thanh ghi và hai byte dữ liệu; mỗi byte có ACK. Ở 100 kHz, tính thời gian SCL, chưa cộng START/STOP.

## Chuyên đề 6 · Máy trạng thái và sự kiện

Thêm Hủy từ Đang chạy về Chờ, ưu tiên hơn Hết giờ. Sau Bắt đầu, cả Hủy và Hết giờ cùng đến; nêu trạng thái và đầu ra.

## Chuyên đề 7 · Lịch tác vụ, đáp ứng và hạn

Nếu B đến ở 3 ms và cần 2 ms CPU, còn các giả thiết khác giữ nguyên, A kết thúc lúc nào? Có đạt hạn 6 ms không?

## Chuyên đề 8 · Ngắt, tác vụ và dữ liệu chia sẻ

Ba sự kiện đến trước khi tác vụ chạy. So sánh cờ và hàng đợi ba chỗ trống; chọn cấu trúc nếu phải lưu dấu thời gian từng sự kiện.

## Chuyên đề 9 · Độ trễ và thông lượng

Nếu tầng xử lý giảm từ 6 ms xuống 3 ms, tầng nào giới hạn nhịp ra? Tính thời điểm có kết quả thứ 5.

## Chuyên đề 10 · Bộ đệm khi mạng gián đoạn

Có 240 gói tồn, muốn dọn hết trong 30 s trong khi vẫn sinh 3 gói/s. Tính tốc độ gửi tối thiểu theo gói/s và byte/s.

## Chuyên đề 11 · Dòng trung bình, pin và chu kỳ hoạt động

Giữ 1 s đo và 1 s gửi, tăng ngủ lên 18 s. Tính Iavg và số bản tin mỗi phút nếu mỗi chu kỳ gửi một bản.

## Chuyên đề 12 · Thiết kế để có thể kiểm thử

Tăng chu kỳ đọc lên 25 ms, còn 4 ms xử lý và 3 ms đầu ra. Cận trên là bao nhiêu? Chu kỳ nguyên lớn nhất để vẫn đạt hạn 50 ms là bao nhiêu?

## Bài tích hợp · Bộ đếm sản phẩm trên băng tải

### Đề bài

Đầu dò tạo xung mức cao 0.8 ms cho mỗi sản phẩm, tối đa 60 sản phẩm/s. MCU đọc GPIO mỗi 2 ms. Cứ 0.5 s, gửi số đếm của khoảng vừa qua trong bản tin 12 byte qua UART 8N1 ở 9600 bit/s. Bỏ qua phụ phí.

- a) GPIO đọc theo lịch 2 ms có bảo đảm đếm đủ xung 0.8 ms không? Vẽ một mốc đến minh họa.
- b) Vẽ hệ thay thế bằng bộ đếm phần cứng. Mô tả cách lấy số đếm mỗi 0.5 s mà không làm mất xung ở ranh giới.
- c) Nếu không quá 30 sản phẩm trong một khoảng, tìm số bit tối thiểu. Tính thời gian UART và phần trăm đường truyền bận.
- d) Đề xuất hai ca kiểm thử có thể phát hiện đếm thiếu hoặc gán nhầm khoảng.

### Giả thiết

- Số đếm phần cứng được chụp nguyên tử.
- Không có một vòng đếm đầy đủ giữa hai lần chụp.
- UART 8N1 chiếm 10 bit trên dây cho mỗi byte.

## Tự soát

Mục tự soát là checklist chung lặp lại ở mọi chuyên đề, nên không có câu hỏi riêng. Checklist gồm bốn việc: viết công thức trước khi thay số; ghi rõ đơn vị; kiểm tra trường hợp biên; nếu kết quả không hợp lý thì quay lại bước lập mô hình thay vì chỉ sửa số học.

Bảng dưới đây áp dụng checklist vào đáp số tự luyện để kiểm chứng:

| Chuyên đề | Đơn vị | Ca biên hoặc kiểm tra ngược | Kết luận |
| --- | --- | --- | --- |
| 1 | V | 5 V × 0.6 = 3 V, nằm trong 0–3.3 V; vẫn cần kiểm tra sai số | Đạt |
| 2 | V, mV | 4 bước × 0.75 mV = 3 mV; 1200 × 2 = 2400 byte | Đạt |
| 3 | µs, kHz, % | 300 + 500 = 800 nhịp; D = 150 / 400 = 37.5% | Đạt |
| 4 | khối, dòng | 14 và 15 cùng khối 0; 16 ở khối 1 nên không đẩy khối 0 | Đạt |
| 5 | clock, µs | 4 × 9 = 36 clock; 36 / 100 kHz = 360 µs | Đạt |
| 6 | trạng thái | Hủy ưu tiên hơn Hết giờ khi cùng đến | Đạt |
| 7 | ms | A 3 + 1 = 4 ms CPU; hoàn tất 6 ms, đúng hạn | Đạt |
| 8 | sự kiện | Ba sự kiện cần ba vị trí; cờ chỉ giữ một trạng thái | Đạt |
| 9 | ms | 2 + 3 + 4 = 9 ms; 9 + 4 × 4 = 25 ms | Đạt |
| 10 | gói/s, byte/s | (11 − 3) × 30 = 240 gói; tổng gửi 11 × 20 = 220 byte/s | Đạt |
| 11 | mA·s, mA | 57 / 20 = 2.85 mA; 3 chu kỳ/phút | Đạt |
| 12 | ms | 2 × 21 + 7 = 49 ≤ 50; 2 × 25 + 7 = 57 > 50 | Đạt |

## Đáp án

### Phần 1

Dải ADC nhận 0.2–2.8 V, nên không cần giảm áp trong ví dụ. Dải sau chia áp là 0–3 V; còn phải kiểm tra sai số điện trở, trở kháng nguồn và điện áp cực đại khi có sai lệch nguồn.

### Phần 2

`q = 3.072 / 4096 = 0.00075 V = 0.75 mV`

`3 mV / 0.75 mV = 4 bước`

`1200 × 2 = 2400 byte`

### Phần 3

`T = 800 × 0.5 µs = 400 µs; f = 1 / T = 2.5 kHz`

`Thời gian cao = 300 × 0.5 = 150 µs; D = 150 / 400 = 37.5%`

Lưu ý: đáp số gốc chỉ ghi phần số. Phần giải thích được suy ra từ công thức `ticks = (count₂ − count₁) mod M` trong chuyên đề này: chu kỳ và mức cao đều là hiệu modulo giữa hai mốc, nên giá trị đếm ban đầu được triệt tiêu.

### Phần 4

Trượt ở địa chỉ 14 và 16. Cả 14 và 15 thuộc khối 0 ở dòng 0; 16 và 17 thuộc khối 1 ở dòng 1. Khối 1 không thay khối 0, nên lượt cuối địa chỉ 14 trúng.

### Phần 5

Bốn byte, mỗi byte 8 bit cộng ACK: `4 × 9 = 36 clock`.

`36 / 100 kHz = 360 µs`; chưa tính START, STOP và kéo dài xung.

### Phần 6

Chờ → Bắt đầu → Đang chạy. Khi Hủy và Hết giờ cùng đến, Hủy ưu tiên nên máy về Chờ và đèn tắt.

### Phần 7

A chạy 0–3 ms, B chạy 3–5 ms, A chạy 5–6 ms. A kết thúc đúng hạn 6 ms.

### Phần 8

Cờ không phân biệt một hay ba sự kiện. Hàng đợi ba chỗ giữ được từng sự kiện và dấu thời gian theo thứ tự.

### Phần 9

Tầng gửi 4 ms là chậm nhất. Kết quả đầu ra ở `2 + 3 + 4 = 9 ms`; khoảng cách giữa các kết quả là 4 ms. Kết quả thứ 5 ở `9 + 4 × 4 = 25 ms`.

### Phần 10

Cần giảm backlog `240 / 30 = 8 gói/s` ngoài 3 gói/s mới, nên gửi ít nhất 11 gói/s. Với 20 byte/gói: 220 byte/s hữu ích.

### Phần 11

Điện lượng `= 12 + 36 + 0.5 × 18 = 57 mA·s` trong 20 s, nên `Iavg = 2.85 mA`. Chu kỳ 20 s cho 3 bản tin mỗi phút.

### Phần 12

Cận trên `= 2 × 25 + 7 = 57 ms`, nên không đạt hạn.

Để `2T + 7 ≤ 50` thì `T ≤ 21.5 ms`; chu kỳ nguyên lớn nhất là 21 ms.

### Phần Tích hợp

#### a) GPIO đọc 2 ms

Không bảo đảm. Ví dụ, xung bắt đầu ngay sau lần đọc ở 0 ms và kết thúc ở 0.8 ms. Lần đọc kế tiếp tại 2 ms thấy mức thấp; cả hai lần đọc đều bỏ qua xung.

**Kiểm chứng:** xung 0.8 ms nằm hoàn toàn giữa hai mốc đọc cách nhau 2 ms nên không được lấy mẫu; vì vậy lịch đọc GPIO không đủ.

#### b) Bộ đếm phần cứng

Dùng đường đầu dò → bộ đếm cạnh lên phần cứng → chụp số đếm theo timer mỗi 0.5 s → xử lý → UART. Chụp giá trị tích lũy nguyên tử; số đếm của khoảng là hiệu hai ảnh chụp theo modulo. Không xóa bộ đếm trong lúc tín hiệu đang đến.

**Kiểm chứng:** bộ đếm không bị reset nên không mất xung ở ranh giới; hiệu modulo cho đúng số đếm khi giả thiết "không có một vòng đầy đủ" được giữ.

#### c) Số bit và thời gian UART

Đếm 0–30 cần ⌈log₂(31)⌉ = 5 bit. UART truyền 12 × 10 = 120 bit; thời gian là 120 / 9600 = 0.0125 s = 12.5 ms. Tỷ lệ bận 12.5 / 500 = 0.025 = 2.5%.

**Kiểm chứng:** 2⁵ = 32 ≥ 31 nên 5 bit đủ; 2⁴ = 16 < 31 nên 4 bit không đủ. Đơn vị bit và bit/s đã được giữ nhất quán.

#### d) Ca kiểm thử

Ca 1: tạo 30 xung trong một khoảng; mong đợi số đếm 30. Ca 2: đặt hai xung ở hai phía của ranh giới 0.5 s; mong đợi mỗi khoảng có đúng một xung. So sánh cả tổng lẫn số theo từng khoảng để bắt lỗi mất hoặc lặp.

**Kiểm chứng:** ca 1 bắt lỗi đếm thiếu (tổng khác 30); ca 2 bắt lỗi gán nhầm khoảng (số theo khoảng sai dù tổng vẫn đúng).
