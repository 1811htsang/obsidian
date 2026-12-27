---
tags:
- bea
- ce437
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: P1 - Requirements Engineering (P1_Requirement_Engineering.pdf)

> Tiếp theo: [[bea/note/P2-N]] · PDF: [P1_Requirement_Engineering.pdf](../pdf/P1_Requirement_Engineering.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > mẫu câu / công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Động lực và vai trò RE (slide 5–13) → Thu thập yêu cầu và bối cảnh hệ thống (14–24) → Phát triển yêu cầu (26–34) → Quản lý yêu cầu (35–43)
- Điểm quan trọng nhất: RE là quá trình lặp và tăng dần để hiểu đúng nhu cầu, thống nhất với stakeholder, rồi quản lý thay đổi và truy vết suốt vòng đời; yêu cầu tốt là yêu cầu có thể kiểm chứng (slide 9, 31, 40)

---

## 1. Động lực và vai trò của Requirements Engineering (slide/trang 5–13)

- Khái niệm RE: chức năng liên ngành, làm trung gian giữa bên đặt (acquirer) và bên cung cấp (supplier) để thiết lập và duy trì yêu cầu (slide 9) | CRITICAL | > RE là quá trình cộng tác, lặp và tăng dần với ba mục tiêu: biết rõ yêu cầu, thống nhất giữa stakeholder, viết theo quy tắc tổ chức
- Phân loại / Thành phần:
  - Ba hoạt động của RE: Elicitation (thu thập), Development (phát triển), Management (quản lý) (slide 11–12)
  - Vai trò Requirements Engineer: một vai trò, không phải chức danh; BA, product owner, kỹ sư hệ thống thường đảm nhiệm (slide 11, 13)
- So sánh: yêu cầu của khách hàng qua năm bên (explained, understood, planned, programmed, defined) thường lệch nhau nếu không có RE (slide 5–6)
- | FORMULAR | > "Yêu cầu là đặc tính hoặc hành vi cuối cùng mong muốn của sản phẩm cần phát triển" (slide 9)

```ascii
Elicitation <-> Development <-> Management  (lặp, lặp lại qua các release)
```

Tham khảo thêm: thống kê PMI về quản lý yêu cầu kém là nguyên nhân thất bại phổ biến nhất (slide 5), hoạt động RE trong chu trình Automotive SPICE / ISO 12207 (slide 8)

<!-- RMB
Yêu cầu thay đổi liên tục từ wish đến implementation request (slide 7): phải phân biệt wish, yêu cầu hệ thống và yêu cầu thiết kế.
-->

---

## 2. Thu thập yêu cầu: stakeholder và kỹ thuật (slide/trang 15–16, 24)

- Khái niệm elicitation: dùng kỹ thuật có hệ thống để chủ động tìm và ghi nhận nhu cầu của khách hàng và người dùng cuối (slide 15) | CRITICAL | > yêu cầu ẩn (implicit) là yếu tố rủi ro lớn, cần phát triển và kiểm chứng như yêu cầu tường minh
- Phân loại / Thành phần:
  - Stakeholder: cá nhân hoặc tổ chức có quyền, lợi ích hoặc yêu cầu liên quan đến hệ thống (slide 16)
  - Kỹ thuật thu thập: phỏng vấn, workshop, khảo sát, use case, persona, KANO, quan sát, prototype, role play, brainstorming, kể chuyện (slide 24)
- So sánh: yêu cầu tường minh (explicit) được nói ra; yêu cầu ẩn (implicit) là điều hiển nhiên với người dùng nhưng không được ghi lại (slide 17)
- | FORMULAR | > Ba câu hỏi về stakeholder: Ai là stakeholder? Họ cần gì? Làm sao giữ liên lạc? (slide 16)

```ascii
Stakeholder -> Kỹ thuật elicitation -> yêu cầu tường minh + ẩn -> đặc tả
```

Tham khảo thêm: phân biệt chức năng và phi chức năng (slide 18), mô hình KANO (slide 24, 39)

<!-- RMB
Yêu cầu ẩn thường là thứ gây lỗi đắt nhất khi phát hiện muộn: hỏi "điều hiển nhiên là gì?" khi phỏng vấn.
-->

---

## 3. Yêu cầu chức năng, phi chức năng và bối cảnh hệ thống (slide/trang 17–23)

- Khái niệm yêu cầu chức năng: kết quả của hành vi mà một hệ thống hoặc thành phần phải cung cấp (slide 18) | CRITICAL | > yêu cầu phi chức năng (chất lượng) và ràng buộc (constraint) là phần dễ bị bỏ sót nhất
- Phân loại / Thành phần:
  - Yêu cầu chất lượng (quality): hiệu quả, hiệu suất, khả năng dùng, tin cậy, bảo mật, bảo trì, khả năng chuyển (slide 19)
  - Ràng buộc: kỹ thuật (nền tảng, giao thức, cơ sở dữ liệu), tổ chức (quy trình như ASPICE), pháp lý và hợp đồng, tài liệu bàn giao (slide 18, 20)
  - Mục tiêu sản phẩm ở ba mức: doanh nghiệp (business), người dùng (usage), hệ thống (system) (slide 21)
  - Bối cảnh hệ thống: con người, hệ thống kỹ thuật, quy trình, sự kiện, tài liệu (slide 22)
- So sánh: yêu cầu chất lượng là đặc tính đo được; ràng buộc giới hạn không gian giải pháp dù không mô tả hành vi (slide 18–19)
- | FORMULAR | > Các mức hệ thống: L0 bối cảnh, L1 hệ thống, L2 hệ con, L3 thành phần, Ln phần tử thiết kế (slide 23)

```ascii
Chất lượng trong sử dụng (quality in use) <- ảnh hưởng <- chất lượng sản phẩm/phần mềm
```

Tham khảo thêm: ví dụ L0 đến L5 trên xe điện GS-EH và tủ lạnh BSH (slide 23)

<!-- RMB
Chức năng trả lời "làm gì", phi chức năng trả lời "làm tốt đến đâu", ràng buộc trả lời "phải làm bằng gì".
-->

---

## 4. Phát triển yêu cầu (slide/trang 26–34)

- Khái niệm phát triển yêu cầu: dịch nhu cầu stakeholder thành yêu cầu, suy ra yêu cầu lặp qua nhiều mức hệ thống, kiểm tra và thống nhất ở từng mức (slide 26) | CRITICAL | > yêu cầu phải thỏa 4C: Complete, Correct, Consistent, Clear (slide 31)
- Phân loại / Thành phần:
  - Tổ chức theo mức hệ thống: xây dựng phân cấp, nhóm theo miền, ưu tiên (slide 27–28)
  - Mô hình Twin Peaks: yêu cầu và kiến trúc phát triển song song, bổ sung nhau (slide 29)
  - Mô hình Zigzag: đề xuất và đánh giá giải pháp thay thế, suy ra yêu cầu qua các mức (slide 30)
  - Yêu cầu viết bằng ngôn ngữ tự nhiên theo mẫu câu chuẩn (slide 32)
- So sánh: Twin Peaks nhấn mạnh quan hệ phụ thuộc giữa đặc tả và kiến trúc; zigzag nhấn mạnh đánh đổi và tính khả thi ở mỗi mức (slide 29–30)
- | FORMULAR | > `<Điều kiện> <Hệ thống> shall/should/will [enable/be able to] <hành động> <đối tượng>` (slide 32)
- | FORMULAR | > "Tôi, với vai trò <người dùng>, muốn <chức năng> để <lý do>" (User Story, slide 33)

```ascii
Mẫu câu: (5)Điều kiện -> (0)Hệ thống -> (1)shall/should/will -> (3)enable -> (2)động từ -> (4)đối tượng
```

Tham khảo thêm: 4C là phương pháp đơn giản để soát lại yêu cầu, "hãy dùng trí tưởng tượng" (slide 31)

<!-- RMB
Yêu cầu có thể kiểm chứng: thêm con số, điều kiện và tiêu chí chấp nhận.
Điều chưa rõ thì ghi thành giả định kèm người và thời hạn đóng.
-->

---

## 5. Quản lý yêu cầu: thuộc tính, trạng thái, thay đổi và truy vết (slide/trang 35–43)

- Khái niệm quản lý yêu cầu: nhận dạng, ghi, duy trì, truyền đạt, truy vết và theo dõi yêu cầu suốt vòng đời (slide 35) | CRITICAL | > mọi thay đổi phải đi qua kênh chính thức (change request, CCB, ticket) và được đánh giá tác động trước khi chấp nhận
- Phân loại / Thành phần:
  - Thuộc tính yêu cầu: ID duy nhất, mô tả, phiên bản, nguồn, chủ sở hữu, loại, nghĩa vụ, ưu tiên, tiêu chí chấp nhận, định nghĩa hoàn thành, trạng thái (slide 36)
  - Trạng thái: new, changed, in development, accepted, rejected, in implementation, implemented, in validation, validated (slide 37)
  - Ưu tiên: thang 1–5 hoặc High/Medium/Low; phân loại Essential, Desirable, Optional; mô hình KANO (slide 39)
  - Truy vết ngang (giữa các mức) và dọc (từ yêu cầu đến thiết kế, đến báo cáo kiểm thử) (slide 40–41)
  - Baseline: chụp trạng thái yêu cầu theo cấu hình và phiên bản (slide 43)
- So sánh: truy vết phục vụ kiểm tra độ phủ, phân tích tác động, tái sử dụng biến thể; không chỉ để đáp ứng ASPICE (slide 40)
- | FORMULAR | > Chỉ số theo dõi: tỷ lệ yêu cầu hệ thống/phần mềm có ít nhất một ca kiểm thử, và tỷ lệ đã kiểm chứng thành công (slide 42)

```ascii
Stakeholder req --horizontal--> Test report
   |vertical                       ^
Requirement ---> Design element ---+
```

Tham khảo thêm: quy trình CCB xem xét thay đổi (slide 38), chỉ số theo dõi và xử lý thay đổi (slide 42)

<!-- RMB
Trạng thái "accepted" khác "in development": accepted là đã được phân tích và cam kết, sẽ thực hiện.
Thay đổi yêu cầu luôn xảy ra; câu hỏi là quy trình xử lý nó có kiểm soát không.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Viết lại một yêu cầu mơ hồ thành yêu cầu có con số, điều kiện và tiêu chí chấp nhận (slide 31, 36)
- [ ] Phân loại 3 yêu cầu sau thành chức năng, chất lượng hoặc ràng buộc (slide 18–20)
- [ ] Viết một User Story theo mẫu "I, as a ... want ... because ..." (slide 33)
- [ ] Trình bày 4C và ví dụ vi phạm từng tiêu chí (slide 31)
- [ ] Trạng thái của một yêu cầu đi từ new tới validated qua những bước nào? (slide 37)
- [ ] Vì sao cần truy vết ngang và dọc? (slide 40)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 11: sơ đồ "Requirements Engineer" có ba hộp Elicitation, Development, Management nhưng nhãn "Stakeholder Input" và "Requirements" chưa rõ mũi tên nào là đầu vào, đầu ra
- [ ] Slide 28: sơ đồ phân cấp có nhãn "Prioritize" với các số 1–4 nhưng không ghi rõ thang điểm
- [ ] Slide 43: ma trận Product dimension × Version dimension, cần giảng viên giải thích ý nghĩa của hai cấu hình trong baseline
- [ ] Slide 23 và 27: hai ví dụ (GS-EH và PS-PE; BSH PACT) cần xác nhận có phải cùng một ví dụ xuyên suốt không

## Ghi chú nguồn

- Slide 25, 14, 4 là trang tiêu đề hoặc hình minh họa, không có chữ. Slide 36, 37, 39, 43 có bảng và sơ đồ là hình ảnh; nội dung trong ghi chú được đọc từ ảnh trang.
