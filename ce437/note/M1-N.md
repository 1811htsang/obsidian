# Tổng hợp kiến thức cần ghi nhớ: Module M1 - Software Development Life Cycle (M1_Software_Development_Life_Cycle.pdf)

> Tiếp theo: [[ce437/note/M3-N]] · PDF: [M1_Software_Development_Life_Cycle.pdf](../pdf/M1_Software_Development_Life_Cycle.pdf)

**Chương trình:** BGSV Embedded Academy (BEA) Program  
**Đơn vị phát hành:** Bosch Global Software Technologies Company Limited

---

## 1. Vòng đời phát triển phần mềm (SDLC)

### 1.1. Khái niệm

- Phát triển phần mềm có vòng đời riêng, tương tự vòng đời tự nhiên (ví dụ bướm: Trứng $\rightarrow$ Sâu $\rightarrow$ Nhộng $\rightarrow$ Bướm).

### 1.2. Các giai đoạn chính

- **Requirement Analysis:** Phân tích yêu cầu.
- **Design:** Thiết kế.
- **Implementation:** Hiện thực hóa, lập trình.
- **Testing:** Kiểm thử.
- **Evolution:** Phát triển, tiến hóa sau khi phát hành.

### 1.3. Vì sao cần quy trình và mô hình

Quy trình/mô hình được xác định để tuân thủ SDLC theo bốn tiêu chí:

- **No Assume:** không giả định theo cảm tính.
- **No Misunderstanding Customer Need:** không hiểu sai nhu cầu khách hàng.
- **No Skip level:** không bỏ sót giai đoạn.
- **Ensure Verification and Validation:** đảm bảo xác minh và thẩm định.

> Bài học thực tế: bỏ qua quy trình dẫn đến lỗi thiết kế nghiêm trọng, ví dụ công tắc đặt sai vị trí, cửa thang bộ vướng tay vịn, quạt trần cắt vào tường, hộc tủ bị kẹt.

---

## 2. Mô hình phát triển

### 2.1. Waterfall và Agile: ngữ cảnh áp dụng

| Tiêu chí | Waterfall (Thác nước) | Agile (Linh hoạt) |
| :--- | :--- | :--- |
| **Yêu cầu** | Phân tích và làm rõ ngay từ đầu, phạm vi cố định | Chưa thể cố định ngay từ đầu, thích ứng theo thị trường |
| **Nhịp phát triển** | Theo từng baseline, mỗi baseline khoảng 1–2 tháng; không chấp nhận thay đổi yêu cầu trong baseline | Họp định kỳ giữa phần mềm và khách hàng, 2–3 tuần/lần |
| **Ví dụ** | Phanh chủ động trong ô tô (ABS, ESP) | Giao diện người dùng HMI cho Smart Home |

### 2.2. V-Model

- **Nhánh trái (thiết kế và phân tích):**
  1. Requirements Elicitation (thu thập yêu cầu)
  2. System Requirements Analysis (phân tích yêu cầu hệ thống)
  3. System Architecture Design (thiết kế kiến trúc hệ thống)
  4. SW Requirement Analysis (phân tích yêu cầu phần mềm)
  5. SW Architecture & Detailed SW Design (thiết kế kiến trúc và chi tiết phần mềm)
  6. Implementation (lập trình)
- **Nhánh phải (kiểm thử và xác minh):** Unit Test $\rightarrow$ Component Test $\rightarrow$ Integration Test (xSW/CSW) $\rightarrow$ SW Test $\rightarrow$ System IT $\rightarrow$ System Test.

### 2.3. Truy vết hai chiều (Bi-directional Traceability)

- **Nguyên tắc:** giải pháp đáng tin cậy dựa trên khả năng truy vết yêu cầu, bắt buộc phải có truy vết hai chiều.
- **Truy vết ngang (Horizontal):** ánh xạ giai đoạn thiết kế với giai đoạn kiểm thử tương ứng.
  - System Requirements $\leftrightarrow$ System Test
  - SW Requirements $\leftrightarrow$ SW Test
  - Detailed Design $\leftrightarrow$ Unit Test
- **Truy vết dọc (Vertical):** liền mạch từ yêu cầu hệ thống cấp cao xuống thiết kế chi tiết và mã nguồn.

