#flashcards/ce224/xA2

Câu 1: ADC 10 bit có bao nhiêu mức mã? A. 512 · B. 1024 · C. 2048 · D. 10::B. 1024, vì 2^10 = 1024

Câu 2: ADC 10 bit, Vref = 5 V. Bước lượng tử q gần đúng là bao nhiêu? A. 4,88 mV · B. 5 mV · C. 0,49 mV · D. 1 mV::A. 4,88 mV, vì q = 5 / 1024 ≈ 4,88 mV

Câu 3: Cùng ADC 10 bit, Vref = 5 V, Vin = 1,955 V. Mã ADC là bao nhiêu? A. 400 · B. 200 · C. 4000 · D. 20::A. 400, vì 1,955 / 0,0048828 ≈ 400,4, lấy phần nguyên là 400

Câu 4: Bộ đếm 8 bit đang ở 0 và đếm lùi 1 đơn vị. Giá trị là bao nhiêu (đếm vòng)? A. 255 · B. 1 · C. 0 · D. −1::A. 255, vì (0 − 1) mod 256 = 255

Câu 5: Cache ánh xạ trực tiếp 8 dòng, mỗi khối 4 byte, cache rỗng. Đọc lần lượt các địa chỉ 0, 4, 32, 36. Có bao nhiêu lần trượt? A. 2 · B. 4 · C. 3 · D. 1::B. 4, vì cả bốn lần đều trượt: 0 và 32 cùng dòng 0, 4 và 36 cùng dòng 1, nên mỗi lần đọc sau đều thay thế khối cũ

Câu 6: UART 8N1 dùng bao nhiêu bit trên dây cho mỗi byte dữ liệu? A. 8 · B. 9 · C. 10 · D. 11::C. 10, vì gồm 1 start bit, 8 data bit và 1 stop bit

Câu 7: UART 8N1 truyền 7 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian là bao nhiêu? A. 7,29 ms · B. 5,83 ms · C. 0,73 ms · D. 72,9 ms::A. 7,29 ms, vì 7 × 10 = 70 bit; 70 / 9600 ≈ 7,29 ms

Câu 8: I2C ở 400 kHz, gửi 2 byte dữ liệu, mỗi byte có ACK, bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu? A. 45 µs · B. 18 µs · C. 90 µs · D. 20 µs::A. 45 µs, vì 2 × 9 = 18 xung; 18 / 400 kHz = 45 µs

Câu 9: SPI song công, truyền 1 byte ở xung clock 1 MHz. Thời gian là bao nhiêu? A. 8 µs · B. 1 µs · C. 16 µs · D. 4 µs::A. 8 µs, vì 8 xung × 1 µs

Câu 10: Timer có tick 1 µs, một chu kỳ gồm 500 nhịp. Tần số là bao nhiêu? A. 2 kHz · B. 500 Hz · C. 20 kHz · D. 5 kHz::A. 2 kHz, vì T = 500 × 1 µs = 500 µs và f = 1 / 500 µs

Câu 11: Mức cao kéo dài 150 µs, chu kỳ 500 µs. Duty cycle là bao nhiêu? A. 30% · B. 15% · C. 150% · D. 33%::A. 30%, vì 150 / 500 × 100%

Câu 12: Timer 8 bit (M = 256). Lần chụp đầu là 250, lần chụp sau là 3. Số nhịp giữa hai lần chụp là bao nhiêu? A. 9 · B. 247 · C. 253 · D. 11::A. 9, vì (3 − 250) mod 256 = 9 (có tràn)

Câu 13: Tác vụ phát hành lúc 5 ms, hoàn tất lúc 12 ms. Thời gian đáp ứng R là bao nhiêu? A. 7 ms · B. 12 ms · C. 5 ms · D. 17 ms::A. 7 ms, vì R = 12 − 5 (Revision tr.14)

Câu 14: Tác vụ phát hành lúc 10 ms, deadline tương đối 8 ms. Deadline tuyệt đối là bao nhiêu? A. 18 ms · B. 8 ms · C. 10 ms · D. 2 ms::A. 18 ms, vì 10 + 8 (Revision tr.14)

Câu 15: Tác vụ A có C = 1 ms, T = 4 ms. Tác vụ B có C = 2 ms, T = 10 ms. Tổng tải CPU định kỳ là bao nhiêu? A. 45% · B. 20% · C. 25% · D. 65%::A. 45%, vì 1/4 + 2/10 = 0,45 (Revision tr.14)

Câu 16: Pipeline hai tầng, tầng 1 mất 5 ms, tầng 2 mất 3 ms. Khoảng cách giữa hai kết quả liên tiếp khi pipeline đã đầy là bao nhiêu? A. 5 ms · B. 3 ms · C. 8 ms · D. 2 ms::A. 5 ms, vì khoảng ra bằng tầng chậm nhất, max(5, 3) = 5 (Revision tr.18)

