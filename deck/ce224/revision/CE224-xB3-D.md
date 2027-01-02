#flashcards/ce224/xB3

Câu 1: ADC 10 bit, Vref = 5 V. Vin = 2,5 V thì mã ADC (lấy phần nguyên) là bao nhiêu? A. 511 · B. 256 · C. 512 · D. 1024::C. 512, vì q = 5/1024; 2,5 / q = 512

Câu 2: Timer 8 bit (M = 256), tick 1 µs. Lần chụp trước là 250, lần chụp sau là 5. Khoảng thời gian là bao nhiêu? A. 11 µs · B. 245 µs · C. 255 µs · D. 256 µs::A. 11 µs, vì (5 − 250) mod 256 = 11 nhịp × 1 µs (có tràn)

Câu 3: UART 8N1 truyền 16 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu? A. 1,67 ms · B. 10 ms · C. 13,3 ms · D. 16,67 ms::D. 16,67 ms, vì 16 × 10 = 160 bit; 160 / 9600 ≈ 16,67 ms

Câu 4: Bản tin 16 byte UART 8N1 được gửi mỗi 200 ms. Tỷ lệ đường truyền bận là bao nhiêu? A. 4,17% · B. 8,33% · C. 16,7% · D. 0,83%::B. 8,33%, vì 16,67 ms / 200 ms ≈ 8,33%

Câu 5: Cache ánh xạ trực tiếp 8 dòng, mỗi khối 16 byte. Địa chỉ 200 thuộc dòng nào? A. 4 · B. 12 · C. 8 · D. 0::A. 4, vì ⌊200 / 16⌋ = 12 và 12 mod 8 = 4

Câu 6: Cache ban đầu rỗng, khối 16 byte. Đọc tuần tự địa chỉ 0 đến 63. Tỷ lệ trúng là bao nhiêu? A. 75% · B. 96% · C. 93,75% · D. 6,25%::C. 93,75%, vì có 4 khối; mỗi khối trượt 1 lần, 60 trên 64 lần đọc trúng

Câu 7: Tác vụ A: C = 1 ms, T = 5 ms. Tác vụ B: C = 2 ms, T = 10 ms. Tổng tải CPU là bao nhiêu? A. 20% · B. 40% · C. 60% · D. 30%::B. 40%, vì 1/5 + 2/10 = 0,4

Câu 8: Tác vụ phát hành lúc 12 ms, deadline tương đối 8 ms. Deadline tuyệt đối là bao nhiêu? A. 8 ms · B. 12 ms · C. 4 ms · D. 20 ms::D. 20 ms, vì 12 + 8 (Revision tr.14)

Câu 9: Đọc cảm biến theo chu kỳ 10 ms, cần 2 mẫu liên tiếp để xác nhận, xử lý 2 ms, đầu ra 1 ms. Cận trên thời gian đáp ứng là bao nhiêu? A. 23 ms · B. 21 ms · C. 20 ms · D. 25 ms::A. 23 ms, vì 10 × 2 + 2 + 1 = 23 (Revision tr.24)

Câu 10: Pipeline 3 tầng mất 3, 4 và 2 ms. Kết quả thứ 3 hoàn tất lúc nào (tính từ lúc mẫu 1 vào, pipeline không bị nghẽn)? A. 13 ms · B. 15 ms · C. 17 ms · D. 21 ms::C. 17 ms, vì latency = 3 + 4 + 2 = 9 ms; khoảng ra = 4 ms; kết quả thứ 3 ra lúc 9 + 2 × 4 = 17 ms

Câu 11: Hàng đợi có 120 gói. Nút sinh 2 gói/s, mạng gửi được 6 gói/s. Thời gian để dọn hết hàng đợi là bao nhiêu? A. 60 s · B. 20 s · C. 15 s · D. 30 s::D. 30 s, vì 120 / (6 − 2) = 30 (Revision tr.20)

