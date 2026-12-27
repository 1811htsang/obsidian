---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: P3 - Review (P3_Review.pdf)

> Trước: [[bea/note/P2-N]] · Tiếp theo: [[bea/note/P4-N]] · PDF: [P3_Review.pdf](../pdf/P3_Review.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > mẫu / công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Bối cảnh SDLC (slide 6–8) → Vì sao cần review (9–12) → Các loại review, vai trò, quy trình chính thức và không chính thức (13–23) → Quy tắc Do/Don't (24–25) → Công cụ PRISM và ví dụ thực hành (26–29)
- Điểm quan trọng nhất: review là xác nhận sản phẩm phản ánh đúng yêu cầu ("built it right"); phát hiện lỗi càng sớm thì chi phí sửa càng thấp, và mức độ trang trọng của review phải chọn theo giai đoạn và rủi ro (slide 9–10, 13–15)

---

## 1. Bối cảnh: sản phẩm phần mềm và SDLC (slide/trang 6–8)

- Khái niệm sản phẩm phần mềm: mọi tài liệu kỹ thuật, đầy đủ hoặc một phần, được tạo ra như kết quả của hoạt động phát triển phần mềm (slide 6) | CRITICAL | > review áp dụng cho mọi sản phẩm phần mềm, không chỉ mã nguồn
- Phân loại / Thành phần:
  - SDLC: toàn bộ quá trình phát triển phần mềm (slide 7)
  - Các mô hình SDLC phổ biến: waterfall, agile, V model (slide 8)
- So sánh: waterfall đi tuần tự; agile lặp với các bước yêu cầu, thiết kế, triển khai; V model gắn kiểm thử đối xứng với các giai đoạn thiết kế (slide 8)
- | FORMULAR | > Review là một phần quan trọng của SDLC, không phải bước tách rời (slide 8)

```ascii
Yêu cầu -> Thiết kế -> Triển khai (mã) -> Kiểm thử, với review ở mọi giai đoạn
```

Tham khảo thêm: vòng đời phát triển với các giai đoạn phân tích, thiết kế, triển khai, kiểm thử, đánh giá (slide 7)

<!-- RMB
Review nằm giữa các giai đoạn: sản phẩm của mỗi giai đoạn là đầu vào của giai đoạn kế tiếp.
-->

---

## 2. Vì sao cần review (slide/trang 9–12)

- Khái niệm review: xác nhận sản phẩm phản ánh đúng yêu cầu đã đặt ra cho nó, tức là "built it right" (slide 9) | CRITICAL | > phát hiện lỗi sớm làm giảm chi phí và tiến độ; lỗi kế thừa từ giai đoạn trước tốn công sửa lớn nhất
- Phân loại / Thành phần:
  - Lỗi phát sinh trong giai đoạn hiện tại và lỗi kế thừa từ giai đoạn trước (slide 10)
  - Lợi ích khác: chia sẻ kinh nghiệm, cải tiến quy trình liên tục, đáp ứng tiêu chuẩn và quy định (slide 11)
  - Ví dụ thực tế: sự cố Japan Airlines 123 với nguyên nhân sửa chữa chưa đúng cách trên vỏ máy bay (slide 12)
- So sánh: đường cong có phát hiện lỗi sớm nằm thấp hơn đường cong không có, nghĩa là tổng công sức thấp hơn qua các giai đoạn (slide 10, nguồn IEEE 1986)
- | FORMULAR | > Công sức = công làm lần đầu + công sửa lỗi phát sinh trong giai đoạn + công sửa lỗi kế thừa từ giai đoạn trước (slide 10)

```ascii
Lỗi không phát hiện sớm -> kế thừa sang giai đoạn sau -> chi phí sửa tăng theo giai đoạn
```

Tham khảo thêm: đường cong chi phí theo giai đoạn: yêu cầu, thiết kế, mã, kiểm thử đơn vị, kiểm thử, phát hành (slide 10)

<!-- RMB
Sửa một lỗi ở yêu cầu rẻ hơn sửa cùng lỗi sau khi phát hành; review là cách rẻ nhất để phát hiện lỗi đó sớm.
-->

---

## 3. Các loại review: quy trình, vai trò và phương pháp (slide/trang 13–23)

- Khái niệm review chính thức (formal) và không chính thức (informal): khác nhau ở mức trang trọng, tài liệu hóa và người tham gia (slide 15, 23) | CRITICAL | > review chính thức áp dụng cho sản phẩm cuối trước khi baseline; review không chính thức dùng trong lúc sản phẩm đang phát triển
- Phân loại / Thành phần:
  - Quy trình review ở BGSV gồm năm bước: xác định review kỹ thuật, lập kế hoạch, thực hiện review, tác giả giải quyết vấn đề, phân tích dữ liệu review (slide 13)
  - Phương pháp chính thức: Formal Technical Review / Inspection, Structured Walkthrough, Single Person Review (slide 15, 21)
  - Phương pháp không chính thức: Review Through Comments (RTC), Review Through Discussion (RTD) (slide 15, 17)
  - Vai trò: Author (tác giả), Review Leader (người điều phối), Reviewer (người xem xét), Recorder/Scribe (người ghi chép) (slide 16)
- So sánh: RTC không có cuộc họp, tác giả tự chọn người và gửi tài liệu; RTD có cuộc họp và người điều phối; cả hai đều ghi vấn đề vào PRISM (slide 17–18)
- | FORMULAR | > Bước quy trình chính thức: kiểm tra sẵn sàng, chọn nhóm, ước lượng công sức, họp tổng quan (tuỳ chọn), review cá nhân, họp review, giải quyết vấn đề, xác minh, đóng (slide 20)

```ascii
Formal <-------------------------------------------> Informal
Inspection / FTR  Walkthrough  SPR        RTD  RTC
```

Tham khảo thêm: định mức công sức (slide 20), khi nào thực hiện review theo mô hình V (slide 14), so sánh chi tiết FTR, Structured Walkthrough và SPR (slide 22)

<!-- RMB
Tốc độ tham khảo: 5–6 trang tài liệu hoặc 150–200 dòng mã mỗi giờ mỗi người (slide 20).
Mô hình V: review yêu cầu, thiết kế hệ thống, kiến trúc, mô-đun và mã gắn với từng giai đoạn kiểm thử tương ứng (slide 14).
-->

---

## 4. Quy tắc Do và Don't (slide/trang 24–25)

- Khái niệm review hiệu quả: quy mô nhóm vừa phải, chuẩn bị đủ, có khoảng cách giữa họp tổng quan và họp review (slide 24) | CRITICAL | > kết quả review không dùng để đánh giá cá nhân; tác giả chịu trách nhiệm tìm cách sửa lỗi, không phải trong cuộc họp
- Phân loại / Thành phần:
  - Trước họp: quy mô nhỏ, chuẩn bị đầy đủ, mọi người hiểu vai trò (slide 24)
  - Trong họp: hạn chế thảo luận sâu về lỗi, ghi lại và quay lại sau; đúng giờ (slide 24)
  - Sau họp: ghi và theo dõi trong PRISM; review lại nếu lỗi nhiều ở phần đầu (slide 24)
  - Kỹ năng điều phối: giao tiếp, tự tin, quản lý thời gian; đánh giá sản phẩm chứ không đánh giá tác giả; luôn có ít nhất một nhận xét tích cực (slide 25)
- So sánh: người điều phối nên nêu vấn đề nhưng không giải quyết trong cuộc họp, trừ khi làm được nhanh (slide 25)
- | FORMULAR | > "Effective management of personal feelings is the key" (slide 25)

```ascii
Chuẩn bị -> Họp tổng quan -> Họp review (nêu vấn đề, không giải quyết) -> Tác giả sửa -> Đóng trong PRISM
```

Tham khảo thêm: danh sách kỹ năng và thái độ của người điều phối (slide 25)

<!-- RMB
Đánh giá sản phẩm, không đánh giá người: "tài liệu này thiếu" thay vì "bạn làm sai".
-->

---

## 5. Công cụ PRISM và ví dụ thực hành (slide/trang 26–29)

- Khái niệm PRISM (Project Review Issues and Defects Management): công cụ nội bộ của BGSV để theo dõi review, vấn đề và lỗi (slide 26) | CRITICAL | > vấn đề review phải được nhập và theo dõi đến khi đóng trong PRISM, không chỉ trong email hay cuộc họp
- Phân loại / Thành phần:
  - Chức năng: tạo review và thêm artifact, thêm vấn đề, theo dõi đến khi giải quyết và đóng, mở lại, gán lại, vô hiệu hóa review, nhật ký hoạt động, nhập từ Excel (slide 26)
  - Luồng chung: tạo review (Open) → gán vai trò → tạo artifact → thêm vấn đề → giải quyết (Resolved) → đóng vấn đề (Closed) → đóng review tự động khi mọi vấn đề đã đóng (slide 27)
  - Ví dụ thực hành: kiểm thử bãi đỗ xe tự động, cần phát hiện vị trí trống (slide 28–29)
- So sánh: nhóm kiểm thử tạo ca kiểm thử từ yêu cầu, gửi review (nội bộ hoặc bên ngoài), kết quả review cho phép chuyển sang giai đoạn kiểm thử tiếp theo (slide 29)
- | FORMULAR | > Câu hỏi thực hành: Làm sao kiểm thử yêu cầu phát hiện vị trí đỗ trống? Lợi ích của review là gì? (slide 28)

```ascii
Ca kiểm thử từ yêu cầu -> review (Preparation -> Checking -> Rework/Clarification -> Re-review) -> Completed
```

Tham khảo thêm: sơ đồ quy trình review kiểm thử đầy đủ (slide 29)

<!-- RMB
Ví dụ bãi đỗ: review ca kiểm thử trước khi thực hiện, không đợi đến khi chạy kiểm thử mới phát hiện thiếu sót.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Review là gì, và khác gì với kiểm thử? (slide 9)
- [ ] Giải thích đường cong chi phí có và không có phát hiện lỗi sớm (slide 10)
- [ ] Phân biệt RTC và RTD về cuộc họp, người điều phối, ghi nhận vấn đề (slide 17–18)
- [ ] Liệt kê bốn vai trò trong review và trách nhiệm chính của từng vai trò (slide 16)
- [ ] Vì sao kết quả review không dùng để đánh giá cá nhân? (slide 24)
- [ ] Vòng đời một vấn đề trong PRISM, từ Open đến Closed (slide 27)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 13 và 19: quy trình review ghi "Visit Proview for more detail" nhưng trong bài dùng PRISM. Cần xác nhận PROVIEW là thư viện quy trình còn PRISM là công cụ theo dõi
- [ ] Slide 27: sơ đồ có nhánh "No" từ Resolve Issue quay lại, chưa rõ điều kiện chuyển sang "Close Issue"
- [ ] Slide 29: sơ đồ quy trình review kiểm thử có nhiều nhánh (Rework, Re-Review, Clarification, Postpone) nhưng nhãn nhỏ và khó đọc; cần xem bản gốc để nắm điều kiện chính xác
- [ ] Slide 20: định mức công sức (5–6 trang mỗi giờ, 150–200 dòng mã mỗi giờ) là số liệu nội bộ; cần xác nhận có áp dụng cho dự án hiện tại không
- [ ] Slide 12: nội dung sự cố Japan Airlines 123 chỉ có văn bản trích và hình, không có năm và chi tiết đầy đủ trong slide

## Ghi chú nguồn

- Slide 1, 4, 30 là trang tiêu đề hoặc cảm ơn, không có nội dung học. Slide 5 là agenda có chữ đầy đủ.
- Slide 7, 8, 10, 12, 13, 14, 15, 19, 22, 27, 28, 29 có sơ đồ, bảng hoặc hình ảnh. Nội dung trong hình đã được đọc bằng ảnh trang; bảng so sánh slide 22 đọc được ở độ phân giải đã xem nhưng một số ô nhỏ có thể sai.
- Slide 27 chỉ có tiêu đề "Workflow" trong văn bản; toàn bộ luồng nằm trong hình.
