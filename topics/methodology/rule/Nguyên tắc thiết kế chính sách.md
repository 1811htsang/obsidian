---
tags:
  - methodology
  - design
---

# Thiết kế luật và chính sách

> Thuộc: [[Mô hình Quản trị Bản thân - Tổng quan]] · Tầng áp dụng: [[Kiến trúc Vận hành Đa tầng]] (Tầng Quy tắc)
> Liên quan: [[Pháp gia - Luật Bất Mâu Thuẫn]] · [[Pháp gia - Hình Danh Tham Đồng]] · [[Thể chế - Hiến pháp]] · [[Pháp quyền hiện đại - Quyền tự do mặc định]]

Bộ nguyên tắc để soạn một quy định (luật, chính sách, hay điều luật cá nhân) sao cho vận hành được. Phần lớn rút từ Pháp gia; phần kiểm chứng đối chiếu với tư duy kiểm thử phần mềm.

## 1. Nguyên tắc nền tảng (Pháp gia)

| # | Nguyên tắc | Ý nghĩa | Nguồn |
| :-- | :--- | :--- | :--- |
| 1 | Minh pháp (rõ ràng, đo lường được) | Quy định nói rõ điều gì bị cấm hoặc yêu cầu, và kiểm tra được việc tuân thủ | Thương Ưởng; [[Pháp gia - Hình Danh Tham Đồng]] |
| 2 | Bất vi nan (khả thi) | Không đặt yêu cầu vượt năng lực thực thi | Thương Ưởng; [[Pháp gia - Luật Bất Mâu Thuẫn]] |
| 3 | Bất mâu thuẫn | Hai quy định không được phủ định nhau trên cùng đối tượng, cùng thời điểm | Hàn Phi; [[Pháp gia - Luật Bất Mâu Thuẫn]] |
| 4 | Định danh đơn trị | Mỗi khái niệm chỉ có một cách hiểu | [[Pháp gia - Hình Danh Tham Đồng]] |
| 5 | Chức phận khớp hành vi | Quyền hạn và trách nhiệm đi kèm đúng chức danh; làm thừa cũng bị coi là sai | [[Pháp gia - Hình Danh Tham Đồng]] |

## 2. Giới hạn can thiệp

- **Tự do làm mặc định:** chỉ đặt quy định khi có lý do rõ ràng (lợi ích chung, an toàn, quyền của người khác). Xem [[Pháp quyền hiện đại - Quyền tự do mặc định]].
- **Không can thiệp thừa:** quy định quá nhiều làm triệt tiêu sinh lực tự nhiên. Xem [[Đạo gia - Vô vi]].
- **Phân tầng ưu tiên:** khi hai quy định va chạm, phải có thứ tự ưu tiên đã định sẵn. Nếu không, hệ thống tê liệt hoặc bị lách.

## 3. Vận hành và kiểm chứng

Phần này ánh xạ từ [[7 Nguyên tắc kiểm thử]] (ISTQB). Đây là phép so sánh có chủ đích, không phải quy tắc pháp lý.

- **Kiểm chứng sớm:** review quy định trước khi áp dụng, giống shift-left trong kiểm thử. Chi phí sửa một quy định sai tăng nhanh khi nó đã đi vào thực tế.
- **Ưu tiên theo rủi ro:** không thể thực thi đều mọi điều khoản. Tập trung vào chỗ rủi ro cao, vì lỗi thường tập trung theo cụm.
- **Cập nhật định kỳ:** quy định cũ dần mất tác dụng khi hoàn cảnh đổi, giống bộ test bị "chai" (nghịch lý thuốc trừ sâu).
- **Ngữ cảnh quyết định cách làm:** không có một bộ quy định dùng cho mọi tình huống.
- **Tuân thủ không đồng nghĩa hiệu quả:** quy định được làm đúng vẫn có thể không đạt mục tiêu thật. Xem [[Kiểm thử]] về việc không chứng minh được "không còn lỗi".

## 4. Đo lường và cạm bẫy chỉ số

- Đo lường là công cụ của [[Mặc gia - Thực dụng]], nhưng chỉ số dễ thay thế mục đích. Khi chỉ tiêu bị tối ưu, nó thôi phản ánh điều cần đo.
- Minh chứng: [[Case Study - Chuyển giao Quyền lực và Tha hóa Kỹ trị]] (sùng bái chỉ số KPI).
- Luôn ghép chỉ số với một mục tiêu có giá trị, không để chỉ số đứng một mình.

## 5. Giám sát độc lập

Quy định cần cơ chế kiểm tra tách khỏi người thực thi (Ngự sử đài trong lịch sử, kiểm toán trong quản trị hiện đại). Ở cá nhân, xem [[Nguyên tắc Phòng ngừa Tha hóa Cá nhân]] (mục thanh tra độc lập).

## 6. Áp dụng cho hiến pháp cá nhân

Checklist khi soạn một điều luật cho bản thân:

1. Định nghĩa từng thuật ngữ bằng tiêu chí quan sát được (Danh).
2. Viết cách kiểm chứng: làm sao biết đã tuân thủ (Hình).
3. Đối chiếu với các điều luật khác để tìm mâu thuẫn.
4. Thử xem có làm được trong điều kiện thực tế không (bất vi nan).
5. Xếp thứ tự ưu tiên nếu có va chạm.
6. Đặt lịch rà soát.

**Ví dụ:** "Làm việc sâu 2 tiếng mỗi sáng".

- Danh: tắt thông báo, chỉ làm một đầu việc.
- Hình: ghi nhật ký mỗi sáng để kiểm chứng.
- Mâu thuẫn tiềm ẩn: nếu có điều luật "phản hồi tin nhắn trong 30 phút", phải xếp thứ tự ưu tiên trước.

## Liên kết

- Tổng quan: [[Mô hình Quản trị Bản thân - Tổng quan]]
- Nguyên tắc Pháp gia: [[Pháp gia - Hình Danh Tham Đồng]] · [[Pháp gia - Luật Bất Mâu Thuẫn]] · [[Pháp gia - Pháp Thuật Thế]]
- Kiểm thử: [[Kiểm thử]] · [[7 Nguyên tắc kiểm thử]]
- Rủi ro: [[Rủi ro hệ thống và Nguyên tắc phòng ngừa]]