### 2.4. Phân cấp kiểm thử thực tế

Áp dụng trên môi trường Labcar/Simulation và xe thật:

- **Unit Test:** cấp lớp hoặc hàm (ví dụ `class x`, `a.c`).
- **Component Test:** kiểm thử thành phần (ví dụ SAS monitoring, ADC functional, DTE).
- **Integration Test (xSW/CSW):** tích hợp phần mềm ứng dụng (ASW) với phần mềm phần cứng (HSW).
- **SW Test / HW-SW Integration Test:** kiểm thử trên ECU và Head Unit (HU).
- **System Test:** kiểm thử toàn hệ thống ở mức xe.

### 2.5. Quản lý dự án và Baseline phần mềm

- **Quality Gates:** kiểm soát qua các cổng SW-QG0, SW-QGR, SW-QG4, SOD, SOP, PR.
- **Mô hình triển khai:** tách rõ Platform Project (dự án nền tảng) và Customer Project (dự án khách hàng).
- **Quản lý baseline:** hỗ trợ cả Classic SW Baseline Life Cycle và Agile SW Baseline Life Cycle.

---

## 3. Agile và Scrum

### 3.1. Tổng quan Agile

- **Định nghĩa:** tập hợp phương pháp phát triển dựa trên lặp lại (iterative) và tăng trưởng (incremental). Yêu cầu và giải pháp tiến hóa qua hợp tác giữa các nhóm tự tổ chức và liên chức năng.
- **Mức độ phổ biến:** Scrum là phương pháp được dùng rộng nhất, chiếm 52% dạng nguyên bản và 14% dạng lai Scrum/XP.
- **Nhóm "Umbrella":** Scrum, XP, Kanban, Lean, SAFe, DSDM, Crystal, FDD.
- **Khi nào dùng Agile:** công nghệ mới, yêu cầu khách hàng chưa rõ từ đầu, áp lực giao hàng nhanh, thị trường thay đổi liên tục.

### 3.2. Tuyên ngôn Agile (4 giá trị)

1. **Cá nhân và tương tác** hơn là quy trình và công cụ.
2. **Phần mềm chạy tốt** hơn là tài liệu đầy đủ.
3. **Hợp tác với khách hàng** hơn là thương lượng hợp đồng.
4. **Phản ứng với thay đổi** hơn là tuân thủ kế hoạch.

Các mục bên phải vẫn có giá trị, nhưng các mục bên trái được coi trọng hơn.

### 3.3. 12 nguyên tắc Agile (tóm tắt)

- Thỏa mãn khách hàng bằng giao hàng sớm và liên tục.
- Chào đón thay đổi yêu cầu, kể cả ở giai đoạn muộn.
- Giao phần mềm chạy tốt thường xuyên (từ vài tuần đến vài tháng).
- Nhà kinh doanh và lập trình viên làm việc cùng nhau hằng ngày.
- Xây dựng dự án quanh các cá nhân có động lực.
- Trao đổi trực tiếp (face-to-face) là cách hiệu quả nhất.
- Phần mềm chạy tốt là thước đo chính của tiến độ.
- Duy trì nhịp độ phát triển bền vững.
- Chú ý liên tục đến kỹ thuật xuất sắc và thiết kế tốt.
- Sự đơn giản, tối đa hóa lượng việc chưa làm, là thiết yếu.
- Nhóm tự tổ chức tạo ra kiến trúc và thiết kế tốt nhất.
- Thường xuyên phản hồi và điều chỉnh cách làm việc của nhóm.

### 3.4. Scrum: mục tiêu, trụ cột, giá trị

- **Mục tiêu:** rút ngắn vòng phản hồi giữa khách hàng và lập trình viên, kiểm thử sớm và thường xuyên để mang lại giá trị kinh doanh cao nhất.
- **3 trụ cột:**
  - **Transparency (Minh bạch):** hiển thị rõ các khía cạnh quan trọng của quy trình.
  - **Inspection (Thanh tra):** kiểm tra tiến độ định kỳ để phát hiện sai lệch.
  - **Adaptation (Thích nghi):** điều chỉnh quy trình ngay khi có sai lệch.
- **5 giá trị:** Commitment (cam kết), Courage (dũng cảm), Focus (tập trung), Openness (cởi mở), Respect (tôn trọng).

