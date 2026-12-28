# Chuẩn bị phản biện Đồ án 1

Đề tài: chẩn đoán lỗi vòng bi bằng âm thanh trên STM32H723 và micro INMP441.

## 1. Quy trình và điểm cốt lõi

### 1.1. Quy trình trả lời

1. Trả lời thẳng câu hỏi trong một đến hai câu.
2. Nêu bằng chứng, phân biệt rõ **đã đo**, **ước tính** và **dự kiến**.
3. Thừa nhận giới hạn của Đồ án 1.
4. Nêu việc sẽ làm trong Đồ án 2 và tiêu chí kiểm chứng.

### 1.2. Thông điệp chính

- Thế mạnh cần bảo vệ: phần cứng (STM32H7, INMP441, MPU, DMA ping-pong) và phân tích phổ âm học (dBFS).
- Giới hạn cần nói rõ: chưa chạy mô hình trên kit, firmware còn xử lý theo lô 10 giây, kiểm thử còn thủ công.
- Trọng tâm Đồ án 2: tổng quát hóa mô hình, TinyML trên kit, xử lý liên tục và kiểm thử tự động.

## 2. Việc cần xác minh trước khi bảo vệ

| Mã | Việc cần làm | Lý do | Câu liên quan |
| --- | --- | --- | --- |
| V01 | Kiểm tra giả thuyết "shortcut learning" | Specificity 0% chưa tự chứng minh nguyên nhân | Q1 |
| V02 | Đo thời gian FFT, MFCC, suy luận và RAM, Flash | Các con số hiện có chỉ là ước tính | Q2 |
| V03 | Đo độ trễ ghi thẻ SD xấu nhất và số mẫu mất | DMA và OCE chưa đủ để bảo đảm không mất mẫu | Q3 |
| V04 | Ghi rõ con số Accuracy khoảng 85% thuộc thí nghiệm nào | Dễ bị hỏi vì Exp D, E có Specificity 0% | Q5 |
| V05 | Đo đường kính trục động cơ, hai lỗ khớp nối, trục mang bi | RS775 thường có trục 5 mm, không phải 10 mm | Q6 |
| V06 | Xác nhận bạc lót có thật trên bệ thử | Không nói "đã thiết kế" nếu chưa làm | Q6 |
| V07 | Tính BPFO, BPFI, BSF từ hình học vòng bi thật và RPM đo được | Hệ số 3,05 chỉ là ví dụ giả định | Q7 |
| V08 | Xác định tải hướng kính đặt lên vòng bi | Khớp nối mềm chủ yếu truyền mô-men, không tạo tải hướng kính đáng kể | Q7 |
| V09 | Kiểm tra đáp tuyến micro ở dải cao | Datasheet INMP441 công bố dải 60 Hz đến 15 kHz, thấp hơn mốc 15,5 kHz | Q2, Q6 |
| V10 | So sánh micro với cảm biến gia tốc, hoặc nêu rõ là chưa so sánh | Cần bằng chứng cho lựa chọn cảm biến âm thanh | Q8 |
| V11 | So sánh MFCC với phổ đường bao (envelope) trên cùng dữ liệu | MFCC vốn được thiết kế cho tiếng nói | Q9 |
| V12 | Kiểm tra cách chia train/test theo file, phiên thu và vòng bi | Cửa sổ cùng bản ghi nằm ở cả hai tập sẽ làm Accuracy cao giả | Q10 |

## 3. Câu hỏi và trả lời

### Q1. Mô hình học lỗi vòng bi hay học tiếng ồn nền?

**Trả lời:** "Exp D và E có Specificity 0%, tức mọi mẫu bình thường đều bị báo lỗi. Mô hình chưa tổng quát hóa được sang miền khác. Nhóm nghi ngờ mô hình đã học đặc trưng riêng của bệ MAFAULDA và thiết bị thu."

**Đồ án 2:**

- Xây dựng bộ dữ liệu chuẩn hóa trên bệ thử của nhóm, ghi RPM và tải.
- Áp dụng CMS (Cepstral Mean Subtraction) để giảm ảnh hưởng của kênh thu.
- Đánh giá trên phiên thu, vòng bi và điều kiện không dùng khi huấn luyện.

**Lưu ý:** CMS giúp giảm ảnh hưởng kênh ổn định, nhưng không triệt tiêu hoàn toàn nhiễu cộng hay dấu vết phần cứng. Dữ liệu chỉ từ một bệ cũng không chứng minh được khả năng chéo miền.

### Q2. Căn cứ nào để khẳng định STM32H723 chạy được TFLite Micro?

