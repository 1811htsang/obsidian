#flashcards/ce224/xB4

Câu 1: ADC 12 bit, Vref = 4,096 V. Vin = 3,3 V thì mã ADC (lấy phần nguyên) là bao nhiêu? A. 3200 · B. 3300 · C. 3400 · D. 330::B. 3300, vì q = 4,096 / 4096 = 1 mV; 3,3 / 0,001 = 3300

Câu 2: Timer 8 bit (M = 256), tick 2 µs. Lần chụp trước là 190, lần chụp sau là 30. Khoảng thời gian là bao nhiêu? A. 96 µs · B. 160 µs · C. 216 µs · D. 192 µs::D. 192 µs, vì (30 − 190) mod 256 = 96 nhịp; 96 × 2 µs = 192 µs

Câu 3: Timer tick 1 µs, chu kỳ tín hiệu 500 µs, mức cao kéo dài 125 µs. Duty cycle là bao nhiêu? A. 25% · B. 50% · C. 12,5% · D. 75%::A. 25%, vì 125 / 500 = 25%

Câu 4: Cache ánh xạ trực tiếp 8 dòng, mỗi khối 32 byte. Địa chỉ 1024 thuộc dòng nào? A. 4 · B. 2 · C. 0 · D. 6::C. 0, vì ⌊1024 / 32⌋ = 32 và 32 mod 8 = 0

Câu 5: Cache ban đầu rỗng, khối 32 byte. Đọc tuần tự địa chỉ 0 đến 95. Tỷ lệ trúng là bao nhiêu? A. 90% · B. 99% · C. 96,875% · D. 3,125%::C. 96,875%, vì có 3 khối, mỗi khối trượt 1 lần; 93 trên 96 lần đọc trúng

Câu 6: UART 8N1 truyền 20 byte ở 38400 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu? A. 2,6 ms · B. 5,21 ms · C. 10,4 ms · D. 0,52 ms::B. 5,21 ms, vì 20 × 10 = 200 bit; 200 / 38400 ≈ 5,21 ms

Câu 7: I2C 400 kHz, đọc 1 byte theo trình tự: địa chỉ ghi, thanh ghi, địa chỉ đọc, 1 byte dữ liệu (mỗi byte có ACK). Bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu? A. 45 µs · B. 18 µs · C. 180 µs · D. 90 µs::D. 90 µs, vì 4 byte × 9 xung = 36 xung; 36 / 400 kHz = 90 µs

Câu 8: SPI 2 MHz, song công, truyền 4 byte mỗi chiều. Thời gian là bao nhiêu? A. 16 µs · B. 8 µs · C. 32 µs · D. 4 µs::A. 16 µs, vì 4 byte × 8 xung = 32 xung; 32 / 2 MHz = 16 µs

Câu 9: Polling mỗi 8 ms, cần 3 mẫu liên tiếp để xác nhận, xử lý 5 ms, đầu ra 2 ms. Cận trên thời gian đáp ứng là bao nhiêu? A. 31 ms · B. 24 ms · C. 29 ms · D. 36 ms::A. 31 ms, vì 8 × 3 + 5 + 2 = 31

Câu 10: Polling chu kỳ T, cần 2 mẫu xác nhận, xử lý 3 ms, đầu ra 1 ms. Hạn 30 ms. Chu kỳ T lớn nhất (số nguyên) để đạt hạn là bao nhiêu? A. 15 ms · B. 14 ms · C. 13 ms · D. 12 ms::C. 13 ms, vì 2T + 3 + 1 ≤ 30, suy ra T ≤ 13

Câu 11: Hàng đợi có 240 gói. Nút sinh 1 gói/s, mạng gửi được 9 gói/s. Thời gian để dọn hết hàng đợi là bao nhiêu? A. 24 s · B. 30 s · C. 60 s · D. 20 s::B. 30 s, vì 240 / (9 − 1) = 30

Câu 12: Mạng mất 45 s, nút sinh 3 gói/s, mỗi gói 30 byte. Cần ít nhất bao nhiêu byte để lưu hết? A. 1350 byte · B. 2700 byte · C. 3000 byte · D. 4050 byte::D. 4050 byte, vì 45 × 3 = 135 gói; 135 × 30 = 4050 byte

Câu 13: Pin lý tưởng 600 mAh, dòng trung bình 1,5 mA. Thời gian hoạt động lý tưởng là bao nhiêu? A. 400 h · B. 900 h · C. 40 h · D. 4 h::A. 400 h, vì 600 / 1,5 = 400

Câu 14: Chu kỳ 10 s: 10 mA trong 1 s, 0,5 mA trong 9 s. Dòng trung bình là bao nhiêu? A. 5,25 mA · B. 1,45 mA · C. 0,95 mA · D. 10,5 mA::B. 1,45 mA, vì (10 × 1 + 0,5 × 9) / 10 = 1,45

Câu 15: Thiết bị ở câu 14 hoạt động 24 h. Điện lượng tiêu thụ là bao nhiêu? A. 12 mAh · B. 24 mAh · C. 34,8 mAh · D. 120 mAh::C. 34,8 mAh, vì 1,45 × 24 = 34,8

