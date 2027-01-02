# ĐỀ ÔN TẬP 1 – CHUYÊN ĐỀ THIẾT KẾ HỆ THỐNG NHÚNG 1 (CE437)

**Thời gian:** 70 phút
**Hình thức:** Trắc nghiệm (5 điểm, 0.25 điểm/câu, chọn 1 đáp án đúng nhất) và tự luận (5 điểm)
**Phạm vi:** M1 (SDLC, V-model, Agile/Scrum), M3 (Clean Code), P1 (Requirements Engineering), T1 (Automotive Basics), T5 (Testing)

> Đáp án nằm ở cuối đề. Hãy làm bài xong rồi mới mở phần đáp án.

---

## PHẦN I. TRẮC NGHIỆM (20 câu)

**Câu 1.** Trong Scrum, ai chịu trách nhiệm quản lý Product Backlog và quyết định thứ tự ưu tiên các mục theo giá trị kinh doanh?
A. Scrum Master
B. Product Owner
C. Development Team
D. Project Manager

**Câu 2.** Theo bài giảng M1, thời lượng tối đa của Sprint Planning cho một Sprint 1 tháng là bao nhiêu?
A. 4 giờ
B. 8 giờ
C. 3 giờ
D. 15 phút

**Câu 3.** Daily Scrum có thời lượng tối đa bao nhiêu phút mỗi ngày?
A. 5 phút
B. 10 phút
C. 15 phút
D. 30 phút

**Câu 4.** Điểm khác biệt chính giữa Sprint Review và Sprint Retrospective là gì?
A. Review nhìn lại cách làm việc; Retrospective demo sản phẩm cho stakeholder
B. Review demo sản phẩm và xác định mục Done/Not Done; Retrospective nhìn lại cách làm việc để cải tiến Sprint sau
C. Cả hai đều do Product Owner điều phối
D. Cả hai đều có thời lượng không giới hạn

**Câu 5.** Trong Waterfall, thứ tự nào đúng?
A. Requirements → Design → Implementation → Verification → Maintenance
B. Requirements → Analysis → Design → Implementation → Testing
C. Design → Implementation → Deployment → Analysis → Improvement
D. Analysis → Design → Testing → Implementation → Deployment

**Câu 6.** Trong V-model, kiểm thử tích hợp (Integration Test) đối ứng với giai đoạn thiết kế nào?
A. Implementation
B. Detailed Design
C. System/SW Architecture Design
D. Requirements Elicitation

**Câu 7.** Truy vết ngang (horizontal traceability) trong V-model nối những gì?
A. Yêu cầu với mã nguồn
B. Giai đoạn thiết kế với giai đoạn kiểm thử tương ứng
C. Kiểm thử đơn vị với kiểm thử hệ thống
D. Yêu cầu khách hàng với phản hồi sau phát hành

**Câu 8.** Trong tiêu chí 4C của yêu cầu, tiêu chí nào đòi hỏi yêu cầu không mâu thuẫn với các yêu cầu khác?
A. Complete
B. Correct
C. Consistent
D. Clear

**Câu 9.** Yêu cầu "Hệ thống shall phản hồi lệnh người dùng trong 200 ms" thuộc loại nào?
A. Yêu cầu chức năng
B. Yêu cầu phi chức năng (chất lượng)
C. Ràng buộc tổ chức
D. Mong muốn (wish) của stakeholder

**Câu 10.** Trong chu trình TDD, bước nào viết một test case và xác nhận test đó thất bại?
A. Green
B. Refactor
C. Red
D. Commit

**Câu 11.** Trong nguyên tắc F.I.R.S.T của unit test, chữ "I" là viết tắt của?
A. Integrated
B. Independent
C. Immediate
D. Iterative

**Câu 12.** Ghi chú `int d; // elapsed time in days` nên được cải tiến thành cách nào theo nguyên tắc Clean Code?
A. `int d2;`
B. `int elapsedTimeInDays;`
C. `int t;`
D. `int x;`

**Câu 13.** Loại comment nào được xem là comment xấu (bad comment) theo M3?
A. Legal
B. Journal (ghi nhật ký thay đổi)
C. Warning of consequences
D. TODO

**Câu 14.** Lặp lại cùng một thuật toán, dù viết khác đi, có vi phạm nguyên tắc DRY không?
A. Không, vì code khác nhau
B. Có, vì đó vẫn là sự trùng lặp thuật toán
C. Không, nếu số dòng dưới 10
D. Chỉ vi phạm khi copy-paste nguyên văn

