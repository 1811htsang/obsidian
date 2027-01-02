#flashcards/ce224/xA0

## Phần I. Trắc nghiệm

Câu 1: Điểm khác biệt cốt lõi giữa hệ nhúng và máy tính đa năng (PC) là gì? A. Chạy được nhiều ứng dụng khác nhau · B. Thực hiện một chức năng chuyên biệt, mục đích chính là điều khiển · C. Luôn có màn hình hiển thị · D. Không cần phần mềm::B. Thực hiện một chức năng chuyên biệt, mục đích chính là điều khiển (Chương 1, mục 1)

Câu 2: Trong hệ thời gian thực cứng, khi trễ deadline thì sao? A. Chỉ giảm chất lượng dịch vụ · B. Hệ thống bị coi là thất bại hoàn toàn · C. Hệ thống tự bỏ qua công việc · D. Không ảnh hưởng gì::B. Hệ thống bị coi là thất bại hoàn toàn (Chương 1, mục 3)

Câu 3: ADC 12 bit, Vref = 3,3 V. Bước lượng tử q bằng bao nhiêu? A. 0,806 mV · B. 3,3 mV · C. 0,8 V · D. 0,025 mV::A. 0,806 mV, vì q = 3,3 V / 4096 ≈ 0,806 mV

Câu 4: ADC 10 bit, Vref = 4,096 V, Vin = 1,503 V. Mã ADC (lấy phần nguyên) là bao nhiêu? A. 375 · B. 376 · C. 300 · D. 1024::A. 375, vì q = 4 mV và 1,503 / 0,004 = 375,75 → 375

Câu 5: Bộ đếm 8 bit đang ở 250. Sau 10 xung tăng, giá trị đọc được là bao nhiêu (đếm vòng)? A. 4 · B. 260 · C. 10 · D. 0::A. 4, vì (250 + 10) mod 256 = 4

Câu 6: Cache ánh xạ trực tiếp 4 dòng, mỗi khối 16 byte, cache rỗng. Địa chỉ 66 được đưa vào dòng nào? A. Dòng 0 · B. Dòng 1 · C. Dòng 2 · D. Dòng 3::A. Dòng 0, vì ⌊66/16⌋ = 4 và 4 mod 4 = 0

Câu 7: UART 8N1 truyền 5 byte ở 9600 bit/s, bỏ qua phụ phí. Thời gian truyền là bao nhiêu? A. 5,21 ms · B. 4,80 ms · C. 0,52 ms · D. 480 ms::A. 5,21 ms, vì 5 byte × 10 bit = 50 bit; 50 / 9600 ≈ 5,21 ms

Câu 8: I2C ở 100 kHz, ghi 1 byte dữ liệu (không tính START/STOP). Thời gian của các xung SCL là bao nhiêu? A. 90 µs · B. 80 µs · C. 72 µs · D. 10 µs::A. 90 µs, vì 9 xung (8 bit dữ liệu + 1 ACK) × 10 µs

Câu 9: Timer có tick 2 µs, một chu kỳ PWM gồm 100 nhịp. Tần số là bao nhiêu? A. 5 kHz · B. 500 Hz · C. 50 kHz · D. 2 kHz::A. 5 kHz, vì T = 100 × 2 µs = 200 µs và f = 1 / 200 µs

Câu 10: Mức cao kéo dài 60 µs, chu kỳ 200 µs. Chu kỳ nhiệm vụ (duty) là bao nhiêu? A. 30% · B. 60% · C. 3,3% · D. 300%::A. 30%, vì D = 60 / 200 × 100%

Câu 11: Timer 8 bit (M = 256). Lần chụp trước là 200, lần chụp sau là 20. Số nhịp giữa hai lần chụp là bao nhiêu (có tràn)? A. 76 · B. 180 · C. 220 · D. 256::A. 76, vì (20 − 200) mod 256 = 76

Câu 12: Trên bus dùng chung, tại một thời điểm có bao nhiêu thiết bị được phát dữ liệu? A. Tất cả cùng lúc · B. Chỉ một thiết bị · C. Chỉ CPU được phép đọc · D. Không cần cơ chế phân xử::B. Chỉ một thiết bị, nên cần cơ chế phân xử (Chương 2, mục 1)

Câu 13: Kiến trúc nào có bộ nhớ lệnh và bộ nhớ dữ liệu tách biệt, dùng hai bus riêng? A. Von Neumann · B. Mealy · C. Harvard · D. Moore::C. Harvard (Chương 2, mục 2)

Câu 14: Loại bộ nhớ nào nhanh nhất, tích hợp trên chip và không cần làm tươi? A. SRAM · B. DRAM · C. Flash NAND · D. EEPROM::A. SRAM (Chương 2, mục 2)

Câu 15: Cần lưu mã nhận dạng: không mất khi tắt nguồn, đọc nhanh, ghi rất hiếm. Chọn nơi lưu nào? A. Flash · B. SRAM · C. Thanh ghi CPU · D. Cache::A. Flash, vì giữ dữ liệu khi mất nguồn và đọc nhanh (Chương 2, mục 2)