Câu 16: UART 8N1 ở 1200 bit/s, gửi bản tin 4 byte. Thời gian truyền là bao nhiêu? A. 3,33 ms · B. 8,33 ms · C. 0,83 ms · D. 33,3 ms::D. 33,3 ms, vì 4 × 10 = 40 bit; 40 / 1200 ≈ 33,3 ms

Câu 17: Bus phục vụ độc quyền A trong 7 µs, sau đó B trong 5 µs. B yêu cầu bus ngay khi A bắt đầu. Bỏ qua chi phí chuyển. B hoàn tất sau bao lâu? A. 5 µs · B. 12 µs · C. 7 µs · D. 2 µs::B. 12 µs, vì B chờ 7 µs rồi dùng 5 µs (Đề A câu 14)

Câu 18: Tổng tải CPU định kỳ là 85%. Kết luận nào đúng? A. Không tự bảo đảm mọi tác vụ đúng hạn; cần kiểm tra lịch · B. Đảm bảo vì tải dưới 100% · C. Đảm bảo vì có nhiều tác vụ · D. Không bao giờ đảm bảo đúng hạn::A. Không tự bảo đảm mọi tác vụ đúng hạn, vì tải dưới 100% chưa đủ để kết luận (Revision tr.14)

Câu 19: Tác vụ phát hành lúc 3 ms, hoàn tất lúc 12 ms. Thời gian đáp ứng R là bao nhiêu? A. 15 ms · B. 12 ms · C. 9 ms · D. 3 ms::C. 9 ms, vì R = 12 − 3 (Revision tr.14)

Câu 20: Tác vụ bắt đầu lúc 0, 9, 21, 30 ms. So với lịch lý tưởng 0, 10, 20, 30 ms, độ lệch tuyệt đối lớn nhất là bao nhiêu? A. 2 ms · B. 9 ms · C. 11 ms · D. 1 ms::D. 1 ms, vì các độ lệch là 0, 1, 1, 0 (Đề A câu 21)

Câu 21: Pipeline 3 tầng mất 5, 3 và 2 ms. Khoảng cách giữa hai kết quả liên tiếp khi pipeline đã đầy là bao nhiêu? A. 5 ms · B. 3 ms · C. 10 ms · D. 2 ms::A. 5 ms, vì khoảng ra bằng tầng chậm nhất, max(5, 3, 2) = 5 (Revision tr.18–19)

Câu 22: Chương trình có 30 ms tuần tự và 60 ms chia đều cho hai lõi. Bỏ qua chi phí phối hợp. Thời gian mới là bao nhiêu? A. 30 ms · B. 60 ms · C. 90 ms · D. 45 ms::B. 60 ms, vì 30 + 60 / 2 = 60 (Đề B câu 24)

Câu 23: Nếu lỗi SPI do chọn sai cạnh lấy mẫu, cần kiểm tra cặp thông số nào trước? A. Địa chỉ IP và cổng · B. Độ phân giải và điện áp ADC · C. CPOL và CPHA · D. Bit đầu và bit dừng UART::C. CPOL và CPHA, vì hai thông số này quyết định cạnh lấy mẫu (Đề A câu 15)

Câu 24: Bản tin 12 byte chứa header, 36 byte là nội dung (tổng 48 byte). Tỷ lệ byte hữu ích trong gói là bao nhiêu? A. 25% · B. 33% · C. 50% · D. 75%::D. 75%, vì 36 / 48 = 75% (Đề B câu 15)

Câu 25: DMA vừa ghi xong dữ liệu mới vào RAM, dòng cache cũ vẫn hợp lệ. Cần làm gì trước khi CPU đọc? A. Đọc lại chính dòng cache cũ · B. Vô hiệu hóa dòng cache cũ liên quan · C. Tắt ngắt rồi đọc ngay · D. Ghi số 0 vào vùng nhận::B. Vô hiệu hóa dòng cache cũ liên quan, để CPU nạp dữ liệu mới từ RAM (Đề B câu 14)

Câu 26: Để tránh deadlock khi hai tác vụ cùng cần hai khóa K1 và K2, cách đúng là gì? A. Mọi tác vụ lấy K1 trước K2 · B. Tăng độ ưu tiên một tác vụ · C. Tăng kích thước ngăn xếp · D. Giữ khóa lâu hơn::A. Mọi tác vụ lấy K1 trước K2, tức là thứ tự khóa toàn cục, vì phá vỡ điều kiện chờ vòng (Đề B câu 19)

Câu 27: Watchdog được làm mới trong ngắt định kỳ dù luồng chính đã treo. Hệ quả đáng lo nhất là gì? A. Hệ thống luôn khởi động lại ngay · B. Ngắt dừng luồng chính · C. Watchdog có thể bỏ sót lỗi treo luồng chính · D. Dung lượng Flash giảm::C. Watchdog có thể bỏ sót lỗi treo luồng chính, vì nó vẫn thấy được làm mới (Đề A câu 27)