**Câu 15.** Theo nguyên tắc viết hàm trong Clean Code, số tham số truyền vào hàm nên như thế nào?
A. Càng nhiều càng tốt
B. Càng ít càng tốt
C. Luôn đúng 3 tham số
D. Không quan trọng

**Câu 16.** Trong bốn quy tắc Emergent Design, quy tắc nào có mức ưu tiên thấp nhất?
A. Run all the tests
B. No duplication
C. Expressive
D. Minimal classes and methods

**Câu 17.** Theo hệ thống phân loại SAE, mức 3 có đặc điểm nào?
A. Không có hệ thống tự lái
B. Tự lái có điều kiện; người lái phải sẵn sàng tiếp quản khi được yêu cầu
C. Không cần người lái trong mọi điều kiện
D. Chỉ hỗ trợ điều khiển một trục

**Câu 18.** ESP (Electronic Stability Program) giải quyết vấn đề gì?
A. Ngăn bánh xe bị khóa khi phanh gấp
B. Ngăn bánh xe quay trơn khi khởi hành
C. Ổn định xe khi trượt ngang bằng phanh từng bánh và điều khiển động cơ
D. Trợ lực cho vô lăng

**Câu 19.** Thiết bị nào khuếch đại lực đạp phanh dựa trên chênh áp chân không?
A. iBooster
B. Vacuum booster
C. Differential
D. ABS modulator

**Câu 20.** Trong chuỗi khuếch đại lực phanh: lực đạp 250 N, qua bàn đạp tỷ số ×4, trợ lực ×4,2, xi-lanh chính rồi phanh ×4,4. Lực phanh cuối cùng gần đúng là bao nhiêu?
A. 4.200 N
B. 18.480 N
C. 1.000 N
D. 74 N

---

## PHẦN II. TỰ LUẬN (5 điểm)

**Câu 21 (2 điểm).** Trình bày các vai trò chính trong Scrum (Product Owner, Development Team, Scrum Master) và hai sự kiện Scrum mà bạn cho là quan trọng nhất đối với việc phát triển phần mềm nhúng ô tô. Giải thích lý do.

**Câu 22 (3 điểm).** Trình bày các giai đoạn của mô hình V (V-model) trong phát triển phần mềm ECU ô tô, từ yêu cầu hệ thống đến kiểm thử hệ thống. Nêu rõ truy vết ngang và truy vết dọc. Theo bạn, bước nào là quan trọng nhất? Tại sao?

---

## ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM

| Câu | Đáp án | Câu | Đáp án |
| :-: | :-: | :-: | :-: |
| 1 | B | 11 | B |
| 2 | B | 12 | B |
| 3 | C | 13 | B |
| 4 | B | 14 | B |
| 5 | B | 15 | B |
| 6 | C | 16 | D |
| 7 | B | 17 | B |
| 8 | C | 18 | C |
| 9 | B | 19 | B |
| 10 | C | 20 | B |

### Giải thích ngắn cho một số câu dễ nhầm

- **Câu 5:** Đáp án A có "Verification/Maintenance" nhưng chuỗi chuẩn của bài giảng là Requirements → Analysis → Design → Implementation → Testing.
- **Câu 6:** Theo M1/T5, kiểm thử tích hợp đối ứng với thiết kế kiến trúc (architecture), còn unit test đối ứng với thiết kế chi tiết.
- **Câu 20:** 250 × 4 = 1.000 N; × 4,2 = 4.200 N; × 4,4 = 18.480 N.

### Hướng dẫn chấm tự luận

*Câu 21 (2 điểm):* Nêu đủ 3 vai trò, mỗi vai trò 0,3 điểm (trách nhiệm chính: PO quản lý backlog và ROI; Dev Team tự tổ chức, 3–9 người; SM loại bỏ trở ngại, điều phối sự kiện). Nêu 2 sự kiện, mỗi sự kiện 0,35 điểm, có giải thích lý do.

*Câu 22 (3 điểm):*

- Nhánh trái (thiết kế): Requirements Elicitation → System Requirements → System Architecture → SW Requirements → SW Architecture & Detailed Design → Implementation (1,0 điểm).
- Nhánh phải (kiểm thử): Unit → Component → Integration → SW Test → System IT → System Test (0,5 điểm).
- Truy vết ngang: thiết kế ↔ kiểm thử tương ứng; truy vết dọc: từ yêu cầu hệ thống xuống thiết kế và mã nguồn (0,5 điểm).
- Bước quan trọng nhất: chấp nhận câu trả lời có lập luận, ví dụ yêu cầu (lỗi ở đây lan xuống mọi giai đoạn; theo chi phí sửa lỗi tăng dần) hoặc kiểm thử (cần để xác minh). Đánh giá lập luận (1,0 điểm).