Câu 12: Mạng mất 90 s, nút sinh 2 gói/s, mỗi gói 40 byte. Cần ít nhất bao nhiêu byte để lưu hết? A. 3600 byte · B. 7200 byte · C. 1800 byte · D. 14400 byte::B. 7200 byte, vì 90 × 2 × 40 (Revision tr.20)

Câu 13: Pin lý tưởng 800 mAh, dòng trung bình 2 mA. Thời gian hoạt động lý tưởng là bao nhiêu? A. 400 h · B. 1600 h · C. 40 h · D. 4 h::A. 400 h, vì 800 / 2 (Revision tr.22)

Câu 14: Chu kỳ 20 s: 4 mA trong 2 s, 0,2 mA trong 18 s. Dòng trung bình là bao nhiêu? A. 0,4 mA · B. 4,2 mA · C. 0,58 mA · D. 2,3 mA::C. 0,58 mA, vì (4 × 2 + 0,2 × 18) / 20 = 11,6 / 20 = 0,58 (Revision tr.22)

Câu 15: Thiết bị ở câu 14 cần hoạt động 30 ngày (720 h). Dung lượng pin tối thiểu (lý tưởng) là bao nhiêu? A. 200 mAh · B. 500 mAh · C. 300 mAh · D. 418 mAh::D. 418 mAh, vì 0,58 × 720 ≈ 418 mAh (Revision tr.22)

Câu 16: I2C 100 kHz, gửi 3 byte (địa chỉ, thanh ghi, dữ liệu), mỗi byte có ACK. Bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu? A. 135 µs · B. 270 µs · C. 90 µs · D. 30 µs::B. 270 µs, vì 3 × 9 = 27 xung; 27 / 100 kHz = 270 µs (Revision tr.10)

Câu 17: Bus phục vụ độc quyền A trong 12 µs, sau đó B trong 9 µs. B yêu cầu bus ngay khi A bắt đầu. Bỏ qua chi phí chuyển. B hoàn tất sau bao lâu? A. 21 µs · B. 9 µs · C. 12 µs · D. 3 µs::A. 21 µs, vì B chờ 12 µs rồi dùng 9 µs (Đề A câu 14)

Câu 18: SPI 16 bit mỗi chiều, song công, xung clock 1 MHz. Thời gian truyền là bao nhiêu? A. 8 µs · B. 32 µs · C. 16 µs · D. 4 µs::C. 16 µs, vì 16 xung / 1 MHz (Revision tr.10–11)

Câu 19: Nhiều sự kiện có thể đến trước khi tác vụ chạy, và cần giữ thứ tự cùng dấu thời gian của từng sự kiện. Cấu trúc phù hợp nhất là gì? A. Cờ đơn · B. Biến đếm · C. Ngắt · D. Hàng đợi::D. Hàng đợi, vì giữ từng sự kiện theo thứ tự cùng dấu thời gian (Revision tr.16–17)

Câu 20: Hệ thống có tổng tải CPU định kỳ 90%. Kết luận nào đúng? A. Đảm bảo mọi tác vụ đúng hạn vì tải dưới 100% · B. Không tự bảo đảm mọi tác vụ đúng hạn; cần kiểm tra lịch · C. Đảm bảo mọi tác vụ đúng hạn vì có nhiều tác vụ · D. Không bao giờ đảm bảo đúng hạn::B. Không tự bảo đảm mọi tác vụ đúng hạn, vì tải dưới 100% chưa đủ để kết luận (Revision tr.14)

Câu 21: Tác vụ bắt đầu lúc 0, 12, 21, 30 ms. So với lịch lý tưởng 0, 10, 20, 30 ms, độ lệch tuyệt đối lớn nhất là bao nhiêu? A. 1 ms · B. 3 ms · C. 2 ms · D. 12 ms::C. 2 ms, vì các độ lệch là 0, 2, 1, 0 (Đề A câu 21)