Câu 28: Ba nút cùng gửi 80 byte mỗi 200 ms. Bên nhận phải xử lý tổng cộng bao nhiêu byte mỗi giây? A. 400 byte/s · B. 4800 byte/s · C. 240 byte/s · D. 1200 byte/s::D. 1200 byte/s, vì 3 × 5 lần mỗi giây × 80 byte (Đề B câu 28)

Câu 29: Khi thử mất điện giữa lúc lưu cấu hình, tiêu chí nào kiểm tra đúng khả năng phục hồi? A. Khởi động lại với bản cũ hoặc bản mới hợp lệ · B. CPU không nóng lên · C. Đèn nguồn tắt ngay · D. Ghi được nhiều byte hơn::A. Khởi động lại với bản cũ hoặc bản mới hợp lệ, vì đó là tiêu chí phục hồi an toàn (Đề B câu 29)

Câu 30: Bộ đệm FIFO ban đầu rỗng, các phần tử được lấy ra theo thứ tự nào? A. Phần tử mới nhất trước · B. Phần tử cũ nhất trước · C. Phần tử ngẫu nhiên · D. Phần tử cuối hàng trước::B. Phần tử cũ nhất trước, vì FIFO là vào trước ra trước (Đề A câu 18)

Câu 31: Sau khi sửa một lỗi phần mềm, để kiểm tra hai phiên bản công bằng, cần làm gì? A. Chỉ xem kích thước tệp · B. Dùng hai tải chưa đo · C. Phát lại cùng chuỗi đầu vào trên cùng bo mạch · D. Thay cả cảm biến và chương trình::C. Phát lại cùng chuỗi đầu vào trên cùng bo mạch, để chỉ mã là biến số (Đề A câu 29)

Câu 32: Chu kỳ 1 ms, tick 1 µs. Số nhịp timer trong một chu kỳ là bao nhiêu? A. 100 · B. 500 · C. 10000 · D. 1000::D. 1000, vì 1 ms / 1 µs = 1000 nhịp (Revision tr.6)

Câu 33: Một cờ đơn (flag) trong ISR cho biết điều gì? A. Ít nhất một sự kiện đã xảy ra · B. Đúng ba sự kiện đã xảy ra · C. Thời điểm sự kiện · D. Thứ tự các sự kiện::A. Ít nhất một sự kiện đã xảy ra, vì cờ đơn không lưu số lượng, thời điểm hay thứ tự (Revision tr.16)

Câu 34: Tác vụ phát hành lúc 7 ms, hoàn tất lúc 20 ms. Thời gian đáp ứng là bao nhiêu? A. 27 ms · B. 13 ms · C. 7 ms · D. 20 ms::B. 13 ms, vì 20 − 7 = 13 (Revision tr.14)

Câu 35: Tác vụ phát hành lúc 7 ms, deadline tương đối 10 ms. Deadline tuyệt đối là bao nhiêu? A. 10 ms · B. 7 ms · C. 17 ms · D. 3 ms::C. 17 ms, vì 7 + 10 (Revision tr.14)

Câu 36: Pipeline có hai tầng 2 ms và 5 ms, bắt đầu từ lúc 7 ms (mẫu 1 vào lúc 7 ms). Kết quả thứ 3 hoàn tất lúc nào? A. 12 ms · B. 15 ms · C. 7 ms · D. 17 ms::D. 17 ms, vì latency = 2 + 5 = 7 ms; khoảng ra = 5 ms; kết quả thứ 3 lúc 7 + 2 × 5 = 17 ms (Revision tr.18)

Câu 37: Hệ thống yêu cầu mọi lần trễ hạn là lỗi. Trong một lần đo, một lần trễ hạn xảy ra dù trung bình thấp. Kết luận nào đúng? A. Đạt vì trung bình thấp · B. Chưa đạt yêu cầu · C. Đạt nếu đa số lần đúng hạn · D. Tùy trường hợp::B. Chưa đạt yêu cầu, vì hệ hard real-time coi một lần trễ là thất bại (Đề A câu 30)

Câu 38: ADC 12 bit. Kiểm thử biên nên dùng hai đầu vào nào? A. 0 V và Vref (mã 0 và 4095) · B. 0 V và mã 4096 · C. Mã 1 và mã 4094 · D. Vref và 0 đảo lại::A. 0 V và Vref (mã 0 và 4095), vì đó là hai đầu của dải 12 bit (Revision tr.4–5)

Câu 39: Hàng đợi sự kiện có backlog 180 gói. Sinh thêm 2 gói/s, cần dọn trong 20 s. Tốc độ gửi tối thiểu là bao nhiêu? A. 9 gói/s · B. 10 gói/s · C. 11 gói/s · D. 13 gói/s::C. 11 gói/s, vì 2 + 180 / 20 = 11 (Revision mở rộng tr.20)

Câu 40: Yêu cầu phản hồi không quá 50 ms. Chu kỳ phân tích R_max = 30 ms. Kết luận nào đúng? A. Không đạt · B. Chưa đủ dữ kiện · C. Đạt nhưng không có dự phòng · D. Đạt với dự phòng 20 ms::D. Đạt với dự phòng 20 ms, vì 30 ≤ 50 và 50 − 30 = 20 (Revision tr.24)
