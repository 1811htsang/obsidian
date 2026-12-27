---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 1 - Giới thiệu Hệ thống tính toán nhúng (C1.pdf)

## 1. Tổng quan & Định nghĩa cốt lõi

- Mục tiêu môn học (CE224): Tập trung 100% vào lý thuyết kiến trúc, tư duy thiết kế và mô hình hóa.
- Định nghĩa Hệ thống nhúng: Là hệ thống tích hợp gồm 3 thành phần chính là Phần cứng (Hardware), Phần mềm (Software) và Cơ khí / Truyền động (Mechanical / Drive).
- Đặc tính nhận dạng (Sự chuyên biệt):
  - Máy tính đa năng (PC): Phục vụ nhiều chức năng khác nhau.
  - Hệ thống nhúng: Thực hiện một chức năng chuyên biệt, mục đích chính là để điều khiển (Control).

<!-- RMB
3 thành phần là Hard/Soft/Mech.

Mẹo ghi nhớ là N-1.
-->

---

## 2. Sự tiến hóa sang Cyber-Physical Systems (CPS)

- Khái niệm CPS: Do Helen Gill (NSF) đề xuất năm 2006, mô tả sự tích hợp giữa tính toán (Cyber) với các quá trình vật lý (Physical) thông qua vòng lặp phản hồi.
  - Thế giới Cyber: Tính toán, phần mềm, xử lý tín hiệu.
  - Thế giới Physical: Cảm biến, cơ cấu chấp hành, quá trình vật lý.
- Ứng dụng thực tế tiêu biểu: Máy bay Fly-by-wire (ngăn chặn rơi tự do), phẫu thuật trên tim đang đập, robot công nghiệp, hệ thống xe thông minh (ECU phân tán, phanh ABS, Radar).
- Cấu trúc CPS cơ bản: Cảm biến kết nối với các khối tính toán và cơ cấu chấp hành thông qua hạ tầng mạng và giao diện vật lý để tác động lên đối tượng vật lý.

<!-- RMB - Ghi nhớ CPS cần vòng lặp phản hồi -->

---

## 3. Thách thức kiến trúc & Hệ thống Thời gian thực (Real-Time)

- Yếu tố sống còn: **Độ tin cậy (Reliability)** là tối quan trọng; sự cố hệ thống có thể dẫn đến tai nạn nguy hiểm đến tính mạng.
- Tính đồng thời (Concurrency): Thế giới vật lý diễn ra đồng thời, trong khi phần mềm truyền thống chạy tuần tự.
- Tranh chấp tài nguyên & Chìa khóa giải quyết:
  - Tranh chấp tài nguyên xảy ra cả ở CPU (tranh chấp xử lý) và Bộ nhớ (tranh chấp truy cập).
  - Tính dự đoán trước (Predictability) là chìa khóa để giải quyết bài toán xử lý tranh chấp; thời gian thực thi quyết định tính đúng đắn của hệ thống.
- Phân loại hệ thống thời gian thực:
  - Thời gian thực cứng (Hard Real-time): Phản hồi bắt buộc phải xảy ra trước deadline. Nếu trễ deadline, hệ thống bị coi là thất bại hoàn toàn.
  - Thời gian thực mềm (Soft Real-time): Đáp ứng deadline trong hầu hết các trường hợp. Nếu trễ deadline chỉ gây giảm chất lượng dịch vụ (QoS).

<!-- RMB
Keyword là 

- Độ tin cậy
- Concurrency
- Hard = Fail
- Soft = Degrade
-->

---

## 4. Cấu trúc Phần cứng & Phân lớp Phần mềm

- Cấu trúc phần cứng cơ bản: Dùng Bus liên kết để kết nối CPU (Thực thi), Bộ nhớ (Lưu giữ) và Thiết bị Vào/Ra (Giao tiếp).
- Các lớp kiến trúc phần mềm nhúng:
  - Hardware Layer (Lớp phần cứng): Bắt buộc.
  - System Software Layer (Lớp phần mềm hệ thống): Tùy chọn.
  - Application Software Layer (Lớp phần mềm ứng dụng): Tùy chọn.

<!-- RMB - 1 phải có + 2 tùy chọn -->

---

## 5. Chu trình thiết kế hệ thống (The Design Process)

Chu trình thiết kế hệ thống nhúng là một quy trình lặp (Iterative process) bao gồm 3 giai đoạn chính:

- Mô hình hóa (Modeling): Thấu hiểu hệ thống thông qua bắt chước (imitation), sử dụng công cụ toán học và máy trạng thái hữu hạn (FSM).
- Thiết kế (Design): Sự sáng tạo có cấu trúc (structured creation), bao gồm lựa chọn vi xử lý, chuẩn giao tiếp và viết mã.
- Phân tích (Analysis): Thấu hiểu hệ thống thông qua mổ xẻ (dissection) để xác minh tính đúng đắn và độ an toàn.

---

## 6. Phân khúc Kiến trúc Phần cứng Nhúng

- Phân khúc Thấp (Low-end): Vi xử lý 4-bit / 8-bit, bộ nhớ < 64 KB, chi phí < $10, công suất 1 – 10 mW/MIPS, hoạt động với pin cúc áo.
- Phân khúc Trung bình (Mid-range): Vi xử lý 16-bit, bộ nhớ 64 KB – 1 MB, chi phí $10 – $1,000.
- Phân khúc Cao (High-end): Dành cho các hệ thống đòi hỏi năng lực xử lý mạnh mẽ.

---

## 7. Định vị Kỹ sư Máy tính (CE)

- Kỹ sư Máy tính (Computer Engineers - CE): Xây dựng và giám sát hệ thống, quan tâm tối đa đến |ANCHOR| > sự chính xác và |ANCHOR| > khả năng dự đoán (Predictability).
- Kỹ sư Điện (EE): Làm việc, giao tiếp và giám sát các mạch vật lý.
- Khoa học Máy tính (CS): Tập trung cải tiến thuật toán và xây dựng phần mềm mới.

---

## 8. Quy trình & Sách lược Tiếp cận Phần cứng Mới

- Tập trung vào Nền tảng: Cốt lõi trí tuệ nằm ở Mô hình (Models) và Sự trừu tượng hóa (Abstractions) chứ không phải công cụ (Tools).
- Sách lược tiếp cận phần cứng mới: Phải quen thuộc với kiến trúc phần cứng trước khi viết phần mềm. Đọc kỹ tài liệu chính hãng: User’s Guide và Programmer’s Manual.
- Phân tích Luồng dữ liệu (Data Flow): Xác định mục đích thiết kế và đường đi của luồng dữ liệu trong bo mạch.
- Bản đồ bộ nhớ (Memory Map): Xác định cấu trúc không gian địa chỉ vật lý, phân rã vùng nhớ On-chip (bên trong silicon) và Off-chip (bên ngoài qua bus).
- Phân tích quá trình Reset (Boot Sequence): Xác định địa chỉ vật lý mà vi xử lý nhảy tới ngay sau tín hiệu reset và trạng thái logic ban đầu của các thanh ghi/ngoại vi.

## Liên kết

- PDF: [C1.pdf](../pdf/C1.pdf)
- Tiếp theo: [[ce224/note/C2-N]]