Câu 22: Pipeline 3 tầng mất 2, 5 và 3 ms. Khoảng cách giữa hai kết quả liên tiếp khi pipeline đã đầy là bao nhiêu? A. 5 ms · B. 10 ms · C. 3 ms · D. 2 ms::A. 5 ms, vì khoảng ra bằng tầng chậm nhất, max(2, 5, 3) = 5 (Revision tr.18–19)

Câu 23: Chương trình có 30 ms tuần tự và 60 ms chia đều cho ba lõi. Bỏ qua chi phí phối hợp. Thời gian mới là bao nhiêu? A. 30 ms · B. 60 ms · C. 90 ms · D. 50 ms::D. 50 ms, vì 30 + 60 / 3 (Đề B câu 24)

Câu 24: Một đường truyền chỉ cho phép hai đầu luân phiên phát trên cùng kênh. Đây là kiểu truyền nào? A. Đơn công · B. Bán song công · C. Song công toàn phần · D. Phát quảng bá một chiều::B. Bán song công, vì hai đầu luân phiên phát trên một kênh (Đề B câu 12)

Câu 25: CPU có cache không nhất quán với DMA. DMA vừa ghi xong vào RAM, dòng cache cũ vẫn hợp lệ. Cần làm gì trước khi CPU đọc? A. Vô hiệu hóa dòng cache cũ liên quan · B. Đọc lại chính dòng cache cũ · C. Tắt ngắt rồi đọc ngay · D. Ghi số 0 vào vùng nhận::A. Vô hiệu hóa dòng cache cũ liên quan, để CPU nạp dữ liệu mới từ RAM (Đề B câu 14)

Câu 26: Máy có ba trạng thái X, Y, Z. Mỗi xung chuyển X → Y → Z → X. Bắt đầu ở Y, sau 5 xung máy ở trạng thái nào? A. Y · B. Z · C. X · D. Không xác định::C. X, vì chuỗi là Y → Z → X → Y → Z → X (Đề B câu 16)

Câu 27: Tác vụ A phát hành lúc 0, cần 4 ms CPU, deadline tương đối 6 ms. Tác vụ B ưu tiên cao hơn phát hành lúc 2 ms, cần 3 ms. A hoàn tất lúc 7 ms. Kết luận nào đúng? A. Đúng hạn · B. Trễ 2 ms · C. Trễ 3 ms · D. Trễ 1 ms::D. Trễ 1 ms, vì R = 7 − 0 = 7 ms, vượt deadline 6 ms một khoảng 1 ms (Revision tr.14)

Câu 28: Để cận đáp ứng không vượt 50 ms, với N = 2 mẫu, xử lý 4 ms và đầu ra 3 ms, chu kỳ lấy mẫu T lớn nhất (số nguyên) là bao nhiêu? A. 25 ms · B. 21 ms · C. 22 ms · D. 43 ms::B. 21 ms, vì 2T + 7 ≤ 50, suy ra T ≤ 21,5 (Revision tr.24)

Câu 29: Timer tick 0,5 µs, mức cao kéo dài 300 nhịp. Thời gian mức cao là bao nhiêu? A. 600 µs · B. 75 µs · C. 150 µs · D. 300 µs::C. 150 µs, vì 300 × 0,5 µs (Revision tr.6)

Câu 30: Để kiểm tra cận trễ lớn nhất của hệ lấy mẫu định kỳ, ca thử nên làm gì? A. Đặt sự kiện ngay sau mốc lấy mẫu · B. Đặt sự kiện ngẫu nhiên · C. Đặt sự kiện ngay trước mốc đọc đầu tiên rồi dừng thử · D. Bỏ qua ca thử này::A. Đặt sự kiện ngay sau mốc lấy mẫu, vì đó là trường hợp trễ nhất phải chờ thêm các chu kỳ xác nhận (Revision tr.24)