**Trả lời:** "Nhóm đánh giá là khả thi nhưng chưa đo trên kit. STM32H723 có lõi Cortex-M7, FPU độ chính xác kép và lệnh DSP, xung tối đa 550 MHz. Cấu hình dự kiến là 480 MHz."

| Công đoạn | Thời gian ước tính trên chu kỳ 16 ms |
| --- | --- |
| KissFFT 1024 điểm | Khoảng 0,4 ms |
| MFCC (13 đến 20 hệ số) | Khoảng 1,0 ms |
| Tổng DSP | Khoảng 1,5 ms |
| Suy luận INT8 (MLP hoặc 1D-CNN, 20 đến 30 KB) | Khoảng 2 đến 4 ms |
| Tổng DSP và suy luận | Khoảng 3,5 đến 5,5 ms, tức 22% đến 34% chu kỳ |

**Đồ án 2:** đo bằng `DWT->CYCCNT`, gồm cả trường hợp xấu nhất khi chạy đồng thời thu âm và ghi thẻ.

### Q3. Chuyển sang xử lý liên tục có bị mất mẫu không?

**Trả lời:** "Firmware hiện xử lý theo lô 10 giây nên chưa chứng minh được việc chạy liên tục 24/7. Hạ tầng μEDP của Đồ án 1 là nền tảng để giải quyết."

**Đồ án 2:**

- Dùng DMA circular ring buffer kết hợp lock-free queue.
- Tách `f_write` sang OCE (Out-Context Execution), chạy khi CPU rảnh (`STAT_NRDY`).
- Chọn bộ đệm đủ lớn cho độ trễ ghi xấu nhất, có bộ đếm overrun.
- Chạy thử dài giờ. Mục tiêu là không mất mẫu.

### Q4. Khung kiểm thử PLTF đã tự động hóa chưa?

**Trả lời:** "Chưa hoàn chỉnh. Đồ án 1 đã có đặc tả kiến trúc (ISO 42010), thiết kế parser (`pycdscriptor.ustab`) và cú pháp YAML (μE-LS). Test runner tự động chưa hoàn thiện, hiện vẫn kiểm tra qua log UART và biểu đồ."

**Đồ án 2:**

- Hiện thực PLTF.TSD/TLC theo kế hoạch phiên bản v1.2.0.
- Viết kịch bản YAML, tích hợp Unity và CTest.
- Chạy `ut`, `ct` trong Docker và `it`, `st` trên phần cứng thật.

### Q5. Ranh giới giữa Đồ án 1 và Đồ án 2 là gì?

| Tiêu chí | Đồ án 1 | Đồ án 2 |
| --- | --- | --- |
| Trọng tâm | Khảo sát phần cứng, thu tín hiệu, pipeline DSP, phân tích đặc trưng, kiến trúc μEDP | TinyML, tối ưu đa nhiệm thời gian thực, kiểm thử tự động |
| Trạng thái mã | Thu `.bin`/`.wav`, trích MFCC/FFT trên kit, huấn luyện mô hình trên PC (khoảng 85%, xem V04) | Nạp mô hình INT8, suy luận trên STM32H7, kích hoạt APE/OCE |
| Kiểm thử | Log UART, biểu đồ dBFS | Kịch bản YAML (TSD), Unity/CTest (TLC) |

**Điểm bắt đầu đề xuất:** đo thời gian pipeline DSP hiện tại, sau đó nạp một mô hình INT8 nhỏ và đối chiếu kết quả với bản chạy trên PC.

### Q6. Vì sao chọn RS775 và xử lý chênh lệch 8 mm, 10 mm ra sao?

**Trả lời:** "RS775 nhỏ gọn, giá hợp lý, dễ gá trên bệ 250 x 100 mm và điều chỉnh tốc độ đơn giản bằng bộ PWM. Vòng bi 608 (lỗ trong 8 mm) phổ biến, dễ thay và dễ tạo lỗi nhân tạo. Chênh lệch kích thước được xử lý bằng bạc lót hoặc khớp nối đúng cỡ hai đầu (xem V05, V06)."

**Lập luận bổ sung:**

- RS775 thường đạt khoảng 6.000 đến 10.000 RPM ở 12 đến 24 V, tùy phiên bản.
- Khớp nối mềm bù một phần sai lệch đồng trục và giảm truyền rung qua trục.
- Khớp nối không chặn được tiếng ồn động cơ truyền qua không khí và khung. Chổi than là một nguồn nhiễu cần đo riêng.
- Tốc độ cao làm tăng tần số lỗi, nhưng không tự đưa tần số cơ bản lên dải 8 đến 15,5 kHz. Thành phần cao tần chủ yếu do xung va đập kích thích cộng hưởng.

