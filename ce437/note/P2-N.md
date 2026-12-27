---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: P2 - Design Principles (P2_Design_Principles.pdf)

> Trước: [[bea/note/P1-N]] · Tiếp theo: [[bea/note/P3-N]] · PDF: [P2_Design_Principles.pdf](../pdf/P2_Design_Principles.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > mẫu / mnemonic · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Giới thiệu và lý do cần nguyên lý thiết kế (slide 7–11) → Danh sách nguyên lý: SoC, DRY, KISS, YAGNI, SOLID (13–20) → HLD, LLD, thiết kế tĩnh và động (21–25) → Công cụ và trách nhiệm tuân thủ (26–29)
- Điểm quan trọng nhất: nguyên lý thiết kế là tư duy hướng dẫn, không phải luật cứng; tuân thủ là trách nhiệm của từng người, không thể chỉ dựa vào review hay kiểm tra tự động (slide 8, 29)

---

## 1. Nguyên lý thiết kế là gì và để làm gì (slide/trang 7–11)

- Khái niệm nguyên lý thiết kế phần mềm: khuyến nghị phổ quát cho kỹ thuật phần mềm tốt, không phải mẫu thiết kế và không phải luật cứng (slide 7–8) | CRITICAL | > nguyên lý tạo thành một tư duy (mindset) cho thiết kế kiến trúc và thiết kế chi tiết
- Phân loại / Thành phần:
  - Nguyên lý khác với mẫu thiết kế: mẫu giải quyết một bài toán cụ thể, nguyên lý thì không (slide 8)
  - Nguyên lý khác với MISRA: MISRA là luật kiểm được, nguyên lý là khuyến nghị (slide 8)
  - Lợi ích: tính nhất quán khái niệm, chất lượng (modularity, maintainability, reusability), mục tiêu kinh doanh (slide 10–11)
- So sánh: các nguyên lý có thể mâu thuẫn, ví dụ "tách biệt mối quan tâm" và "giữ đơn giản" (KISS) (slide 8)
- | FORMULAR | > Nguyên lý không phải mẫu: mẫu = lời giải cho bài toán cụ thể; nguyên lý = hướng suy nghĩ chung (slide 8)

```ascii
Nguyên lý -> tư duy (mindset) -> tính nhất quán khái niệm -> chất lượng -> mục tiêu kinh doanh
```

Tham khảo thêm: các mục tiêu kinh doanh như giảm chi phí phát triển và kiểm thử, cho phép developer chuyển giữa các dự án (slide 10)

<!-- RMB
Nguyên lý là gợi ý; khi hai nguyên lý xung đột, chọn theo bài toán và ghi lý do.
-->

---

## 2. Danh sách nguyên lý được chọn (slide/trang 13–20)

- Khái niệm tách biệt mối quan tâm (SoC): mỗi phần của bài toán nằm ở một phần tử giải pháp riêng, mỗi thành phần có một trách nhiệm duy nhất (slide 14) | CRITICAL | > SoC kết hợp với DRY là hai nguyên lý phụ thuộc nhiều nhất vào chính người viết thiết kế (slide 29)
- Phân loại / Thành phần:
  - DRY (Don't Repeat Yourself): không cài cùng một thứ nhiều lần, không clone-and-own; ví dụ bộ định thời phần mềm (slide 16)
  - KISS (Keep It Simple, Stupid): không làm điều phức tạp nếu giải pháp đơn giản đủ dùng (slide 13)
  - YAGNI (You Ain't Gonna Need It): không chuẩn bị cho thay đổi tương lai có thể không bao giờ xảy ra (slide 13)
  - SOLID, bộ năm nguyên lý thường áp dụng cho lập trình hướng đối tượng (slide 13)
- So sánh: SoC cho phép lớp tách rời; DRY cho phép sửa một chỗ; KISS và YAGNI giữ hệ thống nhỏ gọn (slide 13–16)
- | FORMULAR | > SOLID = S (Single responsibility) · O (Open/closed) · L (Liskov substitution) · I (Interface segregation) · D (Dependency inversion) (slide 13)

```ascii
Tầng ứng dụng  ->  [trừu tượng hóa: interface]  <-  Tầng driver/actuator
(Dependency inversion: cả hai phụ thuộc vào interface, không phụ thuộc chi tiết)
```

Tham khảo thêm: kiến trúc phân lớp nghiêm ngặt (slide 15), Open/Closed với Pipes & Filters (17), Liskov với ví dụ trực thăng và ô tô (18), Interface Segregation với ví dụ ATM (19), Dependency Inversion với AUTOSAR RTE (20)

<!-- RMB
SoC ≈ SRP: một lớp, một lý do để thay đổi.
Liskov: nếu đổi hành vi thì đổi tên, không đổi implementation mà giữ nguyên hành vi.
Dependency inversion là lý do ra đời của AUTOSAR RTE.
-->

---

## 3. Thiết kế mức cao và mức thấp, tĩnh và động (slide/trang 21–25)

- Khái niệm HLD (High Level Design): thiết kế tổng thể cấp hệ thống, gồm kiến trúc, thiết kế cơ sở dữ liệu, quan hệ giữa các module và hàm (slide 21) | CRITICAL | > LLD (Low Level Design) chi tiết hóa HLD ở mức thành phần, định nghĩa logic thực thi của từng thành phần
- Phân loại / Thành phần:
  - Thiết kế tĩnh (static design): sơ đồ chức năng, thể hiện cấu trúc và quan hệ giữa các thành phần (slide 24)
  - Thiết kế động (dynamic design): sơ đồ thời gian và luồng điều khiển, thể hiện hành vi theo thời gian (slide 25)
  - Ví dụ LLD: sơ đồ hoạt động của một tác vụ định kỳ 10 ms, gồm kiểm tra cờ cập nhật, giải mã dữ liệu và gọi hàm cập nhật (slide 23, 25)
- So sánh: thiết kế tĩnh trả lời "có những gì và quan hệ thế nào"; thiết kế động trả lời "chạy theo thứ tự nào, khi nào" (slide 24–25)
- | FORMULAR | > HLD (hệ thống) → LLD (thành phần) → sơ đồ tĩnh (cấu trúc) và sơ đồ động (thời gian) (slide 21)

```ascii
Hệ thống (HLD) --phân rã--> Thành phần (LLD) --mô tả--> [tĩnh: cấu trúc] + [động: hành vi theo thời gian]
```

Tham khảo thêm: công cụ vẽ (slide 26)

<!-- RMB
Không có HLD thì LLD thiếu bối cảnh; không có LLD thì HLD không thể triển khai.
-->

---

## 4. Công cụ và tuân thủ nguyên lý (slide/trang 26–29)

- Khái niệm tuân thủ: nguyên lý được áp dụng nhất quán, vi phạm là dấu hiệu cần cải tiến hoặc tái cấu trúc (slide 28) | CRITICAL | > tuân thủ là trách nhiệm của bạn, review và kiểm tra tĩnh chỉ hỗ trợ
- Phân loại / Thành phần:
  - Công cụ thiết kế: Enterprise Architect, Rhapsody, Microsoft Visio (slide 26)
  - Hỗ trợ: review và kiểm tra tĩnh (slide 29)
  - Trách nhiệm cá nhân: cân nhắc SoC trong quá trình phát triển cây tính năng; nếu thấy vi phạm, làm rõ với kiến trúc sư phần mềm (slide 29)
- So sánh: vi phạm nguyên lý là dấu hiệu cần refactor; vi phạm MISRA là lỗi có thể đo được (slide 8, 28)
- | FORMULAR | > Lý do tuân thủ: định hướng chiến lược, hỗ trợ mục tiêu kinh doanh và chất lượng, giúp ra quyết định thiết kế, dẫn tới tính nhất quán khái niệm (slide 28)

```ascii
Quan sát vi phạm -> làm rõ với kiến trúc sư -> refactor -> lặp lại
```

Tham khảo thêm: nhắc lại trách nhiệm cá nhân với SoC và DRY (slide 29)

<!-- RMB
Review và kiểm tra tĩnh chỉ bắt được một phần; SoC và DRY phụ thuộc vào ý thức của chính bạn.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Nguyên lý thiết kế khác mẫu thiết kế như thế nào? Cho một ví dụ mỗi loại (slide 8)
- [ ] Hai nguyên lý nào có thể mâu thuẫn, và bạn sẽ quyết định ra sao? (SoC và KISS, slide 8)
- [ ] Liệt kê 5 nguyên lý SOLID và một ví dụ cho từng nguyên lý (slide 13–20)
- [ ] Tại sao kiến trúc phân lớp nghiêm ngặt giúp thay bộ truyền động mà không đổi ứng dụng? (slide 15)
- [ ] Phân biệt thiết kế tĩnh và thiết kế động, mỗi loại trả lời câu hỏi gì? (slide 24–25)
- [ ] Vì sao AUTOSAR RTE là ví dụ của dependency inversion? (slide 20)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 22 (HLD), 23 (LLD), 24 (static design): sơ đồ có chữ nhỏ, không đọc được chi tiết ở độ phân giải của tài liệu; cần xem bản gốc để nắm tên thành phần
- [ ] Slide 25 (dynamic design): tên tác vụ trong sơ đồ (Epsin_10ms_SAS) là tên của ví dụ thực tế; cần giảng viên xác nhận ý nghĩa tên và cờ trạng thái
- [ ] Slide 21: danh sách có thêm mục "Architecture Diagrams (Functionality Level)" nhưng không nói rõ có thuộc HLD hay LLD
- [ ] Slide 8 và 9 nhắc lại gần như cùng một nội dung; không chắc có phải chủ ý của slide không
- [ ] Slide 16: ví dụ DRY chỉ ghi "SW timer" mà không giải thích cụ thể cách tái sử dụng

## Ghi chú nguồn

- Slide 1, 4, 6, 12, 27, 30 là trang tiêu đề hoặc chia phần, không có nội dung học. Slide 5 là agenda có chữ đầy đủ.
- Slide 14, 15, 16, 17, 18, 19, 20 có chữ đầy đủ và thêm hình minh họa; nội dung hình đã được đối chiếu bằng ảnh trang.
- Slide 22, 23, 24, 25 là sơ đồ kỹ thuật: phần chữ trong hình không đọc được rõ ở độ phân giải đã xem.
