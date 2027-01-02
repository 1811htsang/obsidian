#flashcards/ce224/xB1

## Phần I. Trắc nghiệm

Câu 1: Thiết bị có chu kỳ 30 s: đo 15 mA trong 3 s, ngủ 0,4 mA trong 27 s. Dòng trung bình là bao nhiêu? A. 0,93 mA · B. 3,6 mA · C. 1,86 mA · D. 15 mA::C. 1,86 mA, vì (15 × 3 + 0,4 × 27) / 30 = 1,86

Câu 2: Pin lý tưởng 1200 mAh, dùng với dòng trung bình ở câu 1. Thời gian hoạt động lý tưởng là bao nhiêu? A. 645,2 h · B. 40 h · C. 1,86 h · D. 2400 h::A. 645,2 h, vì 1200 / 1,86 ≈ 645,2

Câu 3: ADC 12 bit, Vref = 3,3 V, Vin = 2,2 V. Mã ADC (lấy phần nguyên) là bao nhiêu? A. 2731 · B. 2048 · C. 2600 · D. 2730::D. 2730, vì 2,2 / (3,3 / 4096) ≈ 2730,7, lấy phần nguyên là 2730

Câu 4: Thiết bị ghi 3 kênh ADC, mỗi kênh 500 mẫu, mỗi mẫu 2 byte. Tổng dung lượng là bao nhiêu? A. 1000 byte · B. 3000 byte · C. 1500 byte · D. 6000 byte::B. 3000 byte, vì 3 × 500 × 2

Câu 5: Timer 8 bit (M = 256), tick 2 µs. Lần chụp đầu là 220, lần chụp sau là 60 (có tràn). Khoảng thời gian giữa hai lần chụp là bao nhiêu? A. 96 µs · B. 160 µs · C. 192 µs · D. 248 µs::C. 192 µs, vì (60 − 220) mod 256 = 96 nhịp; 96 × 2 µs = 192 µs

Câu 6: Cùng timer ở câu 5, mức cao kéo dài 96 nhịp, chu kỳ 320 nhịp. Duty cycle là bao nhiêu? A. 30% · B. 96% · C. 3,2% · D. 0,3%::A. 30%, vì 96 / 320 × 100%

Câu 7: Cache ánh xạ trực tiếp 16 dòng, mỗi khối 32 byte. Địa chỉ 1000 thuộc dòng nào? A. Dòng 0 · B. Dòng 7 · C. Dòng 11 · D. Dòng 15::D. Dòng 15, vì khối = ⌊1000 / 32⌋ = 31 và 31 mod 16 = 15

Câu 8: Cache ban đầu rỗng, ánh xạ trực tiếp 16 dòng, mỗi khối 32 byte. Đọc tuần tự địa chỉ 0 đến 127. Tỷ lệ trúng là bao nhiêu? A. 96% · B. 96,875% · C. 75% · D. 3,125%::B. 96,875%, vì có 4 khối; mỗi khối trượt 1 lần và trúng 31 lần, tổng 124 trúng trên 128 lần đọc

Câu 9: UART 8E1 (có parity, 11 bit mỗi byte) truyền 5 byte ở 115200 bit/s. Bỏ qua phụ phí, thời gian là bao nhiêu? A. 0,43 ms · B. 0,50 ms · C. 0,48 ms · D. 0,52 ms::C. 0,48 ms, vì 5 × 11 = 55 bit; 55 / 115200 ≈ 0,48 ms

Câu 10: I2C 400 kHz, giao dịch đọc 1 byte gồm địa chỉ ghi, byte thanh ghi, địa chỉ đọc và 1 byte dữ liệu (mỗi byte có ACK). Bỏ qua START/STOP, thời gian các xung SCL là bao nhiêu? A. 90 µs · B. 72 µs · C. 45 µs · D. 9 µs::A. 90 µs, vì 4 byte × 9 xung = 36 xung; 36 / 400 kHz = 90 µs