Câu 16: Nhược điểm chính của phương pháp polling là gì? A. Khó lập trình · B. Chiếm dụng CPU liên tục, lãng phí tài nguyên · C. Không đọc được thiết bị ngoại vi · D. Phải dùng ngắt phần cứng::B. Chiếm dụng CPU liên tục (Chương 2, mục 3; Chương 3, mục 2)

Câu 17: Một vòng lặp truy cập lặp lại cùng một biến trong thời gian ngắn thể hiện tính chất nào? A. Cục bộ không gian · B. Phân xử bus · C. Cục bộ thời gian · D. Song song dữ liệu::C. Cục bộ thời gian (Chương 3, mục 3)

Câu 18: Khi tăng dung lượng cache, hit cost tăng từ 3 lên 4 chu kỳ, còn miss rate giảm rất ít. Kết luận nào đúng về AMAT? A. Luôn giảm · B. Có thể tăng · C. Luôn không đổi · D. Luôn bằng 0::B. Có thể tăng, vì hit cost tăng ảnh hưởng đa số lần truy cập (Chương 3, mục 7)

Câu 19: Trong cơ chế write-back, bit Dirty được đặt bằng 1 khi nào? A. Khối cache bị đọc · B. Khối cache đã bị ghi sửa so với RAM · C. Có ngắt xảy ra · D. Cache đang rỗng::B. Khối cache đã bị ghi sửa so với RAM (Chương 3, mục 6)

Câu 20: Kết quả chương trình phụ thuộc thứ tự thực thi hoặc thời điểm chen ngắt. Đây là lỗi gì? A. Race condition · B. Lỗi biên dịch · C. Lỗi cú pháp · D. Lỗi chuyển đổi kiểu::A. Race condition (Chương 2, mục 5)

Câu 21: Trong máy Moore, đầu ra có đặc điểm gì? A. Chỉ phụ thuộc trạng thái hiện tại · B. Phụ thuộc vào cạnh chuyển trạng thái · C. Không tồn tại · D. Luôn bằng 0::A. Chỉ phụ thuộc trạng thái hiện tại (Chương 9, mục 2)

Câu 22: Trong FSM, trạng thái là gì? A. Mức điện áp đầu vào · B. Phần quá khứ cần nhớ để quyết định phản ứng tiếp theo · C. Số dòng lệnh của chương trình · D. Chu kỳ của xung nhịp::B. Phần quá khứ cần nhớ để quyết định phản ứng tiếp theo (Chương 9, mục 2)

Câu 23: Điều kiện `if (a && b)`. Số ca kiểm thử tối thiểu để đạt MC/DC là bao nhiêu? A. 2 · B. 3 · C. 4 · D. 8::B. 3, vì n + 1 = 2 + 1 (Chương 9, mục 6)

Câu 24: Định luật Amdahl với tỷ lệ phần song song p = 0,9. Tốc độ tăng tối đa khi số lõi tiến tới vô hạn là bao nhiêu? A. 10 · B. 9 · C. 0,1 · D. 1000::A. 10, vì S_max = 1 / (1 − 0,9) = 10 (Chương 7, mục 1)

Câu 25: Hai nút CAN cùng gửi khung có ID 0x120 và 0x1F0. Khung nào thắng phân xử? A. 0x120 · B. 0x1F0 · C. Cả hai cùng thành công · D. Cả hai đều hỏng::A. 0x120, vì ID nhỏ hơn thắng (Chương 8, mục 5)

Câu 26: Trên I2C (open drain), khi một thiết bị kéo đường xuống mức thấp và thiết bị khác thả đường, trạng thái chung là gì? A. Mức 0 · B. Mức 1 · C. Không xác định · D. Trung bình của hai mức::A. Mức 0, vì open drain cho phép mức 0 thắng (Chương 8, mục 4)

Câu 27: Sau khi sửa một lỗi phần mềm, cần chạy lại bộ kiểm thử cũ để đảm bảo sửa lỗi không gây lỗi ở chức năng khác. Đây là kiểu kiểm thử gì? A. Kiểm thử hồi quy · B. Kiểm thử đơn vị · C. Kiểm thử ngẫu nhiên · D. Đo công suất::A. Kiểm thử hồi quy (Chương 2, mục 6)

Câu 28: Thiết bị dùng 30 mA trong 2 s và 5 mA trong 8 s, lặp lại mỗi chu kỳ 10 s. Dòng trung bình là bao nhiêu? A. 3,5 mA · B. 10 mA · C. 17,5 mA · D. 12 mA::B. 10 mA, vì (30 × 2 + 5 × 8) / 10 = 10

Câu 29: Pipeline 3 tầng mất 2, 6 và 4 ms. Khoảng cách giữa hai kết quả đầu ra liên tiếp (khi pipeline đã đầy) là bao nhiêu? A. 2 ms · B. 6 ms · C. 4 ms · D. 12 ms::B. 6 ms, vì khoảng cách bằng tầng chậm nhất (Revision tr.18)

Câu 30: Bản mới giảm thời gian đáp ứng trung bình nhưng có một lần vượt deadline cứng. Kết luận phù hợp là gì? A. Đạt, vì trung bình giảm · B. Đạt, nếu đa số lần đúng hạn · C. Chưa đạt yêu cầu thời gian thực cứng · D. Chỉ cần kiểm tra dung lượng RAM::C. Chưa đạt yêu cầu thời gian thực cứng (Revision tr.14)
