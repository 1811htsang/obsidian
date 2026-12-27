---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: T2 - Automotive Software Architecture (T2_Automotive_Software_Architecture.pdf)

> Trước: [[bea/note/T1-N]] · Tiếp theo: [[bea/note/T3-N]] · PDF: [T2_Automotive_Software_Architecture.pdf](../pdf/T2_Automotive_Software_Architecture.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức / mẫu · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Kiến trúc phần mềm và các góc nhìn (slide 6–12) → AUTOSAR: tầm nhìn, sản phẩm và kiến trúc phân lớp (14–30) → BSW: loại module và ComStack (31–44) → Use case đèn pha (51–55) → Giao thức CAN (57–71) → Chẩn đoán và UDS (73–93)
- Điểm quan trọng nhất: AUTOSAR tách phần mềm ứng dụng khỏi phần cứng qua RTE và các lớp trừu tượng để tái sử dụng; CAN là bus đa chủ có phân xử theo ID; chẩn đoán dùng request-response theo chuẩn UDS (slide 14–15, 59, 84)

---

## 1. Kiến trúc phần mềm và các góc nhìn (slide/trang 6–12)

- Khái niệm kiến trúc phần mềm: các khái niệm nền tảng, thành phần, quan hệ, nguyên tắc thiết kế và tiến hóa của hệ thống (slide 10, theo IEEE 2011) | CRITICAL | > kiến trúc là các khái niệm nền tảng và các quan hệ giữa thành phần và môi trường, không chỉ là sơ đồ
- Phân loại / Thành phần, các góc nhìn kiến trúc:
  - Context view: hệ phần mềm như hộp đen trong môi trường, giao diện với hệ lân cận (slide 9)
  - Component view: cấu trúc phân cấp tĩnh gồm khối kiến trúc, hệ con, thành phần phần mềm và giao diện (slide 9)
  - Deployment view: môi trường chạy phần mềm, phần cứng, bộ xử lý và mạng (slide 9)
  - Dynamic runtime view: hành vi lúc chạy và tính đồng thời (slide 9)
- So sánh: context và component là góc nhìn tĩnh; runtime là góc nhìn động (slide 9)
- | FORMULAR | > Ba góc nhìn thường dùng nhất: Context, Component/Building block, Runtime (slide 11–12)

```ascii
Ý tưởng -> Kiến trúc (Context + Component + Deployment + Runtime) -> Triển khai -> thay đổi -> lặp
```

Tham khảo thêm: so sánh với xây nhà và thiết kế ECU (slide 6–7)

<!-- RMB
Xây nhà: bản đồ -> mặt bằng -> góc nhìn 3D -> thi công. ECU: kiến trúc E/E -> sơ đồ logic -> PCB -> sản xuất.
-->

---

## 2. AUTOSAR: tầm nhìn, lợi ích và tài liệu (slide/trang 13–17)

- Khái niệm AUTOSAR: chuẩn kiến trúc phần mềm ECU, tăng tái sử dụng và trao đổi module giữa OEM và nhà cung cấp (slide 14–15) | CRITICAL | > AUTOSAR tách phần mềm ứng dụng khỏi phần cứng bằng các lớp trừu tượng để giảm thời gian và chi phí phát triển
- Phân loại / Thành phần:
  - Hai loại nền tảng: Classic Platform và Adaptive Platform, cùng dùng nền tảng chung (slide 17)
  - Tài liệu: ATS, CONC, EXP, MMOD, MOD, PRS, RS/SRS, SWS, TPS, TR (slide 17)
  - Số đối tác: hơn 280, gồm 9 đối tác chính (slide 16)
- So sánh: slide 17 chỉ thể hiện hai nền tảng cùng dựa trên tài liệu chung; không có so sánh chi tiết trong bài
- | FORMULAR | > Lợi ích: phần mềm và phần cứng độc lập nhau, phát triển tách rời nhờ trừu tượng, tái sử dụng tăng chất lượng và hiệu quả (slide 15)

```ascii
Ứng dụng (Application) -> RTE -> BSW (Services, ECU Abstraction, MCAL) -> Vi điều khiển
```

Tham khảo thêm: tầm nhìn trao đổi giữa các nhà cung cấp và nền tảng (slide 14)

<!-- RMB
AUTOSAR = chuẩn để các nhà cung cấp và OEM lắp ghép module như lắp ghép linh kiện.
-->

---

## 3. Kiến trúc phân lớp AUTOSAR (slide/trang 18–30)

- Khái niệm kiến trúc phân lớp: ba lớp ở mức cao nhất là Application, RTE, Basic Software (BSW) chạy trên vi điều khiển (slide 19) | CRITICAL | > RTE là ranh giới: phía trên là kiến trúc theo thành phần, phía dưới là kiến trúc phân lớp
- Phân loại / Thành phần:
  - Microcontroller Abstraction Layer (MCAL): lớp thấp nhất, driver trực tiếp với ngoại vi của vi điều khiển, interface chuẩn (slide 22)
  - ECU Abstraction Layer: cung cấp API truy cập thiết bị không phụ thuộc vị trí và cách nối (slide 23)
  - Complex Drivers: chức năng đặc biệt, thời gian rất chặt, hoặc để chuyển đổi (slide 24)
  - Services Layer: hệ điều hành, dịch vụ mạng, quản lý bộ nhớ NVRAM, chẩn đoán (UDS), quản lý trạng thái ECU, giám sát chương trình (Wdg) (slide 25)
  - RTE: cung cấp dịch vụ truyền thông cho Software Component; thành phần độc lập với ECU (slide 26)
- So sánh: lớp trên độc lập với phần cứng hơn; lớp dưới phụ thuộc vi điều khiển (slide 22–26)
- | FORMULAR | > Ba lớp cao nhất từ trên xuống: Application, RTE, BSW (slide 27)

```ascii
Application  ->  RTE  ->  Services  ->  ECU Abstraction  ->  MCAL  ->  Vi điều khiển
```

Tham khảo thêm: chi tiết các nhóm dịch vụ (slide 21), câu quiz về tính linh hoạt của kiến trúc phân lớp (slide 29–30)

<!-- RMB
Phân lớp giúp đổi phần cứng hoặc đổi ứng dụng mà không đổi lớp còn lại.
-->

---

## 4. Các loại module BSW (slide/trang 31–36)

- Khái niệm module BSW: mỗi loại có vai trò riêng về truy cập, quản lý, xử lý và giao diện (slide 34) | CRITICAL | > driver truy cập thiết bị; manager phục vụ nhiều client; handler và interface không đổi nội dung dữ liệu
- Phân loại / Thành phần:
  - On-chip driver: thiết bị bên trong vi điều khiển, ví dụ EEPROM nội, CAN nội, ADC (slide 34)
  - Off-chip driver: thiết bị bên ngoài, ví dụ EEPROM ngoài, watchdog ngoài, flash ngoài (slide 34)
  - Manager: phục vụ nhiều client, ví dụ NVRAM manager, có thể thay đổi nội dung (slide 34)
  - Handler: xử lý đệm, hàng đợi, trọng tài, ghép kênh; không đổi dữ liệu (slide 34)
  - Interface: trừu tượng hóa phần cứng, không đổi dữ liệu, ví dụ CAN interface (slide 34)
- So sánh: driver ở MCAL; interface và manager ở ECU Abstraction hoặc Services Layer; handler thường nằm trong driver hoặc interface (slide 34)
- | FORMULAR | > Phân loại module: On-chip driver, Off-chip driver, Interface, Handler, Manager (slide 35)

```ascii
Driver (phần cứng) -> Interface (trừu tượng) -> Handler (hàng đợi) -> Manager (nhiều client)
```

Tham khảo thêm: bài tập gán loại module vào lớp (slide 35), sơ đồ stack (slide 36)

<!-- RMB
Manager có thể thay đổi dữ liệu, Handler và Interface thì không.
-->

---

## 5. Communication Stack (ComStack) (slide/trang 37–44)

- Khái niệm ComStack: nhóm module cung cấp dịch vụ truyền thông trên mạng xe, gồm thành phần phụ thuộc bus và không phụ thuộc bus (slide 38) | CRITICAL | > ComStack là nền tảng của AUTOSAR communication; Com đóng gói tín hiệu vào PDU, PduR định tuyến PDU, CanIf/CanDrv truy cập phần cứng
- Phân loại / Thành phần:
  - Các bus AUTOSAR hỗ trợ: CAN (và CAN TT), LIN, FlexRay, Ethernet (slide 38)
  - Communication Services: Com (tín hiệu), PduR (định tuyến PDU), CanTp (phân đoạn khung dài), ComM (quản lý truy cập bus), NM (quản lý mạng) (slide 39–41)
  - Communication Hardware Abstraction: CanIf, CanDrv và các driver tương ứng (slide 39)
  - Các bus khác: Ethernet/TCP-IP, SOME/IP, DoIP, FlexRay, LIN (slide 43)
- So sánh: Com làm việc với tín hiệu; PduR định tuyến PDU; CanIf và CanDrv làm việc với phần cứng (slide 40–42)
- | FORMULAR | > Ánh xạ dữ liệu: SystemSignal (RTE) → I-Signal (COM) → I-PDU (PduR) → L-PDU (CanIf) → khung CAN (slide 42)
- | FORMULAR | > Khung CAN tối đa 8 byte; I-PDU lớn hơn cần phân đoạn bằng TP (slide 40, 43)

```ascii
SWC --SystemSignal--> RTE --I-Signal--> COM --I-PDU--> PduR --L-PDU--> CanIf/CanDrv --> khung CAN
```

Tham khảo thêm: mô hình OSEK COM làm nền tảng cho ComStack (slide 44), quiz về PduR (slide 45–46), quiz về đơn vị dữ liệu (slide 47–48)

<!-- RMB
Signal -> PDU -> Frame: nhiều signal vào một PDU, nhiều PDU vào một frame.
PduR là bộ định tuyến PDU cho truyền thông trong ECU và giữa các ECU.
-->

---

## 6. Use case: đèn pha (slide/trang 51–55)

- Khái niệm use case: trao đổi loại đèn pha giữa các nhà cung cấp và OEM qua AUTOSAR interface (slide 52) | CRITICAL | > cùng một thành phần Front-Light Manager có thể đổi nhà cung cấp đèn mà không đổi phần còn lại
- Phân loại / Thành phần:
  - Các bên: Integrator, Supplier B, OEM, Supplier A (slide 52)
  - Thành phần: SwitchEvent, LightRequest, Front-Light Manager, Headlight, Xenonlight (slide 52–53)
  - Phân bổ trên ECU: SwitchEvent và LightRequest ở ECU khác, giao tiếp qua CAN (slide 54–55)
- So sánh: Headlight (slide 52) và Xenonlight (slide 53) cùng dùng giao diện Front-Light Manager; sau khi phân bổ trên ECU, các thành phần giao tiếp qua CAN bus (slide 55)
- | FORMULAR | > Giao diện chuẩn: switch_event(event), request_light(type, mode), set_light(type, mode), set_current(...) (slide 52–55)

```ascii
SwitchEvent (ECU 1) --CAN--> Front-Light Manager (ECU 2) --CAN--> Xenonlight (ECU 3)
```

Tham khảo thêm: cùng use case với đèn xenon (slide 53)

<!-- RMB
Use case này là ví dụ cho AUTOSAR interface: giao tiếp chuẩn giữa các thành phần, không phụ thuộc phần cứng.
-->

---

## 7. Giao thức CAN (slide/trang 57–71)

- Khái niệm CAN: bus đa chủ, phân xử theo ID, phát hiện và báo lỗi mạnh, tự động gửi lại khung hỏng (slide 59) | CRITICAL | > ID nhỏ hơn thì ưu tiên cao hơn; không có địa chỉ node, mọi node nhận và tự lọc
- Phân loại / Thành phần:
  - Tầng vật lý: tốc độ tối đa 1 Mbit/s, bus hai dây, dài tối đa 40 m ở tốc độ cao nhất (slide 61–62)
  - Khung dữ liệu chuẩn: ID 11 bit; khung mở rộng: ID 29 bit (slide 64–65)
  - Các loại khung: dữ liệu, từ xa (remote), lỗi, quá tải, khoảng cách giữa khung (slide 64)
  - Các loại lỗi: CRC, ACK, Form, Bit, Stuff (slide 70)
  - Trạng thái node: Error Active, Error Passive, Bus Off (slide 67)
- So sánh: CAN chuẩn có ID 11 bit, mở rộng có 29 bit; CAN FD tăng tốc độ lên 2–8 Mbit/s và payload lên 64 byte (slide 71)
- | FORMULAR | > Bộ đếm lỗi: Error Active khi tx ≤ 127 và rx ≤ 127; Error Passive khi tx > 127 hoặc rx > 127 và tx ≤ 255; Bus Off khi tx > 255 (slide 67)
- | FORMULAR | > Khoảng cách giữa khung của node Error Active: 3 bit; node Error Passive: 3 bit + 8 bit suspend (slide 68)

```ascii
Phân xử: A(0 1 0 0) - B(0 1 0 1) - C(0 1 1 0)   -> B và C thua khi gặp bit lặn; khung ID nhỏ nhất thắng
```

Tham khảo thêm: quan hệ tốc độ và chiều dài bus (slide 62), mã hóa NRZ và bit stuffing (slide 69)

<!-- RMB
Bit stuffing: sau 5 bit giống nhau chèn một bit ngược lại. Vi phạm khi có 6 bit giống nhau liên tiếp.
Bus Off khi tx > 255.
-->

---

## 8. Chẩn đoán: khái niệm, OBD và UDS (slide/trang 73–93)

- Khái niệm chẩn đoán: xác định nguyên nhân gốc (root cause) của lỗi và triệu chứng (slide 74) | CRITICAL | > chuỗi triệu chứng -> lỗi -> nguyên nhân gốc; OBD cho phép xe tự báo lỗi qua cổng chuẩn hóa
- Phân loại / Thành phần:
  - Công cụ: đồng hồ vạn năng, máy hiện sóng, máy quét mã lỗi (slide 75)
  - OBD: hệ thống tự chẩn đoán, bật đèn MIL và lưu mã lỗi DTC kèm dữ liệu khi lỗi xảy ra (slide 76–77)
  - Chẩn đoán trên xe (onboard) và ngoài xe (offboard): thông tin trao đổi giữa ECU và thiết bị kiểm tra (slide 81)
  - Giao thức chẩn đoán: UDS (ISO 14229), OBD (ISO 15031-5), KWP2000 (slide 83, 87)
  - Chế độ chẩn đoán: bình thường (mặc định), kiểm thử hoặc điều chỉnh, lập trình lại (slide 89)
  - Địa chỉ: chức năng (functional, broadcast) và vật lý (physical) (slide 90)
- So sánh: địa chỉ chức năng gửi cho nhiều ECU cùng lúc; địa chỉ vật lý gửi cho một ECU cụ thể (slide 90)
- | FORMULAR | > Phản hồi dương: SID + 0x40 (slide 86–87)
- | FORMULAR | > Phản hồi âm: 0x7F, SID, mã lỗi (slide 86, 88)
- | FORMULAR | > Ví dụ mã phản hồi âm: 0x31 = out of range, 0x33 = security access denied, 0x36 = exceed attempts (slide 88)

```ascii
Tester --request (SID + tham số)--> ECU --positive: SID+0x40  |  negative: 0x7F SID mã lỗi--> Tester
```

Tham khảo thêm: lịch sử OBD từ 1969 đến 2001 (slide 91–93), phạm vi mã dịch vụ theo chuẩn (slide 87)

<!-- RMB
Phản hồi dương: SID + 0x40. Phản hồi âm: 0x7F + SID + mã lỗi.
Mã 0x78 nghĩa là bận, phản hồi đang chờ (response pending).
-->

---

## Câu hỏi tự kiểm tra

- [ ] Kể tên ba góc nhìn kiến trúc được dùng nhiều nhất (slide 11–12)
- [ ] Vì sao RTE là ranh giới giữa kiến trúc phân lớp và kiến trúc theo thành phần? (slide 26)
- [ ] Phân biệt driver, interface, handler và manager (slide 34)
- [ ] Trình bày luồng dữ liệu từ SWC đến khung CAN (slide 42)
- [ ] Giải thích phân xử bit trên CAN: vì sao ID nhỏ hơn thắng? (slide 63)
- [ ] Tính bộ đếm lỗi: tx = 130, rx = 20 thì node ở trạng thái nào? (Error Passive, slide 67)
- [ ] Phản hồi dương cho dịch vụ 0x10 là gì? (0x50, slide 86–87)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 27–30: đáp án câu hỏi nhiều lựa chọn có nhãn "(c)" trùng nhau ở cuối danh sách, cần xác nhận đáp án đúng cho câu "N-PDU mandatory" (slide 47–48)
- [ ] Slide 49–50: câu hỏi về nhược điểm AUTOSAR có đáp án "(c) All of above" nhưng nhãn (c) trùng với "Moving target"; cần xác nhận
- [ ] Slide 85–86: ví dụ mã yêu cầu/phản hồi đọc được ở độ phân giải thấp, cần xem bản gốc để đối chiếu
- [ ] Slide 62: đồ thị tốc độ-chiều dài đọc được gần đúng; cần xác nhận số liệu chính xác
- [ ] Slide 83: bảng tương thích OBD đọc được nhưng nhiều ô nhỏ, cần xem bản gốc để chắc chắn

## Ghi chú nguồn

- Slide 1, 4, 13, 18, 31, 37, 51, 56, 57, 73, 94 là trang tiêu đề, chia phần hoặc cảm ơn. Slide 5 là chữ lớn "What is software architecture".
- Slide 6–9, 14–17, 19–26, 33–36, 38–44, 52–55, 58, 60, 62–65, 69, 74–93 có hình minh họa, bảng hoặc sơ đồ. Mình đã xem ảnh một số trang chính (9, 14, 17, 21, 36, 38, 42–44, 52, 55, 58, 60, 62–63, 65, 69, 82–90).
- Mình **chưa xem ảnh** các trang 15–16, 19–20, 22–24, 25–30, 33–35, 39–41, 45–50, 53–54, 59, 61, 64, 66–68, 70–71, 75–81, 87, 89, 91–93. Các trang này có chữ đầy đủ hoặc hình nhỏ bổ trợ, nên nội dung ghi chú dựa vào phần chữ.
- Slide 45–50 và 47–48 là quiz; đáp án là suy luận từ nội dung slide, không phải đáp án chính thức.
