# Nguyên tắc phân mảnh tác vụ và phân tách

Tài liệu này mô tả cách chia công việc thành các tác vụ có thể quản lý, cách khai báo phụ thuộc giữa chúng, và cách giữ lịch trình phản ánh đúng thực tế.

---

## 1. Phân mảnh tác vụ (WBS)

- Không tạo tác vụ khổng lồ kéo dài nhiều tuần hoặc nhiều tháng, vì chúng che giấu chậm trễ cho đến khi quá muộn.
- Mỗi tác vụ nên kéo dài **1 đến 5 ngày** và có một **sản phẩm đầu ra (deliverable)** rõ ràng.
- Tách tác vụ khi nó có nhiều sản phẩm đầu ra độc lập, hoặc khi không thể mô tả khi nào là "xong" bằng một câu.
- Gộp các tác vụ quá nhỏ (dưới nửa ngày) nếu chúng luôn làm cùng nhau và bởi cùng một người.

## 2. Phân tách theo luồng (track)

- Gán mỗi tác vụ vào một luồng (ví dụ: Core, Backend, Frontend, QA) để nhìn thấy công việc song song trong từng luồng.
- Các tác vụ chồng lấn trong cùng luồng và cùng khoảng thời gian cho thấy tranh chấp nguồn lực cục bộ, cần giãn lịch.
- Tách tổng quan khỏi chi tiết thực thi: tên ngắn gọn trên biểu đồ, ghi chú và các bước cụ thể nằm ở phần mô tả riêng.

## 3. Khai báo phụ thuộc

- Liên kết tường minh mọi cặp tác vụ tuần tự bằng quan hệ `Blocked by` / `Blocking`.
- Quan hệ phải đối xứng: nếu A là `Blocking` của B thì B phải có A trong `Blocked by`, và ngược lại.
- Chỉ khai báo phụ thuộc cho ràng buộc thật (không thể bắt đầu khi chưa xong), không dùng cho thứ tự chỉ thuận tiện.
- Tránh phụ thuộc vòng: không để A chặn B trong khi B cũng chặn A.
- **Đường găng (critical path)** là chuỗi phụ thuộc dài nhất, quyết định ngày hoàn thành sớm nhất của dự án. Mọi trễ hạn trên chuỗi này đều làm trễ cả dự án, nên cần theo dõi thường xuyên.

## 4. Ưu tiên theo tác động và độ khẩn cấp

- Ưu tiên các tác vụ vừa có độ khẩn cấp cao, vừa chặn nhiều tác vụ phía sau (điểm nghẽn hạ nguồn).
- Chỉ dùng mức khẩn cấp cao nhất cho các điểm nghẽn thực sự cấp bách (khoảng 15–20% số tác vụ) để các mức ưu tiên còn ý nghĩa.

## 5. Đệm thời gian

- Không xếp các tác vụ phụ thuộc nối tiếp nhau với 100% công suất.
- Dành đệm khoảng 15–20% trước các cột mốc quan trọng, hoặc sau tác vụ kỹ thuật rủi ro cao.

## 6. Rà soát và đồng bộ định kỳ

- Biểu đồ chỉ hữu ích khi phản ánh thực tế: rà soát ngày và phụ thuộc ít nhất hai lần mỗi tuần, hoặc tại mỗi ranh giới sprint.
- Khi tác vụ hoàn thành hoặc bị hủy, đánh dấu trạng thái đóng (ví dụ `Deprecated`) để tách khỏi biểu đồ đang hoạt động, và xuất bản snapshot định kỳ để lưu trữ.
