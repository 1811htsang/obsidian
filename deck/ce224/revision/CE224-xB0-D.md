#flashcards/ce224/xB0

## Phần I. Trắc nghiệm

Câu 1: Thiết bị có chu kỳ 20 s: đo 20 mA trong 2 s, ngủ 0,2 mA trong 18 s. Dòng trung bình là bao nhiêu? A. 2,18 mA · B. 4 mA · C. 20 mA · D. 0,2 mA::A. 2,18 mA, vì (20 × 2 + 0,2 × 18) / 20 = 2,18

Câu 2: Pin lý tưởng 1000 mAh, dùng với dòng trung bình ở câu 1. Thời gian hoạt động lý tưởng là bao nhiêu? A. 458,7 h · B. 2180 h · C. 21,8 h · D. 45,9 h::A. 458,7 h, vì 1000 / 2,18 ≈ 458,7

Câu 3: ADC 12 bit, Vref = 3,0 V, Vin = 1,5 V. Mã ADC là bao nhiêu? A. 2048 · B. 2047 · C. 1024 · D. 4095::A. 2048, vì 1,5 / (3,0 / 4096) = 2048

Câu 4: Ghi 2000 mẫu, mỗi mẫu 2 byte. Tổng dung lượng là bao nhiêu? A. 4000 byte · B. 2000 byte · C. 3000 byte · D. 8000 byte::A. 4000 byte, vì 2000 × 2

Câu 5: Timer có tần số 2 MHz, chu kỳ PWM gồm 800 nhịp. Tần số PWM là bao nhiêu? A. 2,5 kHz · B. 5 kHz · C. 1,25 kHz · D. 400 Hz::A. 2,5 kHz, vì tick = 0,5 µs, T = 800 × 0,5 µs = 400 µs, f = 2,5 kHz

Câu 6: Timer 8 bit (M = 256). Lần chụp đầu là 200, lần chụp sau là 30. Số nhịp giữa hai lần chụp là bao nhiêu? A. 86 · B. 170 · C. 230 · D. 56::A. 86, vì (30 − 200) mod 256 = 86

Câu 7: UART 8N1, bản tin 20 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu? A. 20,83 ms · B. 16,67 ms · C. 2,08 ms · D. 200 ms::A. 20,83 ms, vì 20 × 10 = 200 bit; 200 / 9600 ≈ 20,83 ms

Câu 8: Thời gian truyền là ≈ 20,83 ms. Bản tin 20 byte gửi mỗi 500 ms. Tỷ lệ đường truyền bận là bao nhiêu? A. 4,17% · B. 0,42% · C. 10% · D. 2,08%::A. 4,17%, vì 20,83 / 500 ≈ 4,17%

Câu 9: I2C ở 400 kHz, một giao dịch gồm 1 byte địa chỉ, 1 byte thanh ghi và 2 byte dữ liệu, mỗi byte kèm ACK. Bỏ qua START/STOP, thời gian là bao nhiêu? A. 90 µs · B. 72 µs · C. 36 µs · D. 100 µs::A. 90 µs, vì 4 × 9 = 36 xung; 36 / 400 kHz = 90 µs

Câu 10: SPI song công, gửi và nhận đồng thời 2 byte mỗi chiều, xung clock 4 MHz. Thời gian là bao nhiêu? A. 4 µs · B. 8 µs · C. 2 µs · D. 16 µs::A. 4 µs, vì 2 × 8 = 16 xung; 16 / 4 MHz = 4 µs

Câu 11: Bộ đệm vòng 8 ô, chỉ số ghi hiện tại là 7. Sau 4 lần ghi thành công, mỗi lần tăng một ô, chỉ số ghi mới là bao nhiêu? A. 3 · B. 4 · C. 11 · D. 7::A. 3, vì (7 + 4) mod 8 = 3

Câu 12: Backlog ban đầu 300 gói. Nút sinh 2 gói/s, mạng gửi được 8 gói/s. Cần bao lâu để dọn hết backlog? A. 50 s · B. 37,5 s · C. 150 s · D. 60 s::A. 50 s, vì 300 / (8 − 2) = 50

Câu 13: Cần dọn hết 300 gói trong 30 s, trong khi vẫn sinh 2 gói/s. Tốc độ gửi tối thiểu là bao nhiêu? A. 12 gói/s · B. 10 gói/s · C. 8 gói/s · D. 20 gói/s::A. 12 gói/s, vì 2 + 300 / 30 = 12

Câu 14: Tác vụ phát hành lúc 4 ms, hoàn tất lúc 13 ms, deadline tương đối 8 ms. Kết luận nào đúng? A. Trễ 1 ms · B. Đúng hạn · C. Trễ 9 ms · D. Dư 8 ms::A. Trễ 1 ms, vì R = 13 − 4 = 9 ms > 8 ms

Câu 15: Tác vụ A chu kỳ 10 ms, cần 3 ms CPU. Tác vụ B chu kỳ 8 ms, cần 2 ms CPU. Tổng tải CPU định kỳ là bao nhiêu? A. 55% · B. 50% · C. 60% · D. 65%::A. 55%, vì 3/10 + 2/8 = 0,55

