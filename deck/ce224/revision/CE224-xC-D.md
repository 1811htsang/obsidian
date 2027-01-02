#flashcards/ce224/xC

Câu 1: Trong hệ thời gian thực mềm, khi trễ deadline thì sao? A. Giảm chất lượng dịch vụ (QoS), hệ thống không thất bại · B. Hệ thống thất bại hoàn toàn · C. Hệ thống dừng vĩnh viễn · D. Không có ảnh hưởng::A. Giảm chất lượng dịch vụ (QoS), hệ thống không thất bại (Chương 1, mục 3). Bẫy: soft real-time không "thất bại".

Câu 2: Ai đề xuất khái niệm Cyber-Physical Systems năm 2006? A. Helen Gill · B. Dennis Ritchie · C. John von Neumann · D. Ada Lovelace::A. Helen Gill (NSF), 2006 (Chương 1, mục 2)

Câu 3: Cache ánh xạ trực tiếp 64 dòng, mỗi khối 16 byte, địa chỉ 16 bit. Số bit Tag là bao nhiêu? A. 4 · B. 6 · C. 10 · D. 16::B. 6, vì Offset = 4 bit, Index = 6 bit, Tag = 16 − (6 + 4) = 6 (Chương 3, mục 5)

Câu 4: ADC 10 bit, Vref = 5 V, Vin = 2,5 V. Mã ADC là bao nhiêu? A. 511 · B. 512 · C. 1024 · D. 256::B. 512, vì 2,5 / (5/1024) = 512. Bẫy: không phải 511 (Revision tr.4)

Câu 5: UART 8E1 (có bit parity chẵn), truyền 3 byte ở 9600 bit/s. Bỏ qua phụ phí, thời gian là bao nhiêu? A. 3,44 ms · B. 3,13 ms · C. 2,50 ms · D. 4,00 ms::A. 3,44 ms, vì 8E1 có 11 bit mỗi byte: 3 × 11 = 33 bit; 33 / 9600 ≈ 3,44 ms (Chương 8; Revision tr.10)

Câu 6: I2C 400 kHz, truyền 3 byte (địa chỉ, thanh ghi, dữ liệu), mỗi byte có ACK. Bỏ qua START/STOP, thời gian các xung SCL là bao nhiêu? A. 67,5 µs · B. 60 µs · C. 24 µs · D. 75 µs::A. 67,5 µs, vì 3 × 9 = 27 xung; 27 / 400 kHz = 67,5 µs (Chương 8, mục 4)

Câu 7: SPI song công, gửi và nhận đồng thời 2 byte mỗi chiều. Số xung clock tối thiểu là bao nhiêu? A. 8 · B. 16 · C. 32 · D. 24::B. 16, vì song công gửi và nhận cùng lúc, chỉ cần 2 × 8 = 16 xung. Bẫy: song công không nhân đôi số xung (Chương 8, mục 4)

Câu 8: So với Mealy, máy Moore có đặc điểm gì khi cùng một chuỗi đầu vào? A. Đầu ra xuất hiện ngay trên cạnh chuyển · B. Đầu ra theo trạng thái, nên thường trễ một bước phản ứng · C. Hai loại hoàn toàn giống nhau · D. Không xác định được đầu ra::B. Đầu ra theo trạng thái, nên thường trễ một bước phản ứng so với Mealy (Chương 9, mục 2)

Câu 9: Ghép song song đồng bộ ba máy, mỗi máy có 3 trạng thái. Số trạng thái tối đa là bao nhiêu? A. 9 · B. 27 · C. 6 · D. 18::B. 27, vì 3 × 3 × 3 = 27 (Chương 9, mục 4)