Câu 11: SPI, 3 chip dùng chung SCLK và MOSI, mỗi chip có CS riêng. Truyền song công 2 byte mỗi chiều ở xung clock 2 MHz. Thời gian là bao nhiêu? A. 4 µs · B. 16 µs · C. 2 µs · D. 8 µs::D. 8 µs, vì 2 byte × 8 xung = 16 xung; 16 / 2 MHz = 8 µs

Câu 12: Bản tin 12 byte UART 8N1 ở 9600 bit/s được gửi mỗi 250 ms. Tỷ lệ đường truyền bận là bao nhiêu? A. 2,5% · B. 5% · C. 12,5% · D. 10%::B. 5%, vì 12 × 10 = 120 bit; 120 / 9600 = 12,5 ms; 12,5 / 250 = 5%

Câu 13: Bộ đệm vòng 16 ô, chỉ số đọc là 14, chỉ số ghi là 3 (đếm vòng). Số phần tử đang chứa là bao nhiêu? A. 5 · B. 11 · C. 3 · D. 13::A. 5, vì (3 − 14) mod 16 = 5

Câu 14: Có 480 gói trong hàng đợi. Nút sinh 4 gói/s, mạng gửi được 16 gói/s. Cần bao lâu để dọn hết hàng đợi? A. 30 s · B. 60 s · C. 40 s · D. 120 s::C. 40 s, vì 480 / (16 − 4) = 40

Câu 15: Ba tác vụ định kỳ: (C = 2 ms, T = 8 ms), (C = 3 ms, T = 12 ms), (C = 4 ms, T = 24 ms). Tổng tải CPU là bao nhiêu? A. 50% · B. 75% · C. 60% · D. 66,7%::D. 66,7%, vì 2/8 + 3/12 + 4/24 ≈ 0,667

Câu 16: Pipeline 4 tầng mất 2, 4, 3 và 5 ms. Kết quả thứ 6 hoàn tất lúc nào (tính từ lúc mẫu 1 vào, pipeline không bị nghẽn)? A. 34 ms · B. 39 ms · C. 44 ms · D. 30 ms::B. 39 ms, vì latency = 2 + 4 + 3 + 5 = 14 ms; khoảng ra = 5 ms; kết quả thứ 6 ra lúc 14 + 5 × 5 = 39 ms

Câu 17: Polling mỗi 10 ms, cần 3 mẫu liên tiếp để xác nhận, xử lý 2 ms, đầu ra 1 ms. Cận trên thời gian đáp ứng là bao nhiêu? A. 30 ms · B. 31 ms · C. 33 ms · D. 36 ms::C. 33 ms, vì 10 × 3 + 2 + 1 = 33

Câu 18: Watchdog có timeout 500 ms. ISR định kỳ làm mới watchdog mỗi 100 ms, còn luồng chính bị treo. Kết luận nào đúng? A. Watchdog không reset, không phát hiện được treo luồng chính · B. Watchdog reset ngay lập tức · C. Watchdog reset sau 100 ms · D. Watchdog reset sau 500 ms::A. Watchdog không reset, vì ISR vẫn làm mới watchdog dù luồng chính bị treo (Đề A câu 27)

Câu 19: Cửa thoát hiểm phải mở khi mất điện để đảm bảo an toàn cho người. Loại thiết kế phù hợp là gì? A. Fail-secure · B. Fail-silent · C. Fail-random · D. Fail-safe::D. Fail-safe, vì khi lỗi hệ thống chuyển về trạng thái an toàn cho người (Chương 9, mục 7)

Câu 20: Hai tác vụ theo RM, U = 0,8. Kết luận nào đúng? A. Không đảm bảo vì U lớn hơn 0,5 · B. Đảm bảo vì U nhỏ hơn ngưỡng RM 2 tác vụ (≈ 0,828) · C. Chỉ EDF đảm bảo, RM không bao giờ đảm bảo · D. Không thể xác định::B. Đảm bảo, vì ngưỡng RM cho 2 tác vụ là 2(√2 − 1) ≈ 0,828 > 0,8 (Chương 7, mục 8)

