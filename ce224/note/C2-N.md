---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 2 - Tổ chức Hệ thống nhúng (C2.pdf)

> Trước: [[ce224/note/C1-N]] · Tiếp theo: [[ce224/note/C3-N]] · PDF: [C2.pdf](../pdf/C2.pdf)

## 0. Các yếu tố cơ bản trong Kiến trúc máy tính (Computer Architecture)

- Sáu nhóm yếu tố cơ bản bao gồm:
  - Class: Đại diện cho các loại thiết bị (CPU, RAM, Flash, GPIO, UART, SPI, I2C, ADC, DAC, PWM, Relay…).
  - Layer: Đại diện cho các tầng trừu tượng trong hệ thống (Application, Middleware, OS, HAL, Driver, Hardware).
  - Kernel: Đại diện cho lõi hệ điều hành, quản lý tài nguyên phần cứng và cung cấp các dịch vụ cơ bản cho các tầng trên.
  - Client/Server: Đại diện cho mô hình giao tiếp giữa các tiến trình, trong đó Client gửi yêu cầu và Server xử lý và trả về kết quả.
  - Process: Đại diện cho một chương trình đang chạy, có không gian địa chỉ riêng và các tài nguyên hệ thống được cấp phát.
  - Memory: Đại diện cho các loại bộ nhớ trong hệ thống, bao gồm RAM, Flash, EEPROM, ROM, Cache, Registers…
- Ba yếu tố cấu thành Kiến trúc:
  - Module: Các khối chức năng cơ bản trong hệ thống, có thể là phần cứng hoặc phần mềm.
  - Component / Connector: Các thành phần và kết nối giữa các module, bao gồm các giao diện vật lý và giao thức truyền thông.
  - Allocation: Cách phần mềm được ánh xạ và phân bổ tài nguyên phần cứng, bao gồm việc sử dụng bộ nhớ, CPU, và các thiết bị ngoại vi.

## 1. Kiến trúc Hệ thống Bus (System Bus)

- Khái niệm Hệ thống Bus: CPU, bộ nhớ và các thiết bị ngoại vi nối chung vào một bus liên kết. Tại mỗi thời điểm, | CRITICAL | > chỉ có một thiết bị được phép phát dữ liệu lên bus.
- Ba nhóm tuyến tín hiệu:
  - Bus Địa chỉ (Address Bus): Tuyến | CRITICAL | > "một chiều" phát từ Bus Master (thường là CPU hoặc DMA) đến bộ nhớ/ngoại vi. Với \(N\) bit địa chỉ, CPU quản lý được \(2^N\) ô nhớ.
  - Bus Dữ liệu (Data Bus): Tuyến hai chiều truyền nhận dữ liệu, có độ rộng phổ biến 8-bit, 16-bit hoặc 32-bit.
  - Bus Điều khiển (Control Bus): Tuyến truyền các tín hiệu xung điều khiển như đọc/ghi (Read/Write), ngắt (Interrupt) và tín hiệu chờ (WAIT).
- Bus dùng chung vs Kết nối Điểm-điểm:
  - Bus dùng chung (Shared Bus): Tốn ít đường dây vật lý, dễ gắn thêm thiết bị nhưng chia sẻ băng thông và cần phân xử tranh chấp.
  - Kết nối Điểm-điểm (Point-to-Point): Mỗi cặp thiết bị có một đường riêng, không bị tranh chấp nhưng số đường dây tăng nhanh theo số lượng thiết bị.

<!-- RMB
3 bus tín hiệu chính là ADC Address - Data - Control
2 bus type chính là Point-Point và Share

Bus địa chỉ có chức năng chọn ô nhớ hoặc ngoại vi

Bus dữ liệu mang giá tị thông tin được trao đổi

Bus điều khiển mang tín hiệu điều khiển đọc/ghi, ngắt, chờ
-->

---

## 2. Kiến trúc & Công nghệ Bộ nhớ

- Mô hình Kiến trúc Bộ nhớ:
  - Kiến trúc Von Neumann: Bộ nhớ chương trình (lệnh) và dữ liệu dùng chung một bộ nhớ và chung một bus, buộc CPU phải lấy lần lượt.
  - Kiến trúc Harvard: Bộ nhớ chương trình và bộ nhớ dữ liệu tách biệt hoàn toàn với hai bus riêng, cho phép nạp lệnh và đọc/ghi dữ liệu cùng lúc, tăng gấp đôi băng thông.