### Q7. Vì sao tần số lỗi tỷ lệ với RPM và vị trí vòng bi quan trọng?

**Trả lời:** "Tần số lỗi là tần số động học: `F_lỗi = K x f_r`, với `f_r = RPM / 60`. K phụ thuộc hình học vòng bi nên F tỷ lệ thuận với RPM (gần đúng, do bi có trượt nhẹ). Vị trí lắp quyết định tải lên vòng bi, đường truyền âm và độ đồng trục."

Ví dụ với hệ số giả định `K_BPFO = 3,05`:

| RPM | f_r | BPFO |
| --- | --- | --- |
| 1.500 | 25 Hz | 76,25 Hz |
| 3.000 | 50 Hz | 152,5 Hz |

**Ba yếu tố về vị trí:**

- **Vùng chịu tải:** xung va đập rõ hơn khi vị trí lỗi đi qua vùng có tải hướng kính.
- **Đường truyền âm:** gá cứng, gần nguồn kích thích và micro cố định giúp cải thiện SNR. Cần đo thực tế để chọn vị trí.
- **Đồng trục và độ võng:** bố trí gối đỡ hợp lý để tránh rung do lệch trục chồng lên tín hiệu lỗi.

**Đồ án 2:** đo RPM đồng thời với thu âm. Nếu tốc độ thay đổi, cân nhắc order tracking.

### Q8. Vì sao dùng micro mà không dùng cảm biến gia tốc?

**Trả lời:** "Micro INMP441 đo không tiếp xúc, giá thấp, dễ lắp và xuất tín hiệu số qua I2S. Đổi lại, micro nhạy với tiếng ồn môi trường và khoảng cách hơn cảm biến gia tốc gắn trên gối đỡ. Nhóm khảo sát âm thanh như một phương án chi phí thấp, chưa khẳng định tốt hơn đo rung."

**Đồ án 2:** cố định vị trí và khoảng cách micro, đo nền khi động cơ chạy, nếu có điều kiện thì thu song song cảm biến gia tốc để đối chiếu.

### Q9. MFCC vốn dùng cho tiếng nói, vì sao phù hợp với lỗi vòng bi?

**Trả lời:** "MFCC biểu diễn gọn đường bao phổ, phù hợp với mô hình nhỏ trên vi điều khiển. Tuy nhiên thang Mel gộp thô dải cao, có thể làm mất thông tin lỗi. Vì vậy MFCC là phương án cơ sở, chưa phải lựa chọn tối ưu đã được chứng minh."

**Đồ án 2:** so sánh MFCC, log-spectrum và phổ đường bao theo độ chính xác chéo miền, thời gian xử lý và RAM.

### Q10. Accuracy khoảng 85% có đáng tin không?

**Trả lời:** "Con số này chỉ có ý nghĩa trong điều kiện thí nghiệm tương ứng, không đại diện cho khả năng chạy thực tế vì Exp D, E có Specificity 0%. Nhóm cần trình bày kèm cách chia dữ liệu, ma trận nhầm lẫn, Sensitivity và Specificity."

**Đồ án 2:** chia dữ liệu theo phiên thu hoặc theo vòng bi trước khi cắt cửa sổ, báo cáo thêm Balanced Accuracy và F1.

## 4. Bảng truy vết nguồn

Ký hiệu nguồn: **M1** (câu hỏi hội đồng và hướng Đồ án 2), **M2** (động cơ và cơ khí), **M3** (tần số lỗi và vị trí vòng bi). **BS** là câu bổ sung, không có trong 3 bản gốc. Các mục V là rà soát bổ sung khi tổng hợp.

| Câu | Nguồn | Mục gốc | Cần xác minh |
| --- | --- | --- | --- |
| Q1 | M1 | Câu hỏi 1 | V01 |
| Q2 | M1 | Câu hỏi 2 | V02, V09 |
| Q3 | M1 | Câu hỏi 3 | V03 |
| Q4 | M1 | Câu hỏi 4 | Không có |
| Q5 | M1 | Câu hỏi 5 | V04 |
| Q6 | M2 | Mục 1, 2 và script | V05, V06, V09 |
| Q7 | M3 | Phần 1, 2 và script | V07, V08 |
| Q8 | BS | Lựa chọn cảm biến | V10 |
| Q9 | BS | Lựa chọn đặc trưng | V11 |
| Q10 | BS | Độ tin cậy đánh giá | V04, V12 |
