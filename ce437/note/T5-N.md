---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: T5 - Test (T5_Testing.pdf)

> Trước: [[bea/note/T3-N]] · PDF: [T5_Testing.pdf](../pdf/T5_Testing.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > mẫu / công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Vì sao cần kiểm thử (slide 7–18) → Khái niệm kiểm thử và V&V (19–23) → Bảy nguyên tắc và chi phí sửa lỗi (24–25) → Mức kiểm thử: unit, integration, system, acceptance (27–31) → Quy trình kiểm thử cơ bản (32–33)
- Điểm quan trọng nhất: kiểm thử chỉ chứng minh sự hiện diện của lỗi, không chứng minh không có lỗi; kiểm thử toàn bộ là không khả thi; và lỗi càng phát hiện muộn thì chi phí sửa càng cao (slide 13, 17, 24–25)

---

## 1. Vì sao cần kiểm thử (slide/trang 7–18)

- Khái niệm chi phí lỗi phần mềm: có thể rất lớn (Ariane 5 khoảng 7 tỷ USD; tàu Mariner tới Sao Kim khoảng 250 triệu USD) hoặc gần như không có (slide 10) | CRITICAL | > phần mềm không tuyến tính: một đầu vào nhỏ có thể gây ảnh hưởng rất lớn
- Phân loại / Thành phần, chuỗi lỗi:
  - Error (lỗi của con người): hành động của con người tạo ra kết quả sai (slide 13)
  - Fault (lỗi phần mềm, defect, bug): biểu hiện của error trong phần mềm; nếu được thực thi thì có thể gây failure (slide 13)
  - Failure (sự cố): phần mềm lệch khỏi kết quả hoặc dịch vụ mong đợi (slide 13)
  - Nguyên nhân gây lỗi: giao tiếp, độ phức tạp, lỗi lập trình, yêu cầu thay đổi, mã kém tài liệu, công cụ phát triển, điều kiện môi trường (slide 15)
- So sánh: failure là một sự kiện, fault là một trạng thái của phần mềm do error gây ra (slide 13)
- | FORMULAR | > Error → Fault → Failure: con người sai → phần mềm có lỗi → hệ thống hỏng khi chạy (slide 12–13)
- | FORMULAR | > Ví dụ Ariane 5: số 64 bit nhồi vào vùng 16 bit gây tràn và tự hủy (slide 9)

```ascii
Human error -> Fault (trong code) -> [được thực thi] -> Failure (sai khi chạy)
```

Tham khảo thêm: tai nạn bệnh viện có hồ sơ bệnh nhân sai do hệ thống quản lý bệnh nhân bị lỗi (slide 8)

<!-- RMB
Failure là sự kiện khi chạy. Fault là lỗi nằm sẵn trong mã, có thể chưa bao giờ thấy failure.
-->

---

## 2. Vì sao không test mọi thứ (slide/trang 16–18)

- Khái niệm kiểm thử toàn bộ (exhaustive testing): kiểm tra mọi tổ hợp đầu vào và điều kiện đầu (slide 17) | CRITICAL | > kiểm thử toàn bộ thường không khả thi về thời gian; phải chọn ca kiểm thử theo rủi ro
- Phân loại / Thành phần:
  - Ví dụ trên slide 16: `UWORD a_uw, b_uw; a_uw = b_uw;` cần bao nhiêu ca? (slide 16, câu hỏi mở)
  - Khi nào dừng kiểm thử: không bao giờ đủ; khi đã làm xong kế hoạch; khi khách hàng hài lòng; khi đã chứng minh hệ thống đúng; tùy rủi ro hệ thống (slide 18)
- So sánh: kiểm thử toàn bộ cần thời gian vô hạn hoặc rất lớn; kiểm thử có mục tiêu cần chọn theo rủi ro (slide 17–18)
- | FORMULAR | > Số tổ hợp đầu vào của `UWORD a_uw, b_uw` (mỗi biến 16 bit): 2^16 × 2^16 = 2^32 ≈ 4,3 × 10^9 (tính toán của mình, slide 16 chưa có đáp án)

```ascii
Cả hai biến 16 bit -> 2^32 tổ hợp -> kiểm thử toàn bộ không khả thi
```

<!-- RMB
Mỗi bit thêm vào đầu vào nhân số ca kiểm thử với 2. Đó là lý do chọn ca theo rủi ro.
-->

---

## 3. Khái niệm kiểm thử và V&V (slide/trang 19–21)

- Khái niệm kiểm thử: quá trình thực thi chương trình với mục đích tìm lỗi; kiểm tra phần mềm có khớp đặc tả và chạy đúng trong môi trường dự kiến không (slide 19) | CRITICAL | > kiểm thử là để tìm lỗi và xây dựng niềm tin, không chỉ để kiểm tra "phần mềm có ổn không"
- Phân loại / Thành phần:
  - Mục đích kiểm thử: kiểm tra lỗi, xây dựng niềm tin vào tính đúng, đảm bảo chất lượng và sự hài lòng (slide 20)
  - Verification (kiểm chứng): đang xây dựng sản phẩm đúng cách không? Các hoạt động đảm bảo phần mềm hiện thực đúng các chức năng cụ thể (slide 21)
  - Validation (xác nhận): đang xây dựng đúng sản phẩm không? Các hoạt động đảm bảo phần mềm truy vết được tới yêu cầu khách hàng (slide 21)
- So sánh: verification trả lời "đúng cách" (đối chiếu với đặc tả), validation trả lời "đúng cái cần" (đối chiếu với nhu cầu khách hàng) (slide 21)
- | FORMULAR | > Verification = building the product correctly; Validation = building the correct product (slide 21)

```ascii
Yêu cầu khách hàng --validation--> Đặc tả --verification--> Mã nguồn
```

Tham khảo thêm: mô hình V&V chi tiết (slide 23), mô hình chữ V (slide 22)

<!-- RMB
Verification: làm đúng cách. Validation: làm đúng cái.
-->

---

## 4. Mô hình V và V&V (slide/trang 22–23, 26)

- Khái niệm mô hình V: nhánh trái là thiết kế (yêu cầu, đặc tả chức năng, thiết kế cấp cao, thiết kế chi tiết, mã), nhánh phải là kiểm thử tương ứng (slide 22) | CRITICAL | > kế hoạch kiểm thử được viết song song với bước thiết kế tương ứng
- Phân loại / Thành phần:
  - Nhánh trái (verification): Requirement Analysis, Functional Specification, High Level Design, Detailed Design, Code (slide 22)
  - Nhánh phải (validation): Acceptance Testing, System Testing, Integration Testing, Unit Testing (slide 22)
  - Kế hoạch kiểm thử tương ứng: User Acceptance Test Plan, System Test Plan, Integrated Test Plan, Unit Test Plan (slide 22)
  - Mô hình V&V trong ASPICE: SYS.2 ↔ SYS.5, SYS.3 ↔ SYS.4, SWE.1 ↔ SWE.6, SWE.2 ↔ SWE.5, SWE.3 ↔ SWE.4 (slide 26)
- So sánh: mô hình V trong ASPICE tách rõ các cấp hệ thống và phần mềm; mỗi thiết kế có một kiểm thử đối ứng (slide 26)
- | FORMULAR | > Kiểm thử đơn vị đối ứng với thiết kế chi tiết và mã; kiểm thử tích hợp đối ứng với thiết kế kiến trúc; kiểm thử hệ thống đối ứng với đặc tả hệ thống (slide 22)

```ascii
Requirements ---------------------------------> Acceptance test
    Functional spec ---------------------> System test
        High-level design ------------> Integration test
            Detailed design -------> Unit test
                              Code
```

Tham khảo thêm: mô hình V&V trong ASPICE với hoạt động kiểm thử và thiết kế (slide 26)

<!-- RMB
Mô hình V: bên trái là viết ra, bên phải là kiểm tra lại. Mỗi bước bên trái có một kế hoạch kiểm thử bên phải.
-->

---

## 5. Bảy nguyên tắc kiểm thử và chi phí sửa lỗi (slide/trang 24–25)

- Khái niệm bảy nguyên tắc kiểm thử: nguyên tắc của ISTQB (slide 24) | CRITICAL | > kiểm thử chỉ chứng minh có lỗi, không chứng minh không có lỗi (nguyên tắc 1); kiểm thử sớm (nguyên tắc 3)
- Phân loại / Thành phần:
  - Nguyên tắc 1: kiểm thử chứng minh sự hiện diện của lỗi, không chứng minh không có lỗi (slide 24)
  - Nguyên tắc 2: kiểm thử toàn bộ là không khả thi, trừ trường hợp rất đơn giản (slide 24)
  - Nguyên tắc 3: kiểm thử sớm nhất có thể; sắp xếp ưu tiên để khi dừng thì đã kiểm thử tốt nhất trong thời gian có (slide 24)
  - Nguyên tắc 4: lỗi tập trung trong một số ít module (slide 24)
  - Nguyên tắc 5: nghịch lý thuốc trừ sâu, ca kiểm thử cũ không còn tìm được lỗi nên phải cập nhật (slide 24)
  - Nguyên tắc 6: kiểm thử phụ thuộc ngữ cảnh (slide 24)
  - Nguyên tắc 7: ảo tưởng không có lỗi, kiểm thử vô ích nếu hệ thống không đáp ứng yêu cầu người dùng (slide 24)
- So sánh: chi phí sửa lỗi tăng mạnh theo giai đoạn: từ định nghĩa đến sau bàn giao, chi phí tăng từ khoảng 0 đến gần 100 % (slide 25)
- | FORMULAR | > Chi phí sửa lỗi tăng theo giai đoạn: định nghĩa < thiết kế cấp cao < thiết kế chi tiết < mã < kiểm thử đơn vị < kiểm thử chấp nhận < kiểm thử hồi quy < sau bàn giao (slide 25)

```ascii
Định nghĩa -> Thiết kế -> Mã -> Kiểm thử đơn vị -> Chấp nhận -> Hồi quy -> Sau bàn giao
    chi phí tăng dần, phát hiện càng muộn càng đắt
```

<!-- RMB
Nguyên tắc 3 (kiểm thử sớm) và nguyên tắc 4 (lỗi tập trung) thường xuất hiện trong đề.
-->

---

## 6. Mức kiểm thử: unit, integration, system, acceptance (slide/trang 27–31)

- Khái niệm mức kiểm thử: bốn mức theo thứ tự từ nhỏ đến lớn (slide 27) | CRITICAL | > unit test do lập trình viên làm, system test là bước tích hợp cuối, acceptance test do khách hàng hoặc người dùng thực hiện
- Phân loại / Thành phần:
  - Unit test: đơn vị phần mềm nhỏ nhất có đặc tả riêng, kiểm thử cô lập, thường do lập trình viên làm, dùng stub và driver (slide 28)
  - Integration test: nhiều thành phần đã được kiểm thử, kiểm tra giao tiếp giữa các thành phần; chiến lược big-bang hoặc tăng dần (top-down, bottom-up, functional) (slide 29)
  - System test: bước tích hợp cuối cùng, kiểm thử chức năng và phi chức năng như hiệu năng (slide 30)
  - Acceptance test: giai đoạn xác nhận cuối; khách hàng thực hiện hoặc tham gia; có alpha và beta testing; tập trung xây dựng niềm tin hơn là tìm lỗi (slide 31)
- So sánh: unit test tìm lỗi nhanh và rẻ; acceptance test xác nhận phần mềm đáp ứng nhu cầu thực tế (slide 28, 31)
- | FORMULAR | > Stub: mô phỏng thành phần được gọi; Driver: mô phỏng thành phần gọi (slide 28)

```ascii
Acceptance (khách hàng) -> System test (toàn hệ thống) -> Integration (giao tiếp) -> Unit (cô lập)
```

Tham khảo thêm: sơ đồ phân tầng test levels (slide 27), sơ đồ unit với driver và stub (slide 28)

<!-- RMB
Stub: thay cho thành phần con. Driver: thay cho thành phần gọi. Unit test đứng cô lập.
-->

---

## 7. Quy trình kiểm thử cơ bản và chương trình ISTQB (slide/trang 32–33)

- Khái niệm quy trình kiểm thử cơ bản: lập kế hoạch và kiểm soát, phân tích và thiết kế, thực hiện, đánh giá tiêu chí dừng và báo cáo, kết thúc kiểm thử (slide 32) | CRITICAL | > kế hoạch và kiểm soát là bước đầu và xuyên suốt; kết thúc kiểm thử là bước cuối
- Phân loại / Thành phần:
  - Lập kế hoạch và kiểm soát (Test Planning & Control)
  - Phân tích và thiết kế kiểm thử (Test Analysis & Design)
  - Triển khai và thực hiện (Test Implementation & Execution)
  - Đánh giá tiêu chí dừng và báo cáo (Evaluating Exit Criteria & Reporting)
  - Kết thúc kiểm thử (Test Closure Activities) (slide 32)
- So sánh: bốn bước chính chạy theo vòng lặp, kết thúc kiểm thử là bước cuối cùng (slide 32)
- | FORMULAR | > Chương trình ISTQB Foundation gồm: cơ bản, kiểm thử trong vòng đời phát triển, kiểm thử tĩnh, kỹ thuật kiểm thử, quản lý kiểm thử, công cụ (slide 33)

```ascii
Planning -> Analysis & Design -> Implementation & Execution -> Evaluating Exit Criteria & Reporting -> Closure
```

Tham khảo thêm: danh sách chương ISTQB đầy đủ (slide 33)

<!-- RMB
Quy trình có vòng lặp: đánh giá tiêu chí dừng có thể quay lại thiết kế.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Phân biệt error, fault và failure với một ví dụ (slide 13)
- [ ] Vì sao kiểm thử toàn bộ không khả thi? Tính số ca cho `UWORD a_uw, b_uw` (slide 16–17)
- [ ] Phân biệt verification và validation (slide 21)
- [ ] Nối mỗi nhánh bên trái mô hình V với nhánh bên phải tương ứng (slide 22)
- [ ] Nêu bảy nguyên tắc kiểm thử, chọn hai nguyên tắc quan trọng nhất (slide 24)
- [ ] Vì sao chi phí sửa lỗi tăng khi phát hiện muộn? (slide 25)
- [ ] Phân biệt stub và driver, và khi nào dùng từng loại (slide 28)
- [ ] Liệt kê bốn mức kiểm thử và người thực hiện chính của từng mức (slide 27–31)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 16: câu hỏi "bao nhiêu ca kiểm thử" chưa có đáp án trong slide; mình tính 2^32 tổ hợp, cần xác nhận với giảng viên
- [ ] Slide 5: chỉ có tiêu đề "Birthday pen selling" và các hình minh họa, không rõ nội dung học
- [ ] Slide 8–9: hai bài báo về sự cố phần mềm, không có kết luận rõ ràng trong slide
- [ ] Slide 24: nguyên tắc 3 và 5 có chữ bị cắt ở một số đoạn trên ảnh, cần xem bản gốc để chắc chắn lời văn
- [ ] Slide 31: alpha và beta testing chưa được giải thích; cần giảng viên làm rõ
- [ ] Slide 26: mô hình ASPICE có nhãn SYS và SWE; cần xác nhận cách ánh xạ với mô hình V ở slide 22

## Ghi chú nguồn

- Slide 1, 4, 34 là trang tiêu đề hoặc cảm ơn. Slide 2–3 là thông tin chương trình và miễn trừ trách nhiệm.
- Slide 5–9 và 11–12, 16–17, 22–23, 25–33 có hình minh họa, bảng hoặc sơ đồ. Mình đã xem ảnh các trang này (5, 7, 11, 12, 16, 17, 22, 23, 25–29, 31–33).
- Slide 8–9 là ảnh báo tường thuật; nội dung đọc từ văn bản trích và đối chiếu với ảnh.
- Slide 6 có tiêu đề "Airbag Deployment and Calibration" và thông tin bản quyền, mình **chưa xem chi tiết** hình trên trang này.
- Slide 14–15, 18–21, 24, 30 có chữ đầy đủ; nội dung được ghi chú dựa vào văn bản.
- Phép tính 2^32 tổ hợp ở slide 16 là suy luận của mình, không có trong slide gốc.
