---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-26
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 7 - Đa vi xử lý (C7.pdf)

> Trước: [[ce224/note/C6-N]] · Tiếp theo: [[ce224/note/C8-N]] · PDF: [C7.pdf](../pdf/C7.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Động lực và dạng song song (slide 4–31) → Kiến trúc, kết nối, cache (32–62) → NUMA, hệ điều hành, đồng bộ (63–93) → Lập lịch và SoC dị thể (94–121)
- Điểm quan trọng nhất: đa lõi tăng hiệu năng trên năng lượng, nhưng hệ nhúng luôn phải hỏi thêm "thời gian có còn dự đoán được không?" (slide 9, 121)

---

## 1. Động lực đa lõi và giới hạn tăng tốc (slide/trang 4–9, 24–26, 30)

- Khái niệm bức tường công suất: tần số gần như đứng yên từ khoảng 2005 do mật độ công suất và công suất rò (slide 6) | CRITICAL | > giữ tần số vừa phải, dùng transistor thêm để làm nhiều lõi
- Phân loại / Thành phần:
  - Đồng thời (concurrent): chạy cùng lúc về mặt khái niệm, có thể xen kẽ trên một lõi (slide 8)
  - Song song (parallel): thực sự chạy cùng lúc trên phần cứng khác nhau (slide 8)
- So sánh: Amdahl giữ cố định bài toán nên bị chặn bởi phần tuần tự; Gustafson tăng bài toán theo số lõi (slide 24–25)
- | FORMULAR | > `P_dyn = α·C·V²·f` (slide 6)
- | FORMULAR | > `Amdahl: S(n) = 1/((1−p) + p/n), S_max = 1/(1−p)` (slide 24)
- | FORMULAR | > `Gustafson: S(n) = (1−p) + p·n` (slide 25)

```ascii
Lõi A: 1,2 V, 1 GHz       -> công suất 1,00 | thông lượng 1,0
2 lõi B: 0,9 V, 0,75 GHz  -> công suất 0,84 | thông lượng 1,5 (song song hoàn hảo)
```

Tham khảo thêm: ví dụ hai lõi chậm (slide 7), diện tích chip và quy tắc Pollack (slide 26), bài tập (slide 30)

<!-- RMB
Giảm phần tuần tự trước, rồi mới thêm lõi (slide 25).
p = 0,9 thì dù 1000 lõi cũng không quá 10 lần.
-->

---

## 2. Các dạng song song và DSP (slide/trang 10–21)

- Khái niệm DSP: phải thực hiện mỗi tap FIR trong một chu kỳ lệnh, nhờ MAC, bus kép và địa chỉ vòng (slide 11–13) | CRITICAL | > mỗi mẫu ra của FIR N tap cần N phép nhân và N phép cộng
- Phân loại / Thành phần:
  - Do phần cứng tìm song song: pipeline, superscalar (slide 10, 18)
  - Do compiler hoặc lập trình viên: CISC/DSP, SIMD, VLIW, đa lõi (slide 10, 13–19)
  - Bộ tăng tốc: GPU, NPU cho khối tính toán lớn (slide 20)
- So sánh: superscalar chạy mã cũ nhanh hơn nhưng khó đoán thời gian; VLIW rất dễ đoán nhưng mã lớn do NOP (slide 18–19)
- | FORMULAR | > `y(n) = Σ a_i · x(n−i), i = 0 … N−1` (slide 11)
- | FORMULAR | > `Q15: y = x / 2^15; 1.15 × 1.15 = 2.30, dịch phải 15 bit` (slide 15–16)

```ascii
Mẫu mới -> [bộ đệm vòng N = 2^k] -> MAC -> tích lũy -> >> 15 -> y(n)
            chỉ số: (p - i) & (N - 1)
```

Tham khảo thêm: mã FIR (slide 12), mã bão hòa Q15 (slide 16), bảng chọn bộ xử lý (slide 21)

<!-- RMB
(-1) x (-1) là trường hợp tràn duy nhất của phép nhân Q15: bão hòa về 0x7FFF.
Lệnh RPT trên C54x cấm ngắt trong suốt vòng lặp (slide 14).
-->

---

## 3. Đa lõi: đồng nhất, dị thể và lockstep (slide/trang 22–23, 27–29, 33–38)

- Khái niệm đa lõi: nhiều lõi độc lập trên một chip, thường có L1 riêng và chia sẻ L2, bus, DRAM (slide 22) | CRITICAL | > tài nguyên chung gây nhiễu giữa các lõi, WCET đo riêng từng lõi không còn an toàn (slide 38)
- Phân loại / Thành phần:
  - Đồng nhất: cùng tập lệnh và hiệu năng, hợp với SMP (slide 34)
  - Dị thể: khác tập lệnh (AMP) hoặc cùng tập lệnh như big.LITTLE (slide 34–35)
  - Lockstep: hai lõi chạy cùng việc để phát hiện lỗi, không tăng hiệu năng (slide 27)
- So sánh: SMT là song song ảo trên một lõi, đa lõi là song song thật (slide 36)
- | FORMULAR | > `Kích thước hạt: thời gian việc giao đi ≫ chi phí giao việc và đồng bộ` (slide 22)

```ascii
[Lõi 0 + L1]   [Lõi 1 + L1]
      \             /
       [L2 / bus chung]  <- nguồn nhiễu thời gian
              |
            DRAM
```

Tham khảo thêm: chip MCU đa lõi (slide 28), RP2040 (slide 29), phân cấp cache (slide 37)

<!-- RMB
Giảm nhiễu: khóa cache, phân vùng way, page coloring, điều tiết băng thông (slide 38).
-->

---

## 4. Kết nối và kiến trúc bộ nhớ (slide/trang 39–43, 51–54, 59, 64–67)

- Khái niệm UMA/NUMA: cả hai dùng chung không gian địa chỉ; NUMA truy cập từ xa chậm hơn cục bộ (slide 42, 65) | CRITICAL | > với NUMA, vị trí dữ liệu quyết định hiệu năng
- Phân loại / Thành phần:
  - Bus: rẻ, dễ quảng bá, mỗi lúc một giao dịch (slide 40, 43)
  - Crossbar, Omega, NoC: mở rộng tốt hơn bus (slide 41, 51–54)
  - AMBA: APB, AHB, AXI, ACE, CHI (slide 59)
- So sánh: crossbar không chặn khi khác đích nhưng tốn n² điểm nối; Omega rẻ hơn nhưng có thể chặn (slide 52–53)
- | FORMULAR | > `Omega: số công tắc 2×2 = (N/2)·log2(N)` (slide 52)
- | FORMULAR | > `t_tb = h·t_local + (1−h)·t_remote` (slide 66)
- | FORMULAR | > `Băng thông bus/lõi = IPS × tỷ lệ truy cập × tỷ lệ trượt × cỡ dòng` (slide 43)

```ascii
Bus (rẻ) -> Crossbar (không chặn) -> Omega (có chặn) -> NoC (nhiều lõi)
```

Tham khảo thêm: first-touch, `numactl` và linker script (slide 67)

<!-- RMB
UMA = mọi địa chỉ cùng độ trễ; NUMA = gần nhanh, xa chậm.
-->

---

## 5. Đồng nhất cache (slide/trang 44–50, 55, 68)

- Khái niệm đồng nhất (coherence): đọc thấy lần ghi gần nhất; các lần ghi cùng địa chỉ được thấy theo cùng thứ tự (slide 44) | CRITICAL | > một dòng ở M thì mọi cache khác phải ở I (slide 46)
- Phân loại / Thành phần:
  - Snooping: nghe lén bus, chủ yếu dùng write-invalidate (slide 45)
  - Thư mục: nút home giữ trạng thái và vector bit, dùng cho NoC/NUMA (slide 68)
- So sánh: MESI thêm trạng thái E, đọc rồi ghi dữ liệu riêng tốn 1 giao dịch thay vì 2 của MSI (slide 48)
- | FORMULAR | > `DMA TX: clean trước khi gửi; DMA RX: invalidate sau khi nhận` (slide 55)

```ascii
I --đọc--> S --ghi--> M
I --ghi--> M
M --nghe BusRd (flush)--> S
S, M --nghe BusRdX--> I
```

Tham khảo thêm: lần theo MSI từng bước (slide 47), chia sẻ giả và cách đệm dòng cache (slide 49–50)

<!-- RMB
MESI: Modified, Exclusive, Shared, Invalid.
Chia sẻ giả: khác biến nhưng cùng dòng cache vẫn "bóng bàn".
-->

---

## 6. Giao tiếp giữa lõi và nhất quán bộ nhớ (slide/trang 56–58, 60, 84–85)

- Khái niệm nhất quán (consistency): thứ tự quan sát được giữa các địa chỉ khác nhau (slide 60) | CRITICAL | > cache đồng nhất vẫn chưa đủ, cần rào hoặc acquire/release
- Phân loại / Thành phần:
  - Bộ nhớ chung: nhanh, không sao chép, dễ lỗi tương tranh (slide 56)
  - Truyền thông điệp: mailbox, FIFO, RPMsg; ít lỗi hơn, tốn sao chép (slide 56)
- So sánh: DMB sắp thứ tự truy cập; DSB còn chờ hoàn tất; ISB nạp lại đường ống (slide 84)
- | FORMULAR | > `Kích thước hàng đợi ≥ thời gian bận tối đa / chu kỳ mẫu (45 ms / 100 µs = 450, chọn 512)` (slide 58)

```ascii
Lõi 0: ghi data -> store-release(ready = 1)
Lõi 1: load-acquire(ready) == 1 -> đọc data (luôn thấy giá trị mới)
```

Tham khảo thêm: vòng đệm SPSC không khóa (slide 57)

<!-- RMB
release: việc trước không trôi xuống sau; acquire: việc sau không trôi lên trước.
volatile không thay được atomic (slide 85).
-->

---

## 7. Hệ điều hành đa xử lý và đồng bộ (slide/trang 69–83, 86–92)

- Khái niệm lệnh nguyên tử: đọc-sửa-ghi không bị lõi khác chen vào (slide 76–77, 82) | CRITICAL | > tắt ngắt chỉ tác dụng trên lõi hiện tại, không đủ để bảo vệ vùng găng đa lõi
- Phân loại / Thành phần:
  - Hệ điều hành: mỗi CPU một OS, chủ – tớ, SMP, AMP, hypervisor (slide 69–75)
  - Khóa: TSL → TTAS + lùi → ticket/MCS (slide 77–81)
  - Phần cứng: TAS, CAS, LL/SC, semaphore, mailbox (slide 82–83, 87)
- So sánh: spinlock cho vùng găng rất ngắn, dùng được trong ISR; mutex cho vùng găng dài (slide 88)
- | FORMULAR | > `Chặn do quay chờ ≤ (m−1)·CS_max` (slide 91)

```ascii
LDREX -> khóa rảnh? --không--> WFE -> thử lại
              | có
            STREX -> thất bại? -> thử lại
              | thành công
            DMB -> vùng găng -> DMB -> nhả khóa -> DSB, SEV
```

Tham khảo thêm: CAS và bẫy ABA (slide 86), FreeRTOS SMP (slide 89), ngắt GIC (slide 90), bế tắc (slide 91)

<!-- RMB
Đang giữ spinlock: không ngủ, không chờ I/O.
Luôn lấy nhiều khóa theo một thứ tự toàn cục.
Cortex-M0/M0+ không có LDREX/STREX.
-->

---

## 8. Lập lịch đa lõi (slide/trang 95–110)

- Khái niệm lập lịch đa lõi: quyết định chạy tác vụ nào, khi nào và ở lõi nào; bài toán tối ưu là NP-khó (slide 95) | CRITICAL | > phần lớn hệ an toàn chọn phân vùng (slide 100)
- Phân loại / Thành phần:
  - Toàn cục: một hàng đợi chung, được di chuyển tác vụ (slide 100)
  - Phân vùng: mỗi lõi một hàng đợi, dùng lại RM/EDF/RTA (slide 100, 104)
  - Ái lực và gang scheduling (slide 98–99)
- So sánh: toàn cục cân bằng tải tốt nhưng gặp hiệu ứng Dhall; phân vùng dễ phân tích nhưng có thể lãng phí (slide 100–102)
- | FORMULAR | > `U_i = C_i/T_i; B_EDF = 1; B_RM = n(2^(1/n) − 1)` (slide 102)
- | FORMULAR | > `RTA: R_i = C_i + Σ_hp ceil(R_i/T_j)·C_j` (slide 104, dạng tổng quát của Chương 6)

```ascii
Tính U -> sắp giảm dần (FFD) -> đặt vào lõi đầu còn vừa -> kiểm tra từng lõi (RTA)
```

Tham khảo thêm: First-Fit EDF/RM (slide 103), lập lịch Hu (slide 105), tránh bất thường (slide 109)

<!-- RMB
Bất thường Richard: giảm thời gian chạy, thêm lõi hoặc bỏ ràng buộc
đều có thể làm tổng thời gian TĂNG (slide 106-108).
-->

---

## 9. SoC dị thể và Zynq-7000 (slide/trang 111–119)

- Khái niệm SoC: CPU, bộ tăng tốc, bộ nhớ, ngoại vi và kết nối trên một chip (slide 111) | CRITICAL | > việc song song đều, tốc độ cao, cần tất định đưa vào PL; điều khiển và giao thức ở PS (slide 116)
- Phân loại / Thành phần:
  - PS: 2 × Cortex-A9, L1 32 + 32 KB, L2 512 KB, OCM 256 KB, SCU, GIC (slide 113–114)
  - PL: FPGA, nối với PS qua các cổng AXI (slide 112, 115)
- So sánh: cổng HP băng thông lớn, không đồng nhất cache; cổng ACP đồng nhất nhưng băng thông thấp hơn (slide 115)
- | FORMULAR | > `Băng thông HP = 8 byte × 150 MHz = 1,2 GB/s mỗi cổng, mỗi chiều` (slide 115)

```ascii
Camera -> PL (lọc) -> HP -> DDR
Lõi 1 (RTOS, PID) <-> AXI-Lite + ngắt <-> PL (PWM, encoder)
Lõi 0 (Linux) <-> OCM + RPMsg <-> Lõi 1
```

Tham khảo thêm: ví dụ robot (slide 117), SoC khác (slide 118), 6 câu hỏi phân tích SoC (slide 119)

<!-- RMB
Phân tích SoC: lõi -> bộ nhớ -> kết nối -> ngắt/đồng bộ -> phần mềm -> thời gian thực.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Vì sao hai lõi chậm có thể tốt hơn một lõi nhanh, và khi nào không? (slide 7, 122)
- [ ] 85% song song hóa được: cần bao nhiêu lõi để tăng tốc 4 lần, có đạt 8 lần không? (slide 122)
- [ ] Lần theo MESI: P0 đọc X, P0 ghi X, P1 đọc X, P1 ghi X (slide 122)
- [ ] Viết spinlock bằng LDREX/STREX và giải thích DMB trước khi nhả khóa (slide 83, 122)
- [ ] Phân vùng FFD với EDF cho U = 0,7; 0,6; 0,4; 0,3; 0,3; 0,2 (slide 122)
- [ ] Phanh ô tô 4 lõi: chọn toàn cục hay phân vùng, vì sao? (slide 122)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 122, câu 2: gợi ý ghi n = 6,8 (7 lõi), nhưng 0,15 + 0,85/n = 0,25 cho n = 8,5, tức cần 9 lõi
- [ ] Slide 92, bài 1: đáp án 600 giao dịch trong 10 µs, nhưng một bus với 50 ns/giao dịch chỉ chứa tối đa 200
- [ ] Slide 120, bài 2: thiếu đáp án cho Global EDF; theo kiểm tra GFB (ngoài slide), U = 1,5 ≤ 2 − 0,5 nên đảm bảo nếu D = T
