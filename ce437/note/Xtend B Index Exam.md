# ĐỀ ÔN TẬP 2 – CHUYÊN ĐỀ THIẾT KẾ HỆ THỐNG NHÚNG 1 (CE437)

**Thời gian:** 70 phút
**Hình thức:** Trắc nghiệm (5 điểm, 0.25 điểm/câu, chọn 1 đáp án đúng nhất) và tự luận (5 điểm)
**Phạm vi:** P2 (Design Principles), P3 (Review), M3 (Clean Code), T1 (Automotive Basics), T5 (Testing)

> Đáp án nằm ở cuối đề. Hãy làm bài xong rồi mới mở phần đáp án.

---

## PHẦN I. TRẮC NGHIỆM (20 câu)

**Câu 1.** Trong chuỗi lỗi, "fault" (defect) là gì?
A. Hành động sai của con người trong quá trình phát triển
B. Biểu hiện của lỗi con người nằm sẵn trong phần mềm
C. Sự lệch khỏi kết quả mong đợi khi hệ thống chạy
D. Một yêu cầu thay đổi từ khách hàng

**Câu 2.** Nguyên tắc kiểm thử "kiểm thử chỉ có thể chứng minh sự hiện diện của lỗi, không chứng minh không có lỗi" là nguyên tắc số mấy trong bảy nguyên tắc ISTQB?
A. Nguyên tắc 1
B. Nguyên tắc 3
C. Nguyên tắc 5
D. Nguyên tắc 7

**Câu 3.** Verification trả lời câu hỏi nào?
A. Có đang xây dựng đúng sản phẩm mà khách hàng cần không?
B. Có đang xây dựng sản phẩm đúng cách theo đặc tả không?
C. Khách hàng có hài lòng với sản phẩm không?
D. Chi phí có vượt dự toán không?

**Câu 4.** Trong kiểm thử đơn vị với stub và driver, stub thay thế cho thành phần nào?
A. Thành phần được gọi (callee)
B. Thành phần gọi (caller)
C. Cơ sở dữ liệu
D. Giao diện người dùng

**Câu 5.** Theo bài giảng, lỗi được phát hiện ở giai đoạn nào có chi phí sửa thấp nhất?
A. Sau khi bàn giao cho khách hàng
B. Kiểm thử hồi quy
C. Giai đoạn định nghĩa yêu cầu
D. Giai đoạn mã nguồn

**Câu 6.** Hai biến `UINT8 a, b` (mỗi biến 8 bit) có bao nhiêu tổ hợp đầu vào khác nhau?
A. 256
B. 65.536
C. 16
D. 4.294.967.296

**Câu 7.** Trong một buổi review chính thức (formal review), vai trò nào chịu trách nhiệm ghi chép các vấn đề được nêu?
A. Author
B. Reviewer
C. Recorder (Scribe)
D. Review Leader

**Câu 8.** Trong RTC (Review Through Comments), điều nào đúng?
A. Có cuộc họp do người điều phối dẫn dắt
B. Không họp; tác giả gửi tài liệu và nhận nhận xét bằng văn bản
C. Bắt buộc có người điều phối trực tiếp tại chỗ
D. Là phương pháp chính thức của BGSV

**Câu 9.** Theo nguyên tắc review, kết quả review được dùng để làm gì?
A. Đánh giá năng lực cá nhân của tác giả
B. Đánh giá sản phẩm, không đánh giá con người
C. Tính thưởng cho nhóm
D. Xếp hạng lập trình viên

**Câu 10.** PRISM trong bài giảng P3 là gì?
A. Một ngôn ngữ lập trình
B. Công cụ nội bộ của BGSV để theo dõi review, vấn đề và lỗi
C. Chuẩn an toàn chức năng cho ô tô
D. Giao thức truyền thông trên CAN bus

**Câu 11.** Theo Clean Code, một hàm lý tưởng nên như thế nào về tác dụng phụ (side effects)?
A. Có thể có tác dụng phụ ngầm để tiết kiệm bộ nhớ
B. Không gây tác dụng phụ ngoài ý muốn
C. Luôn trả về mã lỗi
D. Gọi nhiều hàm khác nhau trong cùng một hàm

**Câu 12.** Nguyên lý Separation of Concerns (SoC) được hiểu đúng nhất là?
A. Mỗi thành phần có một trách nhiệm duy nhất
B. Copy đoạn code nhiều lần để dễ đọc
C. Thêm tính năng dự phòng cho tương lai
D. Áp dụng mẫu thiết kế ở mọi nơi