Câu 31: Yêu cầu nào có thể xác minh trực tiếp bằng phép đo? A. Hệ thống phải rất nhanh · B. Thiết bị nên ít hao pin · C. Phần mềm phải dễ dùng · D. Với tải 50 gói/s, 95% phản hồi ≤ 20 ms trong 1 giờ::D. Với tải 50 gói/s, 95% phản hồi ≤ 20 ms trong 1 giờ, vì có tải, khoảng quan sát và ngưỡng đo (Đề B câu 30)

Câu 32: Nút IoT mất mạng 90 s, sinh 2 bản ghi/s. Cần ít nhất bao nhiêu chỗ trống để lưu hết? A. 90 · B. 180 · C. 45 · D. 360::B. 180, vì 90 × 2 = 180 bản ghi (Đề A câu 25)

Câu 33: Hàng đợi FIFO. Phần tử nào được lấy ra tiếp theo? A. Phần tử vào sớm nhất · B. Phần tử vào muộn nhất · C. Phần tử ngẫu nhiên · D. Phần tử cuối hàng::A. Phần tử vào sớm nhất, vì FIFO là vào trước ra trước (Đề A câu 18)

Câu 34: Chu kỳ tín hiệu 1250 µs. Tần số là bao nhiêu? A. 8 kHz · B. 80 Hz · C. 800 Hz · D. 1,25 kHz::C. 800 Hz, vì f = 1 / 1250 µs (Revision tr.6)

Câu 35: Chu kỳ 1 ms, duty 20%. Thời gian mức cao là bao nhiêu? A. 20 µs · B. 2 ms · C. 800 µs · D. 200 µs::D. 200 µs, vì 0,2 × 1 ms (Revision tr.6)

Câu 36: DMA đang ghi vào một vùng nhớ, CPU cần xử lý khối dữ liệu trước đó. Cách tổ chức tốt nhất là gì? A. Đọc vùng đang ghi từ cuối lên · B. Dùng hai vùng và đổi vai khi DMA hoàn tất · C. Cho CPU xóa vùng DMA đang dùng · D. Bỏ tín hiệu hoàn tất::B. Dùng hai vùng và đổi vai khi DMA hoàn tất, để CPU xử lý vùng cũ trong khi DMA ghi vùng mới (Đề A câu 12)

Câu 37: Truyền 24 byte UART 8N1 ở 115200 bit/s. Thời gian truyền là bao nhiêu? A. 0,21 ms · B. 20,8 ms · C. 2,08 ms · D. 4,17 ms::C. 2,08 ms, vì 24 × 10 = 240 bit; 240 / 115200 ≈ 2,08 ms (Revision tr.10–11)

Câu 38: Trong pipeline, nhịp kết quả liên tiếp được quyết định bởi gì? A. Tầng chậm nhất · B. Tầng nhanh nhất · C. Tổng thời gian các tầng · D. Không tầng nào::A. Tầng chậm nhất, vì mỗi tầng phải chờ tầng chậm nhất hoàn tất (Revision tr.18)

Câu 39: Bộ nhận phát hiện CRC sai. Kết luận nào có cơ sở nhất? A. Dữ liệu chắc chắn được mã hóa · B. Biết chính xác bit bị lỗi · C. CRC có thể sửa mọi lỗi · D. Khung không vượt qua kiểm tra toàn vẹn::D. Khung không vượt qua kiểm tra toàn vẹn, vì CRC sai chỉ cho biết khung không hợp lệ, không cho biết bit lỗi ở đâu (Đề A câu 13)

Câu 40: Để cô lập ảnh hưởng của thay đổi mã khi so sánh hai phiên bản, cách đúng là gì? A. Đổi phần cứng · B. Phát lại cùng chuỗi đầu vào trên cùng bo mạch · C. Đổi cảm biến · D. Đổi tải::B. Phát lại cùng chuỗi đầu vào trên cùng bo mạch, để chỉ còn mã là biến số (Đề A câu 29)
