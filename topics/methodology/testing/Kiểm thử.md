---
tags:
  - testing
  - methodology
---

# Định nghĩa

**Kiểm thử (Testing)** là tập hợp các hoạt động nhằm phát hiện lỗi (**defect**) và đánh giá chất lượng của sản phẩm công việc (đối tượng kiểm thử – **test object**).

## Phân loại (Kiểm chứng & Thẩm định)

Kiểm thử không chỉ giới hạn ở việc thực thi ca kiểm thử (chạy test), mà bao gồm cả:

- **Kiểm chứng (Verification):** Xác nhận đối tượng kiểm thử có đáp ứng đúng các yêu cầu đã được đặc tả hay không (*"Xây dựng sản phẩm đúng cách"*).
- **Thẩm định (Validation):** Xác nhận đối tượng kiểm thử có đáp ứng nhu cầu của người dùng và các bên liên quan trong môi trường vận hành thực tế hay không (*"Xây dựng đúng sản phẩm cần thiết"*).

## Mục tiêu kiểm thử

Các mục tiêu kiểm thử (**test objective**) điển hình bao gồm:

- Đánh giá các sản phẩm công việc (như yêu cầu, user story, thiết kế và mã nguồn).
- Gây ra sự cố (**failure**) và phát hiện lỗi (**defect**).
- Đảm bảo đạt được mức độ bao phủ (**coverage**) cần thiết của đối tượng kiểm thử.
- Giảm mức độ rủi ro về chất lượng phần mềm không đạt yêu cầu.
- Kiểm chứng xem các yêu cầu đã đặc tả có được đáp ứng hay không.
- Kiểm chứng sự tuân thủ của đối tượng kiểm thử với các yêu cầu hợp đồng, pháp lý và quy định.
- Cung cấp thông tin cho các bên liên quan để hỗ trợ việc ra quyết định sáng suốt.
- Tạo dựng niềm tin vào chất lượng của đối tượng kiểm thử.
- Thẩm định xem đối tượng kiểm thử có hoàn chỉnh và hoạt động đúng như mong đợi của các bên liên quan hay không.

> **Lưu ý:** Mục tiêu kiểm thử có thể thay đổi tùy thuộc vào bối cảnh (sản phẩm, quy trình phát triển, rủi ro và tổ chức).

## Phân biệt Kiểm thử (Testing) và Gỡ lỗi (Debugging)

Kiểm thử và gỡ lỗi (**debugging**) là hai hoạt động tách biệt:

- **Với kiểm thử động (Dynamic testing):** Kiểm thử làm lộ ra sự cố (**failure**) do lỗi gây ra; sau đó hoạt động gỡ lỗi sẽ tái hiện sự cố, chẩn đoán nguyên nhân gốc rễ (tìm defect) và sửa lỗi. Cuối cùng, **kiểm thử xác nhận (confirmation testing)** được thực hiện để kiểm tra bản sửa lỗi đã giải quyết vấn đề chưa.
- **Với kiểm thử tĩnh (Static testing):** Kiểm thử phát hiện trực tiếp lỗi (**defect**) trong sản phẩm công việc nên gỡ lỗi chỉ cần loại bỏ trực tiếp lỗi đó mà không cần bước tái hiện hay chẩn đoán.

> **Bẫy thường gặp:**
>
> - *"Chứng minh phần mềm không còn lỗi"* **không bao giờ** là mục tiêu của kiểm thử.
> - Hành động sửa mã nguồn (fix code) thuộc về **gỡ lỗi (debugging)**, **không phải** kiểm thử.

## Liên kết

- Nguyên tắc ràng buộc [[7 Nguyên tắc kiểm thử]]