Câu 17: Cùng pipeline ở câu 16, thời gian để kết quả đầu tiên ra khỏi pipeline (latency) là bao nhiêu? A. 8 ms · B. 5 ms · C. 3 ms · D. 15 ms::A. 8 ms, vì 5 + 3 (Revision tr.18)

Câu 18: Hàng đợi có 100 gói. Nút sinh 1 gói/s, mạng gửi được 6 gói/s. Cần bao lâu để dọn hết hàng đợi? A. 20 s · B. 16,7 s · C. 100 s · D. 6 s::A. 20 s, vì 100 / (6 − 1) = 20 (Revision tr.20)

Câu 19: Mạng mất 30 s, nút sinh 4 gói/s trong thời gian đó. Cần ít nhất bao nhiêu chỗ để lưu hết? A. 120 · B. 30 · C. 4 · D. 60::A. 120, vì 30 × 4 = 120 (Revision tr.20)

Câu 20: Pin 500 mAh, dòng trung bình lý tưởng 5 mA. Thời gian hoạt động lý tưởng là bao nhiêu? A. 100 h · B. 500 h · C. 5 h · D. 2500 h::A. 100 h, vì 500 / 5 = 100 (Revision tr.22)

Câu 21: Watchdog nên được làm mới ở đâu để phát hiện được việc luồng chính bị treo? A. Trong ISR định kỳ · B. Trong luồng chính, sau khi các công việc chính hoàn thành · C. Không cần làm mới · D. Chỉ một lần trong hàm main đầu tiên::B. Trong luồng chính, sau khi các công việc chính hoàn thành, vì watchdog phải phản ánh trạng thái của luồng chính

Câu 22: Hai máy trạng thái, mỗi máy có 2 trạng thái, ghép song song đồng bộ. Số trạng thái tối đa của hệ là bao nhiêu? A. 4 · B. 2 · C. 3 · D. 8::A. 4, vì 2 × 2 = 4 (Chương 9, mục 4)

Câu 23: Cửa kho tiền khi mất nguồn cần khóa lại để bảo vệ tài sản. Kiểu thiết kế phù hợp là gì? A. Fail-safe (mở khi lỗi) · B. Fail-secure (khóa khi lỗi) · C. Không xác định · D. Fail-random::B. Fail-secure (khóa khi lỗi), vì ưu tiên bảo vệ tài sản (Chương 9, mục 7)

Câu 24: Hệ thời gian thực mềm bị trễ deadline thì sao? A. Hệ thống thất bại hoàn toàn · B. Chỉ giảm chất lượng dịch vụ · C. Hệ thống dừng vĩnh viễn · D. Reset tự động::B. Chỉ giảm chất lượng dịch vụ (Chương 1, mục 3)

Câu 25: Trong hệ CPS, thế giới vật lý (physical) gồm những gì? A. Phần mềm và trình biên dịch · B. Cảm biến và cơ cấu chấp hành · C. Bảng dữ liệu · D. Mạng Internet::B. Cảm biến và cơ cấu chấp hành (Chương 1, mục 2)

Câu 26: Định luật Amdahl với p = 0,9 và 10 lõi. Tốc độ tăng là bao nhiêu (làm tròn 2 chữ số)? A. 5,26 · B. 9 · C. 10 · D. 1,9::A. 5,26, vì 1 / (0,1 + 0,9 / 10) ≈ 5,26 (Chương 7, mục 1)

Câu 27: Tác vụ A giữ khóa X và chờ khóa Y; tác vụ B giữ khóa Y và chờ khóa X. Tình huống này là gì? A. Deadlock · B. Race condition · C. Starvation · D. Overflow::A. Deadlock, vì hai tác vụ chờ vòng tròn lẫn nhau (Chương 2, mục 5)

Câu 28: Hai nút CAN gửi ID 0x7FF và 0x001 cùng lúc. Khung nào thắng? A. 0x7FF · B. 0x001 · C. Cả hai thành công · D. Cả hai hỏng::B. 0x001, vì ID nhỏ hơn thắng (Chương 8, mục 5)

Câu 29: Theo MESI, P0 đang giữ dòng cache ở trạng thái M. P1 đọc cùng địa chỉ. Trạng thái của P0 sau đó là gì? A. I · B. S · C. M · D. E::B. S, vì khi nhận BusRd, P0 flush dữ liệu và chuyển sang S (Chương 7, mục 5)

Câu 30: Cache write-back, khi một khối dirty bị thay thế, khối đó cần làm gì? A. Không ghi gì · B. Ghi xuống RAM · C. Bị xóa mà không lưu · D. Gửi qua UART::B. Ghi xuống RAM, vì khối dirty chứa dữ liệu mới hơn RAM (Chương 3, mục 6)
