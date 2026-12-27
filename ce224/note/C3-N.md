---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 3 - Vi xử lý và Bộ nhớ Cache (C3.pdf)

> Trước: [[ce224/note/C2-N]] · Tiếp theo: [[ce224/note/C4-N]] · PDF: [C3.pdf](../pdf/C3.pdf)

## 1. Vi kiến trúc và Cấu trúc Lõi CPU (CPU Architecture)

- Vai trò & Mô hình hoạt động:
  - Bộ vi xử lý (CPU) là đơn vị chức năng cốt lõi chịu trách nhiệm xử lý lệnh và dữ liệu trên bo mạch.
  - Hoạt động theo mô hình Master - Slave (Master điều khiển trung tâm, Slave làm việc dưới sự điều khiển) và chạy theo nguyên lý điều khiển cứng (Hardwired control).
- Các thành phần phân rã của CPU:
  - ALU (Arithmetic Logic Unit): Thực hiện các phép toán số học (cộng, trừ, nhân, chia) và phép toán logic (AND, OR, XOR).
  - Instruction Decoder (Bộ giải mã lệnh): Dịch các chuỗi bit mã máy thành các tín hiệu vi điều khiển phần cứng.
  - Register File (Tập thanh ghi): Vùng nhớ có tốc độ truy xuất nhanh nhất nằm ngay trong lõi CPU, dùng lưu dữ liệu tạm thời cho ALU.
  - Sequencer / Control Unit (Bộ tuần tự): Điều hướng luồng tín hiệu và đồng bộ hóa hoạt động lõi CPU theo xung nhịp.
  - Bus nội bộ: Gồm Data Bus (luân chuyển dữ liệu) và Address Bus (trỏ tới vị trí ô nhớ).

---

## 2. Cơ chế Giao tiếp I/O & Ngắt (Interrupts)

- Thanh ghi ngoại vi: CPU giao tiếp với thiết bị I/O thông qua các thanh ghi trung gian như Thanh ghi Dữ liệu (Data Register) và Thanh ghi Trạng thái (Status Register).
- Cơ chế Ngắt (Interrupt):
  - Khi sự kiện xảy ra, ngoại vi phát tín hiệu IRQ (Interrupt Request) yêu cầu CPU phục vụ, sau đó CPU đáp ứng bằng tín hiệu Interrupt Acknowledge.
- So sánh Polling vs Interrupt:
  - Polling (Hỏi vòng): Thực thi tuần tự, dễ lập trình nhưng lãng phí tài nguyên CPU và tốn điện năng.
  - Interrupt (Ngắt phần cứng): Thực thi đồng thời, phản hồi thời gian thực cao và tiết kiệm năng lượng, nhưng thiết kế phức tạp hơn.

[[ce224/note/C2-N]] là mở rộng từ Section này

---

## 3. Nút thắt cổ chai Bộ nhớ & Tháp phân cấp (Memory Hierarchy)

- Vấn đề Nút thắt cổ chai (Memory Bottleneck): Tốc độ xử lý của CPU tăng theo cấp số nhân trong khi tốc độ RAM tụt hậu nghiêm trọng, khiến CPU thường rơi vào trạng thái chờ (Stall).
- Tháp phân cấp bộ nhớ (Memory Hierarchy): Được thiết kế từ đỉnh xuống đáy bao gồm Registers → Cache → Main Memory (RAM) → Secondary Storage (Đĩa) → Tertiary Storage.
- Vị trí & Bản chất Cache: Thường được xây dựng từ bộ nhớ SRAM, nằm trên bo mạch hoặc tích hợp trực tiếp vào lõi CPU.
- Nguyên lý Tính địa phương (Locality):
  - Tính địa phương thời gian (Temporal Locality): Dữ liệu/lệnh vừa dùng có xác suất được truy cập lại cao trong tương lai gần.
  - Tính địa phương không gian (Spatial Locality): Các ô nhớ nằm liền kề với ô nhớ vừa truy cập có khả năng cao sẽ được sử dụng tiếp theo.

---

## 4. Cơ chế Hoạt động của Cache: Hit & Miss