- Phân loại Công nghệ Bộ nhớ RAM (Bay hơi):
  - SRAM (Static RAM): Nhanh, tích hợp trên chip, không cần làm tươi (refresh), nhưng tốn diện tích silicon và chi phí cao.
  - DRAM (Dynamic RAM): Mật độ lưu trữ cao, giá thành rẻ, thường ở ngoài chip, nhưng tốc độ chậm hơn và phải làm tươi định kỳ (ví dụ mỗi 64 ms) làm thời gian truy cập không cố định.
- Phân loại Bộ nhớ Không bay hơi (Non-volatile):
  - Mask ROM: Cố định dữ liệu từ nhà máy.
  - EEPROM: Ghi được nhưng chậm và giới hạn số lần ghi.
  - Flash NOR: Cho phép đọc ngẫu nhiên theo ô nhớ như RAM, thường chứa mã chương trình.
  - Flash NAND: Giá thành rẻ, xóa/ghi nhanh nhưng đọc/ghi theo khối.
- Bản đồ Bộ nhớ (Memory Map): Sơ đồ phân bố không gian địa chỉ vật lý của toàn hệ thống (Flash, SRAM, thanh ghi ngoại vi, DRAM, Private Peripheral Bus).

<!-- RMB
Von thì I-S và D-S chung
Har thì I-S và D-S riêng

SRAM dùng cho gần CPU
DRAM dùng cho xa CPU

Không gian địa chỉ vật lý, không phải là bộ nhớ vật lý.

EEPROM xóa theo từng byte, Flash ROM xóa theo sector hoặc block
-->

---

## 3. Cơ chế Giao tiếp I/O & Memory-Mapped I/O (MMIO)

- Phương thức Định vị Thiết bị I/O:
  - Memory-Mapped I/O (MMIO - Kiến trúc ARM): Các thanh ghi ngoại vi nằm chung không gian địa chỉ với bộ nhớ RAM/Flash. Đơn giản hóa tập lệnh CPU, cho phép dùng lệnh nạp/ghi bộ nhớ tiêu chuẩn (`LDR`/`STR`) hoặc con trỏ C/C++ với từ khóa `volatile`.
  - Port-Mapped I/O / I/O Độc lập (Kiến trúc x86): Không gian địa chỉ I/O tách biệt hoàn toàn khỏi không gian bộ nhớ RAM, sử dụng các lệnh I/O riêng biệt (`IN`, `OUT`).
- Cơ chế Giao tiếp I/O:
  - Polling (Hỏi vòng): CPU liên tục kiểm tra trạng thái thiết bị trong vòng lặp kín (Busy-wait), gây chiếm dụng trọn vẹn tài nguyên xử lý.
  - Interrupts (Ngắt phần cứng): Thiết bị chủ động phát tín hiệu báo sự kiện tới CPU khi sẵn sàng, giúp giải phóng CPU cho các tác vụ khác.