### 3.5. Vai trò trong Scrum

- **Product Owner (PO):**
  - Quyết định tính năng nào được xây dựng và thứ tự ưu tiên theo giá trị.
  - Định nghĩa và quản lý Product Backlog.
  - Xác định ngày phát hành và chịu trách nhiệm về ROI.
  - Chấp nhận hoặc từ chối kết quả công việc đã hoàn thành.
- **Development Team:**
  - Nhóm chuyên gia đa năng, liên chức năng, tự tổ chức và hợp tác chặt chẽ.
  - Cam kết công việc cho từng Sprint dưới danh nghĩa cả nhóm.
  - Thực hiện ước lượng, phát triển và kiểm thử.
  - Kích thước: từ 3 đến 9 thành viên.
- **Scrum Master (SM):**
  - Đảm bảo tuân thủ lý thuyết, thực hành và quy tắc Scrum.
  - Loại bỏ các trở ngại (impediments) cho nhóm.
  - Tổ chức Daily Scrum, Sprint Planning, Release Planning và Retrospective.
  - Là Servant Leader cho PO, Dev Team và tổ chức. Là người điều phối (facilitator), không phải người kiểm soát.

### 3.6. Các sự kiện trong Scrum

- **Sprint Planning:** tối đa 8 giờ cho Sprint 1 tháng. PO trình bày các mục ưu tiên cao; Dev Team chọn công việc có thể hoàn thành và chốt Sprint Goal và Sprint Backlog.
- **Daily Scrum:** tối đa 15 phút mỗi ngày, trả lời 3 câu hỏi:
  1. Đã làm được gì từ buổi họp trước?
  2. Sẽ làm gì đến buổi họp tiếp theo?
  3. Có khó khăn hay trở ngại nào không?
- **Sprint Review:** tối đa 4 giờ cho Sprint 1 tháng, diễn ra cuối Sprint. Dev Team demo phần đã làm; PO xác định mục nào Done và Not Done; nhận phản hồi từ stakeholder.
- **Sprint Retrospective:** tối đa 3 giờ cho Sprint 1 tháng. Nhóm nhìn lại Sprint vừa qua, nêu việc làm tốt và chưa tốt, lập kế hoạch cải tiến cho Sprint sau.

### 3.7. Scrum Artifacts và Definition of Done

- **Product Backlog:** danh sách yêu cầu do PO sắp xếp ưu tiên (user story, feature, defect, công việc kỹ thuật).
- **Sprint Backlog:** các tác vụ Dev Team chọn và phân rã từ Product Backlog cho Sprint.
- **Increment:** tập hợp các mục đã hoàn thành đến thời điểm hiện tại, luôn ở trạng thái sẵn sàng bàn giao hoặc phát hành.
- **Definition of Done (DoD):** tiêu chuẩn chất lượng thống nhất cho mọi đầu ra, tạo sự minh bạch cho cả nhóm.

---

## 4. Chủ đề mở rộng

- Epic, User Story chi tiết và Acceptance Criteria.
- Ước lượng Story Points và Planning Poker.
- Biểu đồ Burn-up và Burn-down.
- Scrum of Scrums (áp dụng Scrum quy mô lớn).

---

## 5. Tổng kết

- Mô hình SDLC, V-Model và Agile/Scrum là nền tảng cho quy trình phát triển phần mềm nhúng đạt chất lượng và tiến độ.

---

## 6. Câu hỏi ôn tập (CHECKLIST)

- [ ] Vì sao "No Skip level" và "Ensure Verification and Validation" là hai tiêu chí cần thiết cho quy trình?
- [ ] Khi nào nên chọn Waterfall, khi nào chọn Agile? Nêu một ví dụ cho mỗi loại.
- [ ] Truy vết ngang và truy vết dọc khác nhau thế nào trong V-Model?
- [ ] Phân biệt Unit Test, Component Test, Integration Test và System Test theo đối tượng kiểm thử.
- [ ] Nêu 3 trụ cột và 5 giá trị của Scrum.
- [ ] Vì sao Sprint Review và Sprint Retrospective có mục đích khác nhau?
- [ ] Definition of Done có vai trò gì trong việc xác định một Increment đã hoàn thành?
