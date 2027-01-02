#flashcards/ce224/xA1

Câu 1: ADC 8 bit có bao nhiêu mức mã? A. 128 · B. 256 · C. 512 · D. 8::B. 256, vì 2^8 = 256

Câu 2: Với công thức q = Vref / 2^N, khi Vref giảm (N giữ nguyên) thì bước lượng tử q thế nào? A. Tăng · B. Giảm · C. Không đổi · D. Bằng 0::B. Giảm, vì q tỷ lệ thuận với Vref

Câu 3: ADC 8 bit, Vref = 2,56 V. Bước lượng tử q là bao nhiêu? A. 10 mV · B. 1 mV · C. 100 mV · D. 2,56 mV::A. 10 mV, vì q = 2,56 / 256 = 0,01 V

Câu 4: Cùng ADC 8 bit, Vref = 2,56 V, Vin = 1,23 V. Mã ADC (lấy phần nguyên) là bao nhiêu? A. 123 · B. 124 · C. 12 · D. 1230::A. 123, vì 1,23 / 0,01 = 123

Câu 5: Bộ đếm 4 bit đang ở 14. Sau 3 xung tăng (đếm vòng), giá trị là bao nhiêu? A. 1 · B. 2 · C. 17 · D. 3::A. 1, vì (14 + 3) mod 16 = 1

Câu 6: Cache ánh xạ trực tiếp 4 dòng, mỗi khối 8 byte, cache rỗng. Địa chỉ 37 vào dòng nào? A. Dòng 0 · B. Dòng 1 · C. Dòng 2 · D. Dòng 3::A. Dòng 0, vì ⌊37/8⌋ = 4 và 4 mod 4 = 0

Câu 7: UART 8N1 truyền 4 byte ở 19200 bit/s, bỏ qua phụ phí. Thời gian là bao nhiêu? A. 2,08 ms · B. 4,17 ms · C. 0,21 ms · D. 20,8 ms::A. 2,08 ms, vì 4 × 10 = 40 bit; 40 / 19200 ≈ 2,08 ms

Câu 8: I2C ở 100 kHz, đọc 3 byte, mỗi byte có ACK, bỏ qua START/STOP. Thời gian các xung SCL là bao nhiêu? A. 270 µs · B. 300 µs · C. 240 µs · D. 30 µs::A. 270 µs, vì 3 × 9 = 27 xung; 27 × 10 µs = 270 µs

Câu 9: Timer có tick 0,5 µs, một chu kỳ gồm 200 nhịp. Tần số là bao nhiêu? A. 10 kHz · B. 5 kHz · C. 2 kHz · D. 100 kHz::A. 10 kHz, vì T = 200 × 0,5 µs = 100 µs và f = 1 / 100 µs

Câu 10: Mức cao kéo dài 25 µs, chu kỳ 100 µs. Duty cycle là bao nhiêu? A. 25% · B. 75% · C. 4% · D. 250%::A. 25%, vì D = 25 / 100 × 100%

Câu 11: Timer 8 bit (M = 256). Lần chụp đầu là 240, lần chụp sau là 10. Số nhịp giữa hai lần chụp là bao nhiêu? A. 26 · B. 230 · C. 250 · D. 246::A. 26, vì (10 − 240) mod 256 = 26 (có tràn)

Câu 12: Bus địa chỉ có chức năng gì? A. Truyền giá trị dữ liệu · B. Chọn ô nhớ hoặc thiết bị ngoại vi · C. Báo ngắt · D. Đọc/ghi::B. Chọn ô nhớ hoặc thiết bị ngoại vi (Chương 2, mục 1)

Câu 13: Bus dữ liệu mang gì? A. Địa chỉ ô nhớ · B. Tín hiệu điều khiển · C. Giá trị thông tin được trao đổi · D. Xung đồng hồ::C. Giá trị thông tin được trao đổi (Chương 2, mục 1)

Câu 14: Bus điều khiển mang gì? A. Địa chỉ · B. Dữ liệu · C. Tín hiệu đọc/ghi, ngắt, chờ · D. Điện áp nguồn::C. Tín hiệu đọc/ghi, ngắt, chờ (Chương 2, mục 1)

Câu 15: Nhược điểm chính của kết nối điểm-điểm so với bus dùng chung là gì? A. Có tranh chấp đường truyền · B. Số đường dây tăng nhanh theo số thiết bị · C. Khó gắn thêm thiết bị · D. Chậm hơn::B. Số đường dây tăng nhanh theo số thiết bị (Chương 2, mục 1)

Câu 16: Nhược điểm chính của polling so với ngắt là gì? A. Lãng phí tài nguyên CPU · B. Khó lập trình · C. Phản hồi nhanh hơn · D. Tiêu thụ ít điện hơn::A. Lãng phí tài nguyên CPU (Chương 2, mục 3)

