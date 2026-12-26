---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-26
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 8 - Mạng (C8.pdf)

> Trước: [[ce224/note/C7-N]] · Tiếp theo: [[ce224/note/C9-N]] · PDF: [C8.pdf](../pdf/C8.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Hệ phân tán và phân lớp (slide 2–20) → Kiến trúc và thời gian truyền (21–40) → I2C, SPI, CAN (41–60) → Ethernet thời gian thực và an ninh (61–80)
- Điểm quan trọng nhất: mạng nhúng tối ưu cho tính tất định và độ tin cậy, không phải thông lượng; "ai truyền khi nào" thường quyết định hạn chót (slide 8, 22)

---

## 1. Hệ phân tán, phân lớp và hiệu suất (slide/trang 3–19)

- Khái niệm hệ nhúng phân tán: nhiều nút có bộ nhớ riêng, phối hợp qua mạng (slide 5) | CRITICAL | > cái giá là thời gian khó đoán, đồng hồ lệch, lỗi riêng phần, an ninh
- Phân loại / Thành phần:
  - Middleware: client-server (bên gửi biết bên nhận) và publish-subscribe (đăng ký nhận) (slide 6)
  - Lớp: fieldbus rút gọn còn lớp 1, 2, 7 (slide 9)
  - Lớp vật lý: đơn cực (UART, I2C, SPI) và vi sai (RS-485, CAN, T1) (slide 10)
- So sánh: TCP tin cậy, header 20 byte, gửi lại gây trễ; UDP header 8 byte, hợp điều khiển tuần hoàn (slide 12)
- | FORMULAR | > `Hiệu suất = byte dữ liệu / tổng byte trên đường truyền` (slide 14–15)

```ascii
Ứng dụng -> [UDP 8] -> [IPv4 20] -> [Ethernet 14 + FCS 4] -> [preamble 8 + nghỉ 12]
4 byte dữ liệu: Ethernet 4/84 = 4,8 % | CAN 32/79 bit = 40 %
```

Tham khảo thêm: CRC (slide 11), Modbus RTU (slide 16), QoS và heartbeat (slide 17), gateway (slide 18)

<!-- RMB
Dữ liệu vài byte: gom nhiều giá trị vào một khung.
Điều khiển: giá trị mới quan trọng hơn giá trị cũ gửi lại muộn, chọn UDP.
-->

---

## 2. Topology, truy cập môi trường và độ trễ (slide/trang 22–31)

- Khái niệm MAC (Medium Access Control): quy tắc quyết định ai được truyền (slide 24) | CRITICAL | > chọn MAC là đánh đổi giữa tính tất định và hiệu quả băng thông
- Phân loại / Thành phần:
  - Topology: điểm-điểm, bus, sao, vòng, lưới (slide 22)
  - MAC: master-slave, TDMA, token, CSMA/CD, CSMA/CR (slide 24)
- So sánh: theo sự kiện thì linh hoạt nhưng bùng tải khi sự cố; theo thời gian thì biết trước tải, dễ phát hiện nút chết (slide 31)
- | FORMULAR | > `d = d_hàng đợi + d_truy cập + d_truyền + d_lan truyền + d_xử lý` (slide 28)
- | FORMULAR | > `d_truyền = L / R` (slide 28)

```ascii
Lấy mẫu 1,0 -> ECU 0,3 -> CAN 0,54 -> tác vụ nhận 2,0 -> PWM 0,6 = 4,44 ms <= 10 ms
```

Tham khảo thêm: sai số baud UART (slide 23), switch (slide 27), jitter và cách nhận thông điệp (slide 30)

<!-- RMB
UART 8N1: 10 bit mỗi byte; mỗi bên giữ sai số baud trong 2 %.
Tác vụ chu kỳ không đồng bộ cộng thêm tới một chu kỳ (slide 29).
-->

---

## 3. TDMA, đồng hồ và tải bus (slide/trang 26, 32–38)

- Khái niệm trôi đồng hồ: đồng hồ các nút lệch dần theo sai số ppm (slide 34) | CRITICAL | > tải bus dưới 100 % chỉ là điều kiện cần (slide 38)
- Phân loại / Thành phần:
  - NTP: cỡ ms (slide 34)
  - PTP: cỡ µs, dưới 1 µs với tem phần cứng (slide 34–35)
- So sánh: lập lịch CAN giống lập lịch CPU ưu tiên cố định nhưng không chiếm quyền (slide 38)
- | FORMULAR | > `Lệch = sai số (ppm) × 10^-6 × thời gian` (slide 34)
- | FORMULAR | > `offset = ((t2 − t1) − (t4 − t3)) / 2` (slide 35)
- | FORMULAR | > `delay = ((t2 − t1) + (t4 − t3)) / 2` (slide 35)
- | FORMULAR | > `Tải bus = Σ n·C / T` (slide 38)

```ascii
Master t1 --Sync--------> t2 Slave
Master t4 <--Delay_Req--- t3 Slave
```

Tham khảo thêm: lịch TDMA theo hyperperiod (slide 33), ví dụ PTP (slide 37)

<!-- RMB
offset dương: slave nhanh hơn, phải trừ đi.
PTP giả định đường đi đối xứng.
-->

---

## 4. I2C và SPI (slide/trang 42–51)

- Khái niệm open drain: thiết bị chỉ kéo xuống hoặc thả, đường chung là phép AND (slide 43) | CRITICAL | > 0 luôn thắng: nền tảng của ACK, phân xử và clock stretching
- Phân loại / Thành phần:
  - I2C: SDA, SCL, điện trở kéo lên, địa chỉ 7 bit (slide 42, 44)
  - SPI: SCLK, MOSI, MISO, CS riêng; 4 chế độ CPOL/CPHA (slide 50)
- So sánh: I2C ít dây, có ACK; SPI nhanh hàng chục MHz, song công, không ACK (slide 42–50)
- | FORMULAR | > `R_max = t_r / (0,8473 × C_bus)` (slide 48)
- | FORMULAR | > `R_min = (V_DD − V_OL) / I_OL` (slide 48)

```ascii
S | addr+W | A | reg | A | Sr | addr+R | A | data | NACK | P
```

Tham khảo thêm: ba lỗi code TMP102 (slide 45–46), phục hồi bus kẹt (slide 47), chọn điện trở (slide 49)

<!-- RMB
HAL STM32 nhận địa chỉ dịch trái: 0x48 << 1.
Ép kiểu int16_t trước khi dịch phải.
Luôn đặt timeout.
-->

---

## 5. CAN, CAN FD và LIN (slide/trang 52–59)

- Khái niệm CSMA/CR: phân xử từng bit trên ID, bên thua chuyển sang nhận (slide 54) | CRITICAL | > ID nhỏ hơn thì ưu tiên cao hơn; hai nút không được gửi cùng ID
- Phân loại / Thành phần:
  - Phát hiện lỗi: giám sát bit, nhồi bit, CRC-15, dạng khung, ACK (slide 56)
  - Trạng thái: Error Active, Error Passive (> 127), Bus Off (TEC > 255) (slide 56)
  - Họ hàng: CAN FD 64 byte, CAN XL 2048 byte, LIN một dây (slide 59)
- So sánh: CAN vi sai, đa master; LIN rẻ, chậm, master gửi theo lịch (slide 52, 59)
- | FORMULAR | > `Số bit xấu nhất = 8n + 47 + floor((34 + 8n − 1) / 4)` (slide 55)
- | FORMULAR | > `R_m = J_m + w_m + C_m` (slide 57)
- | FORMULAR | > `w_m = B_m + Σ_hp ceil((w_m + J_k + τ_bit) / T_k)·C_k` (slide 57)

```ascii
Trội (0) thắng lặn (1)
120 Ω [==== CAN_H / CAN_L ====] 120 Ω
```

Tham khảo thêm: chiều dài theo tốc độ (slide 52), đóng vai phân xử (slide 53)

<!-- RMB
Khung 8 byte xấu nhất: 135 bit = 270 µs ở 500 kbit/s.
Gán ID theo hạn chót: hạn gấp dùng ID nhỏ.
-->

---

## 6. Ethernet và TCP/IP trên vi điều khiển (slide/trang 62–66)

- Khái niệm CSMA/CD: nghe, truyền, phát hiện va chạm, lùi ngẫu nhiên (slide 62) | CRITICAL | > switch hết va chạm nhưng vẫn chưa tất định vì có hàng đợi (slide 65)
- Phân loại / Thành phần:
  - Khung: preamble, MAC đích, MAC nguồn, EtherType, dữ liệu 46–1500, FCS (slide 64)
  - 802.1Q: VLAN ID 12 bit, ưu tiên PCP 3 bit (slide 65)
- So sánh: Ethernet va chạm làm hỏng cả hai khung; CAN phân xử không phá khung (slide 62)
- | FORMULAR | > `L_min / R ≥ 2 × d_max / v` (slide 64)
- | FORMULAR | > `Chặn mỗi chặng = (1522 + 20) × 8 / R ≈ 123 µs ở 100 Mbit/s` (slide 65)

```ascii
Nghe -> rảnh? -> truyền -> va chạm? -> jam -> backoff -> thử lại (tối đa 16 lần)
```

Tham khảo thêm: lwIP và Raw API (slide 66)

<!-- RMB
64 byte: bên gửi còn đang phát khi tín hiệu va chạm quay về.
-->

---

## 7. Ethernet thời gian thực và ô tô (slide/trang 67–71)

- Khái niệm EtherCAT: một khung đi qua mọi slave, đọc và chèn dữ liệu khi đang chạy (slide 67) | CRITICAL | > gom dữ liệu vào một khung giải quyết hiệu suất thấp
- Phân loại / Thành phần:
  - Hàng đợi ưu tiên, PROFINET IRT, EtherCAT, TSN (slide 67)
  - TSN: 802.1AS, Qbv, Qbu, CB (slide 70)
  - Ô tô: T1, FlexRay, kiến trúc vùng (slide 71)
- So sánh: EtherCAT 50 trục một vòng 95–120 µs; 50 khung UDP riêng mất 336 µs chỉ để truyền (slide 69)
- | FORMULAR | > `t_khung = số byte × 8 / R = 852 × 8 / 10^8 ≈ 68 µs` (slide 69)

```ascii
Chu kỳ TSN 1 ms: [điều khiển 0-100 µs][lưu lượng thường ...][dải bảo vệ]
```

Tham khảo thêm: bài tính EtherCAT (slide 68–69)

<!-- RMB
Dải bảo vệ 123 µs, còn khoảng 10 µs nếu cắt khung (802.1Qbu).
-->

---

## 8. An ninh mạng nhúng (slide/trang 72–77)

- Khái niệm MAC (Message Authentication Code): tag tính từ khóa bí mật và thông điệp, khác MAC ở mục 2 (slide 75) | CRITICAL | > MAC không chống phát lại, phải kèm bộ đếm hoặc giá trị tươi
- Phân loại / Thành phần:
  - Đe dọa: nghe lén, giả mạo, phát lại, từ chối dịch vụ (slide 72)
  - Phòng thủ: gateway lọc ID, SecOC, IDS, HSM (slide 74–77)
- So sánh: IDS chỉ phát hiện; SecOC giúp bên nhận loại khung giả (slide 75, 77)
- | FORMULAR | > `tag = MAC(K, thông điệp || bộ đếm)` (slide 75)
- | FORMULAR | > `Số lần thử trung bình ≈ 2^(n−1), n = số bit của MAC` (slide 76)

```ascii
CAN 8 byte = [4 B dữ liệu][1 B bộ đếm][3 B MAC]
```

Tham khảo thêm: vụ Jeep Cherokee (slide 72), bus-off attack (slide 74), ràng buộc nhúng (slide 77)

<!-- RMB
So sánh tag bằng hàm thời gian hằng, không dùng memcmp.
CAN không có địa chỉ nguồn và không xác thực.
-->

---

## Câu hỏi tự kiểm tra

- [ ] 0x120 và 0x11F cùng bắt đầu, khung nào thắng? (0x11F, slide 80)
- [ ] HAL cần địa chỉ nào cho TMP102 ở 0x48? (0x90, tức 0x48 << 1, slide 46, 80)
- [ ] Servo 6 trục, chu kỳ 1 ms, jitter dưới 1 µs dùng mạng nào? (EtherCAT, slide 67, 80)
- [ ] MAC có chống phát lại không? (Không, cần bộ đếm, slide 75, 80)
- [ ] PTP cho offset +50 µs, slave nhanh hay chậm? (Nhanh, slide 37, 80)
- [ ] Gán nhầm phanh = 0x600, đèn = 0x010: R của phanh? (1080 µs, tính theo slide 57–58)
- [ ] MAC 24 bit, 1000 khung/s: trung bình bao lâu đoán trúng? (khoảng 2,3 giờ, slide 76)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 26: công thức chu kỳ − khe cho 1,5 ms, nhưng ví dụ ghi gần 2 ms (đúng nếu dữ liệu đến ngay sau lúc khe bắt đầu)
- [ ] Slide 64: công thức với v = 2×10^8 m/s cho khoảng 5 km ở 10 Mbit/s; 2500 m có lẽ đã tính trễ repeater, cần xác nhận