Câu 16: Pipeline 3 tầng mất 3, 5 và 2 ms. Mẫu thứ 4 hoàn tất lúc nào (tính từ lúc mẫu 1 vào)? A. 25 ms · B. 30 ms · C. 20 ms · D. 15 ms::A. 25 ms, vì latency = 3 + 5 + 2 = 10 ms; mẫu thứ 4 ra lúc 10 + 3 × 5 = 25 ms

Câu 17: Pipeline ở câu 16 (latency 10 ms, khoảng ra 5 ms). Trong 40 ms đầu có bao nhiêu kết quả hoàn tất? A. 7 · B. 8 · C. 6 · D. 5::A. 7, vì kết quả xuất hiện tại 10, 15, 20, 25, 30, 35, 40 ms

Câu 18: FSM có 3 trạng thái và 4 sự kiện. Cần ít nhất bao nhiêu ô trong bảng chuyển để mô tả đầy đủ mọi trường hợp? A. 12 · B. 7 · C. 4 · D. 3::A. 12, vì 3 × 4 = 12

Câu 19: Cần lưu dấu thời gian của 3 sự kiện đến trước khi tác vụ chạy. Cấu trúc phù hợp nhất là gì? A. Cờ đơn · B. Hàng đợi có 3 chỗ · C. Biến volatile · D. Đèn báo::B. Hàng đợi có 3 chỗ, vì giữ được từng sự kiện kèm dấu thời gian theo thứ tự

Câu 20: Polling mỗi 20 ms, cần 2 mẫu liên tiếp để xác nhận, xử lý 3 ms, đầu ra 1 ms. Cận trên thời gian phản hồi là bao nhiêu? A. 44 ms · B. 24 ms · C. 23 ms · D. 60 ms::A. 44 ms, vì R_max = 20 × 2 + 3 + 1 = 44 ms

Câu 21: Điều kiện `if (a && (b || c))`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu? A. 4 · B. 3 · C. 6 · D. 8::A. 4, vì n + 1 = 3 + 1 (Chương 9, mục 6)

Câu 22: Cache ánh xạ trực tiếp 4 dòng, mỗi khối 16 byte. Địa chỉ 130 được đưa vào dòng nào? A. Dòng 0 · B. Dòng 1 · C. Dòng 2 · D. Dòng 3::A. Dòng 0, vì khối = ⌊130 / 16⌋ = 8, dòng = 8 mod 4 = 0

Câu 23: Cache ánh xạ trực tiếp, mỗi khối 4 byte, ban đầu rỗng. Đọc tuần tự địa chỉ 0, 1, 2, 3. Có bao nhiêu lần trúng? A. 3 · B. 1 · C. 2 · D. 4::A. 3, vì chỉ byte 0 gây trượt, byte 1–3 cùng khối nên trúng

Câu 24: Amdahl với p = 0,8 và 4 lõi. Tốc độ tăng là bao nhiêu? A. 2,5 · B. 3,2 · C. 1,6 · D. 4::A. 2,5, vì 1 / (0,2 + 0,8 / 4) = 2,5

Câu 25: Gustafson với p = 0,8 và 4 lõi. Tốc độ tăng là bao nhiêu? A. 3,4 · B. 2,5 · C. 4 · D. 1,6::A. 3,4, vì 0,2 + 0,8 × 4 = 3,4

Câu 26: Hai tác vụ lấy hai khóa theo thứ tự ngược nhau có thể gây bế tắc. Cách nào loại bỏ khả năng chờ vòng? A. Mọi tác vụ lấy khóa theo cùng một thứ tự toàn cục · B. Tăng kích thước ngăn xếp · C. Cho hai tác vụ cùng mức ưu tiên · D. Giữ khóa lâu hơn::A. Mọi tác vụ lấy khóa theo cùng một thứ tự toàn cục, vì phá vỡ điều kiện chờ vòng

Câu 27: Theo MESI: P0 đọc X khi không ai khác có bản sao (E). Sau đó P1 đọc X rồi ghi X. Trạng thái của P0 sau cùng là gì? A. I · B. S · C. M · D. E::A. I, vì khi P1 ghi, bản sao ở P0 bị vô hiệu hóa (Chương 7, mục 5)

Câu 28: Trên CAN, hai nút gửi ID 0x0A0 và 0x0A1 cùng lúc. Khung nào thắng? A. 0x0A0 · B. 0x0A1 · C. Cả hai thành công · D. Cả hai hỏng::A. 0x0A0, vì ID nhỏ hơn thắng

Câu 29: Bộ đệm FIFO 256 byte ban đầu rỗng, dữ liệu vào 800 byte/s, thẻ nhớ ngừng nhận. Sau bao lâu FIFO đầy? A. 320 ms · B. 250 ms · C. 200 ms · D. 640 ms::A. 320 ms, vì 256 / 800 = 0,32 s

Câu 30: Yêu cầu nào có thể xác minh trực tiếp bằng phép đo? A. Hệ thống phải rất nhanh · B. Thiết bị nên ít hao pin · C. 98% phản hồi trong 20 ms với tải 50 gói/s trong 10 phút · D. Phần mềm dễ sử dụng::C. 98% phản hồi trong 20 ms với tải 50 gói/s trong 10 phút, vì có tải, khoảng quan sát và ngưỡng chấp nhận rõ ràng