Câu 10: Điều kiện `if (a || b || c)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu? A. 3 · B. 4 · C. 6 · D. 8::B. 4, vì n + 1 với n = 3 (Chương 9, mục 6)

Câu 11: Cache rỗng, khối 16 byte, đọc tuần tự các địa chỉ 0 đến 31. Có bao nhiêu lần trượt? A. 1 · B. 2 · C. 16 · D. 32::B. 2, vì có 2 khối; mỗi khối trượt đúng 1 lần ở byte đầu tiên (Chương 3, mục 4; Đề A câu 8)

Câu 12: Tăng dung lượng cache có luôn làm hệ thống nhanh hơn không? A. Luôn nhanh hơn · B. Không nhất thiết, vì hit cost tăng có thể làm AMAT tăng · C. Luôn chậm hơn · D. Luôn bằng nhau::B. Không nhất thiết, vì hit cost tăng có thể làm AMAT tăng (Chương 3, mục 7)

Câu 13: Trong cơ chế write-through, bit Dirty có cần thiết không? A. Có, luôn cần · B. Không cần thiết · C. Luôn bằng 1 · D. Bằng miss rate::B. Không cần thiết, vì Dirty chỉ dùng cho write-back (Chương 3, mục 6)

Câu 14: Hai nút CAN gửi ID 0x0FF và 0x100 cùng lúc. Khung nào thắng? A. 0x100 · B. 0x0FF · C. Cả hai thành công · D. Cả hai hỏng::B. 0x0FF, vì ID nhỏ hơn thắng và 0x0FF < 0x100 (Chương 8, mục 5)

Câu 15: Khung CAN 8 byte trường hợp xấu nhất có 135 bit, tốc độ 500 kbit/s. Thời gian truyền là bao nhiêu? A. 270 µs · B. 135 µs · C. 240 µs · D. 16 µs::A. 270 µs, vì 135 / 500 kbit/s = 270 µs (Chương 8, mục 5)

Câu 16: Định luật Amdahl với p = 0,5 và số lõi tiến tới vô hạn. Tốc độ tăng tối đa là bao nhiêu? A. 2 · B. 0,5 · C. 500 · D. 1000::A. 2, vì 1 / (1 − 0,5) = 2 (Chương 7, mục 1)

Câu 17: Gustafson với p = 0,9 và 10 lõi. Tốc độ tăng là bao nhiêu? A. 9,1 · B. 1,0 · C. 0,9 · D. 10::A. 9,1, vì 0,1 + 0,9 × 10 = 9,1 (Chương 7, mục 1)

Câu 18: Pipeline ba tầng mất 2, 6 và 4 ms. Thời gian để kết quả đầu tiên ra khỏi pipeline (latency) là bao nhiêu? A. 6 ms · B. 12 ms · C. 4 ms · D. 24 ms::B. 12 ms, vì latency là tổng 2 + 6 + 4. Bẫy: không lấy nhịp 6 ms (Revision tr.18–19)

Câu 19: Tác vụ phát hành lúc 0, hoàn tất lúc 9 ms, deadline tương đối 8 ms. Kết luận nào đúng? A. Đạt hạn · B. Trễ 1 ms · C. Dư 1 ms · D. Không tính được thời gian đáp ứng::B. Trễ 1 ms, vì R = 9 ms > 8 ms (Revision tr.14)

Câu 20: Hai tác vụ theo Rate Monotonic, U = 0,85. Kết luận nào đúng? A. Đảm bảo vì U < 1 · B. Không chứng minh được đảm bảo bằng ngưỡng RM cho 2 tác vụ (≈ 0,828) · C. Đảm bảo vì có hai tác vụ · D. RM luôn tốt hơn EDF trong mọi trường hợp::B. Không chứng minh được đảm bảo bằng ngưỡng RM, vì 2(√2 − 1) ≈ 0,828 < 0,85 (Chương 7, mục 8)

Câu 21: Trong MESI, một CPU đọc địa chỉ X mà không có cache khác giữ bản sao. Trạng thái dòng cache là gì? A. M · B. S · C. E · D. I::C. E (Exclusive), vì không có bản sao nào khác (Chương 7, mục 5)

Câu 22: Cách nào ngăn bế tắc hiệu quả nhất khi nhiều tác vụ dùng nhiều khóa? A. Thứ tự lấy khóa toàn cục thống nhất · B. Tăng số lượng khóa · C. Tăng độ ưu tiên của một tác vụ · D. Giảm thời gian giữ khóa xuống 0::A. Thứ tự lấy khóa toàn cục thống nhất, vì phá vỡ điều kiện chờ vòng (Chương 2, mục 5; Chương 7)

Câu 23: Watchdog được làm mới trong ngắt định kỳ, trong khi luồng chính bị treo. Hệ quả nguy hiểm nhất là gì? A. Hệ thống luôn khởi động lại ngay · B. Watchdog không phát hiện được lỗi treo luồng chính · C. Ngắt tự động dừng luồng chính · D. Flash bị giảm dung lượng::B. Watchdog không phát hiện được lỗi treo luồng chính, vì nó vẫn thấy được làm mới (Đề A câu 27; Chương 2, mục 6)

Câu 24: Thời gian đáp ứng trung bình 10 ms, nhưng một lần đạt 60 ms với deadline cứng 50 ms. Kết luận nào đúng? A. Đạt, vì trung bình dưới deadline · B. Đạt nếu đa số lần đúng hạn · C. Chưa đạt yêu cầu thời gian thực cứng · D. Chỉ cần kiểm tra RAM::C. Chưa đạt yêu cầu thời gian thực cứng, vì một lần vượt hạn cứng là thất bại (Revision tr.14; Đề A câu 30)

Câu 25: Pin 290 mAh. Chu kỳ 10 s: 2 mA trong 1 s, 0,1 mA trong 9 s. Thời gian hoạt động lý tưởng là bao nhiêu? A. 1000 h · B. 290 h · C. 2,9 h · D. 100 h::A. 1000 h, vì I_TB = (2 × 1 + 0,1 × 9) / 10 = 0,29 mA; 290 / 0,29 = 1000 h (Revision tr.22, mở rộng)

Câu 26: Backlog 240 gói, nút tiếp tục sinh 3 gói/s. Muốn dọn hết trong 30 s, tốc độ gửi tối thiểu là bao nhiêu? A. 8 gói/s · B. 11 gói/s · C. 3 gói/s · D. 240 gói/s::B. 11 gói/s, vì 240 / 30 + 3 = 11 (Revision tr.20, mở rộng)

Câu 27: Để cô lập ảnh hưởng của một thay đổi phần mềm khi so sánh hai phiên bản, cần giữ cố định yếu tố nào? A. Chỉ đổi phần cứng · B. Phần cứng, đầu vào và tải như nhau, phát lại cùng chuỗi đầu vào · C. Đổi đồng thời mọi thứ · D. Không đo đạc gì::B. Phần cứng, đầu vào và tải như nhau, vì chỉ mã là biến số (Revision tr.24; Đề B câu 30)

Câu 28: Trong các yêu cầu sau, yêu cầu nào có thể kiểm thử được? A. Hệ thống phải ổn định · B. Giao diện phải đẹp · C. Phản hồi ≤ 20 ms trong 95% trường hợp với tải 50 gói/s · D. Hệ thống phải thông minh::C. Phản hồi ≤ 20 ms trong 95% trường hợp với tải 50 gói/s, vì có số đo, tải và ngưỡng (Chương 9, mục 1)

Câu 29: Rủi ro có mức nghiêm trọng S = 8, khả năng xảy ra O = 3, khó phát hiện D = 5. Chỉ số RPN là bao nhiêu? A. 16 · B. 80 · C. 120 · D. 150::C. 120, vì RPN = S × O × D = 8 × 3 × 5 (Chương 9, mục 6)

Câu 30: Cửa thoát hiểm cần mở khi mất nguồn để đảm bảo an toàn người. Loại thiết kế nào phù hợp? A. Fail-secure · B. Fail-safe · C. Fail-random · D. Fail-silent::B. Fail-safe, vì khi lỗi hệ thống chuyển về trạng thái an toàn cho người (Chương 9, mục 7)