- Cache Hit: CPU phát hiện dữ liệu cần tìm đã có sẵn trong Cache, cho phép truy xuất cực nhanh mà không cần xuống RAM.
- Cache Miss: Dữ liệu không có sẵn trong Cache; CPU buộc phải xuống bộ nhớ chính (RAM) để đọc và nạp khối dữ liệu đó vào Cache.
- Cấu trúc Địa chỉ và Bit Hợp lệ:
  - Địa chỉ truy cập qua Cache được phân rã thành 3 phần: Tag, Set Index, và Block Offset.
  - Valid Bit (Bit Hợp lệ): Báo hiệu dữ liệu trong dòng Cache đã được nạp hợp lệ chưa, giúp tránh việc CPU đọc phải "rác" lúc khởi động.

<!-- RMB
Khi dung lượng Cache tăng lên quá lớn, kích thước mạch điện dò tìm bị phình to làm thời gian Hit (Hit cost) tăng từ 3 lên 4 chu kỳ. Mức tăng thời gian Hit này tác động lên đa số các lần truy cập (>94% số lần), lớn hơn nhiều so với khoảng thời gian tiết kiệm được từ việc giảm một tỷ lệ trượt (Miss rate) rất nhỏ, dẫn tới tổng AMAT bị vọt lên.
-->

---

## 5. Kỹ thuật Ánh xạ Cache (Cache Mapping)

- Direct Mapping (Ánh xạ Trực tiếp):
  - Mỗi khối RAM chỉ được phép ánh xạ vào duy nhất một vị trí cố định trên Cache.
  - Ưu điểm: Mạch so sánh Tag đơn giản, tốc độ truy cập nhanh.
  - Nhược điểm: Tỷ lệ xung đột dòng Cache (Conflict Miss) rất cao.
- Fully Associative Mapping (Ánh xạ Liên kết Đầy đủ):
  - Một khối RAM có thể nằm ở bất kỳ vị trí nào trong bộ nhớ Cache.
  - Đặc điểm: Cần so sánh song song tất cả các Tag bằng phần cứng; giúp giảm thiểu xung đột nhưng mạch điện phức tạp hơn.
- Set Associative Mapping (Ánh xạ Liên kết Theo Tập):
  - Kỹ thuật dung hòa giữa Direct và Fully Associative, chia Cache thành các tập (Set) như 2-way, 4-way, 8-way Set-Associative.

<!-- RMB
Với bài toán sử dụng Cache có ánh xạ Set, Block và Tag, cho định dạng địa chỉ và yêu cầu hỏi về bit thì nên tính toán như sau:

- N set = 2^n, với n là số bit Set Index.
- N block = 2^b, với b là số bit Block Offset.
- Số bit Tag = Tổng số bit địa chỉ - (n + b).
-->

---

## 6. Chính sách Ghi (Write Policies) & Bit Dirty

- Write-Through (Ghi xuyên qua):
  - Ghi đồng thời vào cả Cache và RAM ngay lập tức.
  - Đặc điểm: Dữ liệu luôn an toàn nhưng CPU phải chờ RAM ghi xong, có thể gây nghẽn hệ thống.
- Write-Back (Ghi trả lại):
  - Chỉ ghi vào Cache, dữ liệu chỉ được chép xuống RAM khi khối Cache đó bị đè/thay thế.
- Bit Dirty (Bit Bẩn):
  - Sử dụng trong cơ chế Write-Back, bật lên `1` khi khối Cache bị chỉnh sửa.
  - Hệ thống chỉ ghi xuống RAM những khối có bit Dirty = `1`, giúp tối ưu băng thông bus.

---

## 7. Đánh giá Hiệu năng Cache (AMAT) & Bài học Thiết kế

- Công thức AMAT (Average Memory Access Time): |FORMULAR| >  `AMAT = Hit Cost + Miss Rate * Miss Cost`
- Case Study phân tích hiệu năng:
  - Với Cache 2KB: Miss rate = 15%, Hit cost = 2 cycles, Miss cost = 20 cycles $\to$ AMAT = 4.7 cycles.
  - Khi tăng lên Cache 8KB: Miss rate giảm không đáng kể (5.565%) nhưng Hit cost tăng lên 4 cycles do bộ tìm kiếm phình to $\to$ AMAT = 4.89 cycles (chậm hơn cả phiên bản 2KB).
- Bài học Kiến trúc: Không phải cứ tăng dung lượng phần cứng là hệ thống sẽ mạnh hơn. Thiết kế hệ thống nhúng đòi hỏi sự cân bằng giữa Diện tích silicon, Tiêu thụ điện năng và Tốc độ tính toán.

<!-- CRITICAL
Trong công thức ở phần Hit Cost cần bổ sung trọng số trung bình là (1 - Miss Rate) để tính toán chính xác hơn.
-->