[Core dumped video](https://youtu.be/tadUeiNe5-g?si=TOv1KjhseF0h14dk) to remember the concept of MMIO and Port-Mapped I/O.

---

## 4. Điều chế Công suất (PWM) & Cách ly điện (Opto-isolator)

- Bộ điều chế độ rộng xung (PWM - Pulse Width Modulation):
  - Mục đích: Giải quyết bài toán CPU số chỉ xuất 0V hoặc 5V nhưng cần điều khiển mượt mà độ sáng LED hay tốc độ quay động cơ.
  - Các thông số toán học: | CRITICAL | >
    - Chu kỳ (Period): Thời gian lặp lại của xung.
    - Độ rộng xung (Pulse Width - T_on): Thời gian tín hiệu ở mức cao.
    - Chu kỳ nhiệm vụ (Duty Cycle): Tỷ lệ phần trăm mức cao trên tổng chu kỳ: | FORMULAR | > `Duty Cycle = T_{on} / Period * 100`.
- Kỹ thuật Cách ly điện (Opto-isolator):
  - Mục đích: Tách biệt điện áp/dòng điện giữa vùng điều khiển số (điện áp thấp, nhạy cảm) và vùng tải công suất (điện áp/dòng điện cao).
  - Nguyên lý: Truyền tín hiệu bằng ánh sáng hồng ngoại từ LED phát sáng (bên điều khiển) sang Phototransistor thu sáng (bên công suất).
  - Chuỗi bảo vệ ngõ ra:

```ascii
GPIO > Điện trở hạn dòng > Opto-isolator > Driver / Relay > Tải công suất
```

<!-- RMB - LED hồng ngoại + Phototransitor -->

---

## 5. Phân loại Lỗi (Bugs) & Lỗi Đồng thời (Concurrency Bugs)

- Phân loại Lỗi kinh điển trong Hệ nhúng:
  - Lỗi Biên dịch (Compile-time): Sai cú pháp, sai kiểu dữ liệu, trình biên dịch báo ngay.
  - Lỗi Thiết kế / Thuật toán (Design): Mã chạy bình thường nhưng kết quả sai so với thiết kế.
  - Lỗi Logic Chương trình (Program Logic): Vòng lặp vô hạn, rẽ nhánh điều kiện sai.
  - Lỗi Bộ nhớ (Memory): Con trỏ `NULL`, tràn mảng, tràn Stack làm hỏng dữ liệu khác.
  - Lỗi Giao tiếp Đồng thời (Concurrency): Xảy ra do sự tương tranh thời gian giữa các tác vụ hoặc ngắt.
- Hai dạng Lỗi Đồng thời nguy hiểm:
  - Race Condition (Điều kiện tranh đua): Kết quả hệ thống phụ thuộc vào thứ tự thực thi ngẫu nhiên hoặc thời điểm chen ngắt.
  - Deadlock (Bế tắc): Hai hay nhiều tiến trình chờ vòng tròn lẫn nhau (Tiến trình A giữ X chờ Y; Tiến trình B giữ Y chờ X), khiến hệ thống treo vĩnh viễn.

---

## 6. Kỹ thuật Kiểm thử (Testing) & Quy trình Gỡ lỗi (Debugging)

- Phân biệt Testing và Debugging:
  - Testing (Kiểm thử): Hoạt động chủ động chạy kịch bản để tìm lỗi. | RMB | > Active.
  - Debugging (Gỡ lỗi): Dò tìm nguyên nhân gốc rễ và sửa lỗi. | RMB | > Passive.
- Thiết kế hướng tới Kiểm thử & Gỡ lỗi (Design for Test / Debug): Dự trù sẵn các kênh quan sát (LED trạng thái, UART log, Test Point, cổng JTAG/SWD trên bo mạch) và viết Test Cases cùng lúc với mã nguồn.
- Kỹ thuật Ép lỗi (Fault Injection): Chủ động tạo các điều kiện bất thường (sụt nguồn, ngắt dồn dập, rút cáp, bộ nhớ đầy) để đánh giá khả năng phát hiện và phục hồi an toàn của hệ thống.
- Quy trình Gỡ lỗi tiêu chuẩn:
    1. Tái hiện lỗi (Reproduce): Tái hiện lỗi một cách chắc chắn.
    2. Cô lập (Isolate): Thu hẹp phạm vi nghi vấn tới module nhỏ nhất.
    3. Vá mã (Fix): Tìm nguyên nhân gốc và sửa mã.
    4. Kiểm thử hồi quy (Regression Testing): Chạy lại bài kiểm thử để đảm bảo bản sửa không gây lỗi ở chức năng khác.
- Công cụ Debugger & Debug Phần cứng:
  - Debugger: Công cụ cho phép chạy từng bước (Step-by-step), đặt điểm dừng (Breakpoint) và soi trực tiếp các thanh ghi/biến.
  - Debug Probe & Cổng JTAG/SWD: Mạch nạp/gỡ lỗi phần cứng kết nối máy tính (chạy IDE/GDB) với vi điều khiển qua cổng JTAG (IEEE 1149.1) hoặc SWD để can thiệp trực tiếp vào lõi phần cứng.

<!-- RMB
JTAG/SWD ở phía phần cứng kết nối và IDE ở phía phần mềm phát triển. Tuy nhiên, câu trả lời còn thiếu chi tiết quan trọng là JTAG/SWD trực tiếp can thiệp vào lõi CPU và các thanh ghi, trong khi IDE cung cấp giao diện để lập trình viên đặt điểm dừng (breakpoint) và theo dõi biến.
-->