Câu 17: Truy cập liên tiếp các ô nhớ liền kề thể hiện tính chất gì? A. Cục bộ thời gian · B. Xung đột · C. Cục bộ không gian · D. Song song hóa::C. Cục bộ không gian (Chương 3, mục 3)

Câu 18: Cache hit nghĩa là gì? A. Dữ liệu cần tìm đã có sẵn trong cache · B. Phải truy cập RAM · C. Bus đang bận · D. Có lỗi phần cứng::A. Dữ liệu cần tìm đã có sẵn trong cache (Chương 3, mục 4)

Câu 19: Valid bit trong cache dùng để làm gì? A. Tăng tốc truy cập · B. Báo dòng cache đã được nạp hợp lệ, tránh đọc dữ liệu rác lúc khởi động · C. Đếm số xung nhịp · D. Chọn nguồn ngắt::B. Báo dòng cache đã được nạp hợp lệ (Chương 3, mục 4)

Câu 20: Địa chỉ 32 bit, cache có 256 tập (set), mỗi khối 16 byte. Số bit Tag là bao nhiêu? A. 20 · B. 16 · C. 12 · D. 24::A. 20, vì Set Index = 8 bit, Block Offset = 4 bit, Tag = 32 − (8 + 4) = 20

Câu 21: Trong máy Mealy, đầu ra phụ thuộc vào gì? A. Chỉ trạng thái · B. Trạng thái hiện tại và đầu vào hiện tại · C. Chỉ đầu vào · D. Không phụ thuộc gì::B. Trạng thái hiện tại và đầu vào hiện tại (Chương 9, mục 2)

Câu 22: Trong máy Moore, đầu ra phụ thuộc vào gì? A. Chỉ đầu vào · B. Chỉ trạng thái · C. Cạnh chuyển · D. Xung đồng hồ::B. Chỉ trạng thái (Chương 9, mục 2)

Câu 23: Điều kiện `if (a || b)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu? A. 2 · B. 3 · C. 4 · D. 8::B. 3, vì n + 1 = 2 + 1 (Chương 9, mục 6)

Câu 24: Định luật Amdahl với p = 0,75, số lõi tiến tới vô hạn. Tốc độ tăng tối đa là bao nhiêu? A. 4 · B. 3 · C. 0,25 · D. 7,5::A. 4, vì 1 / (1 − 0,75) = 4 (Chương 7, mục 1)

Câu 25: Định luật Gustafson với p = 0,5 và n = 2 lõi. Tốc độ tăng là bao nhiêu? A. 1,5 · B. 1 · C. 2 · D. 2,5::A. 1,5, vì S = (1 − p) + p × n = 0,5 + 0,5 × 2 (Chương 7, mục 1)

Câu 26: Trên đường I2C open drain, khi một thiết bị kéo xuống mức thấp còn thiết bị khác thả, đường truyền ở mức nào? A. Thấp (0) · B. Cao (1) · C. Không xác định · D. Trung bình::A. Thấp (0), vì mức 0 luôn thắng trên open drain (Chương 8, mục 4)

Câu 27: Hai nút CAN gửi ID 0x200 và 0x1FF cùng lúc. Khung nào thắng phân xử? A. 0x1FF · B. 0x200 · C. Cả hai cùng thành công · D. Cả hai đều hỏng::A. 0x1FF, vì ID nhỏ hơn thắng (Chương 8, mục 5)

Câu 28: Thiết bị dùng 10 mA trong 1 s và 1 mA trong 4 s, chu kỳ 5 s. Dòng trung bình là bao nhiêu? A. 2,8 mA · B. 5,5 mA · C. 11 mA · D. 1,4 mA::A. 2,8 mA, vì (10 × 1 + 1 × 4) / 5 = 2,8 (Revision tr.22)

Câu 29: Pipeline hai tầng mất 3 ms và 4 ms. Khoảng cách giữa hai kết quả liên tiếp (khi pipeline đã đầy) là bao nhiêu? A. 7 ms · B. 4 ms · C. 3 ms · D. 12 ms::B. 4 ms, vì khoảng ra bằng tầng chậm nhất (Revision tr.18)

Câu 30: Yêu cầu thời gian thực cứng, có một lần vượt deadline. Kết luận đúng là gì? A. Đạt vì đa số lần đúng hạn · B. Chưa đạt yêu cầu · C. Đạt vì trung bình thấp · D. Không ảnh hưởng::B. Chưa đạt yêu cầu, vì hard real-time coi một lần trễ là thất bại (Chương 1, mục 3)