**Câu 13.** Nguyên lý YAGNI ("You Ain't Gonna Need It") khuyến nghị điều gì?
A. Không chuẩn bị cho các thay đổi tương lai có thể không bao giờ xảy ra
B. Luôn viết mã phức tạp để dự phòng
C. Không cần kiểm thử
D. Nên thêm nhiều tính năng dự phòng

**Câu 14.** Chữ "L" trong SOLID là viết tắt của nguyên lý nào?
A. Liskov Substitution
B. Layered Architecture
C. Loose Coupling
D. Logic Separation

**Câu 15.** Cohesion (độ kết nối nội tại) là gì?
A. Mức độ liên kết giữa các module với nhau
B. Mức độ liên kết giữa các thành phần bên trong một module
C. Số dòng code trong một module
D. Số lượng interface của một module

**Câu 16.** Trên CAN bus, có bao nhiêu dạng khung (frame types)?
A. 2
B. 3
C. 4
D. 5

**Câu 17.** Trong giao thức chẩn đoán UDS (ISO 14229), "SID" là viết tắt của?
A. Service Identifier
B. System Interface Data
C. Signal Input Device
D. Serial Interface Driver

**Câu 18.** Thành phần nào thuộc hệ thống truyền động (Powertrain)?
A. Instrument Cluster
B. Radio
C. Engine
D. Airbag

**Câu 19.** Chức năng nào thuộc nhóm ADAS?
A. Automatic Parking
B. Radio
C. Instrument Cluster
D. Vacuum Booster

**Câu 20.** SAE định nghĩa bao nhiêu mức tự động lái, từ mức 0 đến mức 5?
A. 4
B. 5
C. 6
D. 7

---

## PHẦN II. TỰ LUẬN (5 điểm)

**Câu 21 (2 điểm).** Trình bày chu trình TDD (Red → Green → Refactor): mỗi bước làm gì và vì sao chu trình này giúp mã nguồn dễ thay đổi. Minh họa bằng một ví dụ ngắn về việc đặt tên biến hoặc tách hàm theo nguyên tắc Clean Code.

**Câu 22 (3 điểm).** Trình bày bốn mức kiểm thử (unit, integration, system, acceptance): đối tượng kiểm thử và người thực hiện chính của từng mức. Giải thích sự khác nhau giữa verification và validation. Theo bạn, trong review, cách tiếp cận nào phù hợp hơn cho một bản thiết kế kiến trúc quan trọng: RTC hay formal review? Vì sao?

---

## ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM

| Câu | Đáp án | Câu | Đáp án |
| :-: | :-: | :-: | :-: |
| 1 | B | 11 | B |
| 2 | A | 12 | A |
| 3 | B | 13 | A |
| 4 | A | 14 | A |
| 5 | C | 15 | B |
| 6 | B | 16 | C |
| 7 | C | 17 | A |
| 8 | B | 18 | C |
| 9 | B | 19 | A |
| 10 | B | 20 | C |

### Giải thích ngắn cho một số câu dễ nhầm:

- **Câu 1:** Error là hành động sai của người, fault là lỗi nằm trong phần mềm, failure là sự cố khi chạy.
- **Câu 6:** Mỗi bit thêm vào đầu vào nhân số tổ hợp với 2. Hai biến 8 bit có 2^8 × 2^8 = 2^16 = 65.536 tổ hợp.
- **Câu 16:** Bốn dạng khung là Data, Remote, Error, Overload.
- **Câu 20:** SAE có sáu mức từ 0 đến 5.

### Hướng dẫn chấm tự luận

*Câu 21 (2 điểm):* Mô tả đúng ba bước Red, Green, Refactor (1,0 điểm). Nêu lợi ích: test đóng vai trò tài liệu, giảm nỗi sợ khi thay đổi (0,5 điểm). Ví dụ minh họa hợp lý (0,5 điểm).

*Câu 22 (3 điểm):*

- Bốn mức kiểm thử với đối tượng và người thực hiện: unit (lập trình viên, cô lập), integration (giao tiếp giữa thành phần), system (toàn hệ thống, chức năng và phi chức năng), acceptance (khách hàng hoặc người dùng) (1,5 điểm).
- Verification: xây dựng đúng cách (đối chiếu đặc tả). Validation: xây dựng đúng sản phẩm (đối chiếu nhu cầu khách hàng) (0,75 điểm).
- Lựa chọn và lập luận: formal review phù hợp cho thiết kế kiến trúc quan trọng vì cần kiểm soát chặt, có vai trò rõ ràng và ghi nhận trong PRISM; RTC có thể dùng cho thay đổi nhỏ. Đánh giá lập luận (0,75 điểm).