Câu 21: Điều kiện `if (a && b && c)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu? A. 3 · B. 6 · C. 4 · D. 8::C. 4, vì n + 1 = 3 + 1 (Chương 9, mục 6)

Câu 22: Amdahl với p = 0,6 và 3 lõi. Tốc độ tăng là bao nhiêu (làm tròn 2 chữ số)? A. 1,67 · B. 2,5 · C. 1,2 · D. 3::A. 1,67, vì 1 / (0,4 + 0,6 / 3) = 1,67 (Chương 7, mục 1)

Câu 23: Gustafson với p = 0,6 và 3 lõi. Tốc độ tăng là bao nhiêu? A. 1,67 · B. 1,8 · C. 2,5 · D. 2,2::D. 2,2, vì 0,4 + 0,6 × 3 = 2,2 (Chương 7, mục 1)

Câu 24: Thiết bị mất mạng 2 phút, sinh 2 gói/s, mỗi gói 50 byte. Cần ít nhất bao nhiêu byte để lưu hết? A. 6000 byte · B. 12000 byte · C. 2400 byte · D. 24000 byte::B. 12000 byte, vì 120 s × 2 gói/s × 50 byte (Revision tr.20)

Câu 25: P0 đang giữ dòng cache ở trạng thái M. P1 ghi vào cùng địa chỉ. Theo MESI, trạng thái của P0 sau đó là gì? A. S · B. E · C. I · D. M::C. I, vì khi P1 ghi, bản sao ở P0 bị vô hiệu hóa (Chương 7, mục 5)

Câu 26: Để ngăn deadlock hiệu quả giữa nhiều tác vụ dùng nhiều khóa, cách tốt nhất là gì? A. Lấy khóa theo một thứ tự toàn cục thống nhất · B. Tăng độ ưu tiên của một tác vụ · C. Tăng kích thước ngăn xếp · D. Giữ khóa lâu hơn::A. Lấy khóa theo một thứ tự toàn cục thống nhất, vì phá vỡ điều kiện chờ vòng (Chương 2, mục 5)

Câu 27: Hai nút CAN gửi ID 0x3A0 và 0x39F cùng lúc. Khung nào thắng phân xử? A. 0x3A0 · B. Cả hai cùng thành công · C. Không khung nào · D. 0x39F::D. 0x39F, vì ID nhỏ hơn thắng và 0x39F < 0x3A0 (Chương 8, mục 5)

Câu 28: Trên CAN 500 kbit/s, khung xấu nhất 135 bit, gửi 10 khung mỗi giây. Tỷ lệ đường truyền bận là bao nhiêu? A. 27% · B. 0,27% · C. 2,7% · D. 13,5%::B. 0,27%, vì 135 × 10 = 1350 bit/s; 1350 / 500 000 = 0,27% (Chương 8, mục 5)

Câu 29: Hệ thống có deadline tương đối 12 ms. Tác vụ phát hành lúc 20 ms và hoàn tất lúc 33 ms. Kết luận nào đúng? A. Đúng hạn · B. Trễ 13 ms · C. Trễ 1 ms · D. Dư 1 ms::C. Trễ 1 ms, vì R = 33 − 20 = 13 ms > 12 ms (Revision tr.14)

Câu 30: Yêu cầu nào có thể kiểm thử trực tiếp bằng phép đo? A. Hệ thống phải dễ sử dụng · B. Thiết bị nên tiết kiệm điện · C. 98% yêu cầu hoàn thành trong 2 s khi tải 10 yêu cầu/s trong 1 giờ · D. Hiệu năng phải tốt::C. 98% yêu cầu hoàn thành trong 2 s khi tải 10 yêu cầu/s trong 1 giờ, vì có tải, khoảng quan sát và ngưỡng chấp nhận rõ ràng (Revision tr.24)
