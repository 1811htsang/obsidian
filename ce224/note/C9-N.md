---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-26
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 9 - Phương pháp thiết kế hệ thống nhúng (C9.pdf)

> Trước: [[ce224/note/C8-N]] · Tiếp theo: [[ce224/note/C10-N]] · PDF: [C9.pdf](../pdf/C9.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Quy trình, yêu cầu và mô hình phát triển (slide 4–19) → FSM: định nghĩa, Mealy/Moore, cài đặt C (21–40) → Hợp thành, kiểm chứng, chất lượng (42–60) → Case study cửa vân tay và làn thu phí RFID (62–78)
- Điểm quan trọng nhất: lỗi lớn đến từ yêu cầu và giao diện, không phải từ một dòng code; yêu cầu tốt là yêu cầu kiểm được, và FSM là cách viết đặc tả đó thành hành vi tất định (slide 4, 7, 26)

---

## 1. Yêu cầu, quy trình và mô hình phát triển (slide/trang 4–19)

- Khái niệm yêu cầu kiểm được: có số đo, điều kiện và cách kiểm thử (slide 8) | CRITICAL | > không viết được ca kiểm thử cho một yêu cầu thì yêu cầu chưa đủ tốt
- Phân loại / Thành phần:
  - Chức năng (làm gì) và phi chức năng (nhanh, chính xác, năng lượng, an toàn, giá) (slide 8)
  - Ca sử dụng và ngoại lệ, mỗi ngoại lệ gợi ý một trạng thái hoặc chuyển trạng thái FSM (slide 9)
  - Giao diện ICD: điện, giao thức, dữ liệu, thời gian và lỗi (slide 10)
  - Mô hình phát triển: thác nước, mô hình V, xoắn ốc, agile (slide 12–13)
  - Kiểm thử theo cấp: MIL, SIL, PIL, HIL (slide 18)
- So sánh: thác nước và V tốt khi yêu cầu cố định; xoắn ốc giảm rủi ro kỹ thuật; agile tốt khi yêu cầu thay đổi nhưng khó với phần cứng (slide 13)
- | FORMULAR | > `Tổng chi phí = NRE + n × chi phí đơn vị` (slide 15)
- | FORMULAR | > `n* = (NRE_B − NRE_A) / (đơn vị_A − đơn vị_B)` (slide 15)
- | FORMULAR | > `Ngân sách CPU: dùng ≤ 50–70 % tài nguyên` (slide 10)

```ascii
Yêu cầu -> Đặc tả -> Kiến trúc -> Thành phần -> Tích hợp và kiểm thử
   ^______________________ vòng lặp ngược ______________________|
```

Tham khảo thêm: bài tìm lỗi yêu cầu R1–R4 và đáp án (slide 7–8), hòa vốn MCU/ASIC (slide 14–16), đồng thiết kế và phân chia HW/SW (slide 17)

<!-- RMB
Chi phí sửa lỗi tăng từ 1× (yêu cầu) đến 30–100× (sau bán) (slide 12).
Đáp án chọn mô hình: MCU rẻ khi số lượng nhỏ, ASIC khi số lượng lớn (slide 16).
-->

---

## 2. Máy trạng thái hữu hạn: định nghĩa và kiểu máy (slide/trang 22–34)

- Khái niệm FSM: máy trạng thái là một hàm cập nhật tất định, mỗi phản ứng đọc đầu vào, có thể xuất và đổi trạng thái (slide 25) | CRITICAL | > FSM = (States, Inputs, Outputs, update, initialState); trạng thái là phần quá khứ cần nhớ
- Phân loại / Thành phần:
  - Ký hiệu guard / action trên cạnh; không guard nào đúng thì ở lại (slide 26)
  - Mealy: đầu ra trên cạnh, phản ứng ngay; Moore: đầu ra theo trạng thái, trễ một phản ứng (slide 30)
  - Tất định: guard loại trừ nhau; tiếp nhận: guard phủ hết (slide 27)
  - Không tất định: dùng để mô hình môi trường hoặc đặc tả, không dùng cho mã C (slide 34)
- So sánh: Moore → Mealy luôn được với cùng số trạng thái; Mealy → Moore có thể phải nhân trạng thái (slide 30)
- | FORMULAR | > `update: States × Inputs → States × Outputs` (slide 25)
- | FORMULAR | > `Không gian trạng thái = |trạng thái điều khiển| × Π |miền giá trị biến|` (slide 31)

```ascii
Bộ điều nhiệt có trễ: cooling --(≤ 18 °C)--> heating --(≥ 22 °C)--> cooling
```

Tham khảo thêm: máy bán nước (slide 23–24), trễ chống chattering (slide 29), đèn giao thông mở rộng (slide 31–33)

<!-- RMB
Lỗi kinh điển: hai guard x > 10 và x > 20 cùng đúng khi x = 25, kết quả phụ thuộc thứ tự if (slide 27).
Phản ví dụ hợp lệ: thiếu cạnh = ở lại; không cần ghi cạnh mặc định.
-->

---

## 3. Cài đặt FSM bằng C và trên RTOS (slide/trang 35–40)

- Khái niệm run-to-completion: một sự kiện được xử lý trọn vẹn trước khi lấy sự kiện kế tiếp (slide 38) | CRITICAL | > ISR chỉ đăng sự kiện vào hàng đợi, một tác vụ sở hữu biến trạng thái
- Phân loại / Thành phần:
  - switch-case: mỗi case là một trạng thái, mỗi if là một cạnh (slide 35)
  - Bảng chuyển trạng thái: hằng số trong Flash, dispatch O(1) (slide 36)
  - Hướng sự kiện trên RTOS, timeout bằng sự kiện EV_TIMEOUT (slide 38)
- So sánh: ≤ ~10 trạng thái dùng switch; nhiều sự kiện dùng bảng; guard so sánh biến khó đưa vào bảng (slide 36)
- | FORMULAR | > `Timeout hợp lệ khi gen_timeout = gen_hiện_tại` (slide 38, chống timeout cũ)

```ascii
ISR --xQueueSendFromISR--> [hàng đợi sự kiện] --xQueueReceive--> fsm_task -> fsm_dispatch
```

Tham khảo thêm: lỗi trong FSM chống dội nút (slide 39), bảng lỗi thường gặp (slide 40)

<!-- RMB
Lỗi chống dội: đặt lại bộ đếm khi vào trạng thái chờ; phát sự kiện trên cạnh, không phát mỗi ms khi giữ.
Tránh delay() trong action; tách thành trạng thái chờ và timeout.
-->

---

## 4. Hợp thành, bùng nổ trạng thái và phân cấp (slide/trang 42–48)

- Khái niệm hợp thành song song: trạng thái của A ∥ B là cặp (sA, sB) (slide 42) | CRITICAL | > cùng hai máy, đồng bộ và không đồng bộ cho hành vi khác nhau; phải ghi rõ ngữ nghĩa trong đặc tả
- Phân loại / Thành phần:
  - Song song, nối tầng, phản hồi (slide 42, 45–46)
  - Đồng bộ (mọi máy phản ứng cùng tick) và không đồng bộ (xen kẽ) (slide 44)
  - Phân cấp: chuyển thường, chiếm quyền, lịch sử H (slide 48)
- So sánh: đồng bộ tất định, dễ phân tích; không đồng bộ phù hợp RTOS nhưng bùng nổ thứ tự xen kẽ (slide 44)
- | FORMULAR | > `Số trạng thái tối đa của n máy k trạng thái = k^n` (slide 47)

```ascii
Chuyển thường: con phản ứng trước, rồi cha rời B -> bắt đầu lại từ C
Chiếm quyền:   bỏ qua máy con                    -> bắt đầu lại từ C
Lịch sử (H):   máy con phản ứng                  -> tiếp tục tại trạng thái lúc rời
```

Tham khảo thêm: ví dụ hai máy A, B (slide 43), nối tầng đèn xe và đèn người đi bộ (slide 46)

<!-- RMB
Phá vòng phản hồi bằng một máy Moore (trễ một nhịp), giống flip-flop trong mạch.
-->

---

## 5. Kiểm chứng: LTL, NuSMV và mô hình hóa (slide/trang 49–54)

- Khái niệm kiểm chứng hình thức: chứng minh thuộc tính đúng với mọi hành vi, không chỉ các ca đã thử (slide 49) | CRITICAL | > đóng hệ mở bằng mô hình môi trường không tất định, rồi kiểm chứng hợp thành
- Phân loại / Thành phần:
  - Thuộc tính an toàn (G ¬xấu) và thuộc tính sống (F tốt) (slide 50)
  - Toán tử LTL: G, F, X, U, GF (slide 50)
  - Công cụ: NuSMV (kiểm chứng theo trạng thái), UPPAAL (có đồng hồ thời gian) (slide 52–54)
- So sánh: thuộc tính an toàn tìm được bằng phản ví dụ; F không có hạn thời gian nên cần logic có thời gian (slide 50, 52)
- | FORMULAR | > `G ¬(green ∧ pedGreen)` (an toàn, slide 50)
- | FORMULAR | > `G (pedestrian → F yellow)` (sống, slide 50)
- | FORMULAR | > `G (open → F locked)` (slide 51)

```ascii
Mô hình hệ -> (hợp thành với môi trường) -> NuSMV -> ĐÚNG | SAI + phản ví dụ
```

Tham khảo thêm: mô hình NuSMV đèn giao thông (slide 52), đòi hỏi công bằng FAIRNESS (slide 54), trừu tượng hóa (slide 54)

<!-- RMB
G = luôn luôn, F = cuối cùng, X = bước kế tiếp, U = cho tới khi.
Phản ví dụ "không ai bấm, đèn xanh mãi" là đúng ý đồ, nên sửa thuộc tính bằng giả định công bằng.
-->

---

## 6. Chất lượng: kiểm thử, MC/DC và an toàn (slide/trang 55–60)

- Khái niệm độ phủ chuyển trạng thái: đi qua mọi cạnh, mạnh hơn độ phủ trạng thái (slide 55) | CRITICAL | > cửa có 3 trạng thái × 4 sự kiện = 12 ô, tối thiểu 12 ca kiểm thử
- Phân loại / Thành phần:
  - Độ phủ câu lệnh, nhánh, MC/DC (slide 56)
  - Chuẩn an toàn: DO-178C mức A, IEC 61508 SIL 4, ISO 26262 ASIL D (slide 56)
  - Tiêu chuẩn mã an toàn MISRA C và phân tích tĩnh (slide 57–58)
  - Phân tích rủi ro FMEA với RPN (slide 59)
- So sánh: nhánh cần 2 ca cho một điều kiện, MC/DC cần n + 1 ca cho n điều kiện thay vì 2ⁿ (slide 56)
- | FORMULAR | > `RPN = S × O × D` (mỗi thang 1–10, slide 59)
- | FORMULAR | > `Ca MC/DC = n + 1` (slide 56)

```ascii
if (ped && count >= 60): (T,T)->T, (F,T)->F, (T,F)->F   [3 ca cho MC/DC]
```

Tham khảo thêm: đáp án bốn vi phạm MISRA trong hàm sum_events, malloc, so sánh kiểu và switch (slide 57–58)

<!-- RMB
10⁻⁸ mỗi giờ ≈ 11 400 năm, không thể chứng minh chỉ bằng kiểm thử, nên cần phương pháp hình thức.
-->

---

## 7. Case study: cửa vân tay (slide/trang 61–74)

- Khái niệm yêu cầu cho cửa vân tay: R1 mở cửa ≤ 2 s, R2 FAR ≤ 0,01 %, R3 ghi nhật ký, R4 mất mạng vẫn mở (slide 62) | CRITICAL | > yêu cầu về lỗi và kẻ gian thường bị quên nhất và đắt nhất khi phát hiện muộn
- Phân loại / Thành phần:
  - Yêu cầu bổ sung: R5 mất điện, R6 sai 3 lần liên tiếp, R7 cửa mở quá 30 s, R8 giá ≤ 80 USD (slide 64)
  - Tác vụ: door_task, access_task, finger_task, supervisor, ui_task / net_task (slide 66)
  - FSM xác thực có 6 trạng thái: CHỜ, QUÉT, XÁC THỰC, MỞ CỬA, TỪ CHỐI, KHÓA TẠM (slide 67)
- So sánh: fail-safe (thoát hiểm, an toàn người) và fail-secure (kho tiền, an ninh tài sản) (slide 69)
- | FORMULAR | > `Ngân sách R1: 20 + 300 + 500 + 10 + 1 + 50 = 881 ms ≤ 2000 ms` (slide 73)
- | FORMULAR | > `Đường găng RFID: 20 + 50 + 30 + 20 + 20 + 800 = 940 ms ≤ 3 s` (slide 77)

```ascii
CHỜ -> QUÉT -> XÁC THỰC -> MỞ CỬA -(5 s / cửa đóng)-> CHỜ
XÁC THỰC -(không khớp)-> TỪ CHỐI -(fails = 3)-> KHÓA TẠM 60 s
```

Tham khảo thêm: kiến trúc phần cứng và BOM 68 USD (slide 65), lỗi FSM xác thực và NuSMV (slide 70–71), timer và watchdog (slide 72), kiểm thử và OTA A/B (slide 74)

<!-- RMB
Khóa cửa thoát hiểm: fail-safe. Kho tiền: fail-secure. Chọn theo FMEA, không theo sở thích.
Phần mềm không bao giờ là lớp an toàn cuối cùng: cần nút thoát cơ khí.
-->

---

## 8. Case study: làn thu phí RFID (slide/trang 75–77)

- Khái niệm làn không dừng: xe qua ≤ 3 s, không hạ barrier khi có vật cản (slide 75) | CRITICAL | > G (vật_cản → ¬hạ_barrier) là thuộc tính an toàn cần chứng minh
- Phân loại / Thành phần:
  - Trạng thái: TRỐNG, ĐỌC THẺ, KIỂM TRA, MỞ, ĐÓNG, HỖ TRỢ (slide 76)
  - Tình huống lỗi: đầu đọc hỏng, mất mạng, hai xe bám sát, barrier kẹt (slide 77)
- So sánh: cho qua khi ngân hàng im lặng là quyết định nghiệp vụ, ghi trong đặc tả; không để lập trình viên tự chọn (slide 76)
- | FORMULAR | > `Đường găng: vòng từ + đọc thẻ + mạng + tra CSDL + lệnh + barrier nâng ≤ 3 s` (slide 77)

```ascii
TRỐNG -> ĐỌC THẺ -> KIỂM TRA -> MỞ -> ĐÓNG -> TRỐNG
                 \-> HỖ TRỢ (nhân viên xác nhận)
```

Tham khảo thêm: tình huống lỗi và cách thiết kế (slide 77)

<!-- RMB
Tối ưu lớn nhất của làn thu phí là phần cơ khí (barrier nhanh hơn) hoặc vị trí đầu đọc, không phải phần mềm.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Viết lại yêu cầu "Hệ thống phải phản hồi nhanh" thành yêu cầu kiểm được (slide 7–8, 78)
- [ ] Máy Mealy hay Moore có đầu ra trễ một phản ứng? (Moore, slide 30, 78)
- [ ] Hai FSM 3 và 4 trạng thái ghép song song đồng bộ: tối đa bao nhiêu trạng thái? (12, slide 42, 78)
- [ ] "Mỗi yêu cầu gọi thang cuối cùng sẽ được phục vụ": an toàn hay sống, viết LTL? (sống, GF hoặc F, slide 50, 78)
- [ ] `if (a && b && c)`: MC/DC cần tối thiểu mấy ca? (4, slide 56, 78)
- [ ] Hòa vốn MCU (NRE 30 000, đơn vị 2,0) và ASIC (NRE 1 200 000, đơn vị 0,4): n*? (≈ 731 000, slide 15–16)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 57–58: số hiệu quy tắc MISRA (10.4, 16.4, 17.2, 21.3) lấy từ slide; nên đối chiếu với tài liệu MISRA C gốc vì mình không kiểm tra được
- [ ] Slide 73: "Dự phòng ≈ 56 %" được tính trên ngân sách 2 000 ms (2000 − 881) / 2000; slide không nói rõ mốc tính
- [ ] Slide 78, câu 4: đề hỏi "cuối cùng sẽ được phục vụ" là thuộc tính sống, nhưng slide chưa ghi rõ có cần giả định công bằng không
