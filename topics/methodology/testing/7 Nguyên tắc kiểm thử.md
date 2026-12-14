---
tags:
  - methodology
  - testing
---

# Giới thiệu

> Thuộc: [[Kiểm thử]] · Ánh xạ sang thiết kế quy định: [[Nguyên tắc thiết kế chính sách]]

Trong giáo trình ISTQB Foundation Level (CTFL), 7 nguyên tắc kiểm thử cốt lõi định hướng cách lập kế hoạch, thiết kế và thực thi kiểm thử nhằm giảm rủi ro phần mềm thay vì cố chứng minh hệ thống "hoàn hảo 100%".

## Tổng quan 7 nguyên tắc

|#|Nguyên tắc (Tiếng Việt)|Tên tiếng Anh chuẩn ISTQB|Trọng tâm thực hành|
|---|---|---|---|
|1|Kiểm thử chỉ ra sự hiện diện của lỗi, không chứng minh được sự vắng mặt của lỗi|Testing shows the presence of defects, not their absence|Giảm xác suất tồn đọng lỗi; không kết luận "hết lỗi" khi test pass|
|2|Kiểm thử toàn bộ là bất khả thi|Exhaustive testing is impossible|Dùng phân tích rủi ro và kỹ thuật thiết kế test để chọn lọc ca kiểm thử|
|3|Kiểm thử sớm tiết kiệm thời gian và tiền bạc|Early testing saves time and money|Review yêu cầu, thiết kế và phân tích tĩnh (static testing) từ sớm (_shift-left_)|
|4|Lỗi thường tập trung theo cụm|Defects cluster together|Tập trung nguồn lực vào các module phức tạp, hay đổi hoặc có lịch sử lỗi cao|
|5|Đề phòng nghịch lý thuốc trừ sâu (hoặc bộ test bị "chai")|Beware of the pesticide paradox / Tests wear out|Cập nhật, làm mới test case và dữ liệu test định kỳ để tìm lỗi mới|
|6|Kiểm thử phụ thuộc vào ngữ cảnh|Testing is context-dependent|Điều chỉnh cách tiếp cận theo loại sản phẩm, miền nghiệp vụ và mức độ rủi ro|
|7|Quan niệm sai lầm về "không có lỗi"|Absence-of-errors is a fallacy|Hệ thống ít/không có lỗi vẫn thất bại nếu sai nhu cầu người dùng hoặc mục tiêu kinh doanh|

## Chi tiết từng nguyên tắc và hàm ý áp dụng

1. **Kiểm thử chỉ ra sự hiện diện của lỗi, không chứng minh được sự vắng mặt của lỗi:** Chạy test và thấy pass chỉ làm giảm xác suất còn lỗi ẩn, không chứng minh được phần mềm không còn defect nào.
2. **Kiểm thử toàn bộ là bất khả thi:** Ngoại trừ các hệ thống tầm thường, việc kiểm tra mọi tổ hợp đầu vào, trạng thái, điều kiện biên và môi trường là không khả thi về thời gian lẫn chi phí. Cần ưu tiên theo rủi ro và kỹ thuật phân vùng tương đương/biên.
3. **Kiểm thử sớm tiết kiệm thời gian và tiền bạc:** Hoạt động kiểm thử nên bắt đầu sớm trong vòng đời phát triển (đọc/review tài liệu yêu cầu, thiết kế test sớm, phân tích tĩnh) vì chi phí sửa lỗi tăng mạnh khi hệ thống đã đi sâu vào tích hợp hoặc sản xuất.
4. **Lỗi thường tập trung theo cụm:** Theo quy luật phân bố không đồng đều, phần lớn lỗi thường nằm ở một số ít module có độ phức tạp cao, xử lý đồng thời/ngắt phức tạp hoặc thay đổi liên tục. Tuy nhiên, cụm lỗi có thể dịch chuyển sau các đợt refactor nên vẫn cần theo dõi dữ liệu lỗi theo từng bản phát hành.
5. **Đề phòng nghịch lý thuốc trừ sâu:** Nếu lặp lại mãi cùng một tập test case hoặc bộ dữ liệu cũ, chúng sẽ mất dần khả năng phát hiện lỗi mới. Cần viết thêm test case mới, thay đổi dữ liệu đầu vào và kết hợp kiểm thử khám phá (exploratory testing).
6. **Kiểm thử phụ thuộc vào ngữ cảnh:** Không có một chiến lược test duy nhất cho mọi hệ thống. Phần mềm điều khiển an toàn/nhúng thời gian thực, hệ thống tài chính và ứng dụng thương mại điện tử sẽ có mức độ chặt chẽ, tiêu chí dừng và loại hình kiểm thử rất khác nhau.
7. **Quan niệm sai lầm về "không có lỗi":** Một phần mềm được kiểm thử kỹ, chạy đúng đặc tả và gần như không có bug kỹ thuật vẫn thất bại nếu giao diện khó dùng, quy trình không khớp thực tế người dùng hoặc không mang lại giá trị kinh doanh mong đợi.
