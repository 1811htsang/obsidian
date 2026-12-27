---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 4 - Bus, Bộ nhớ, I/O, Ngắt & Gỡ lỗi (C4.pdf)

> Trước: [[ce224/note/C3-N]] · Tiếp theo: [[ce224/note/C5-N]] · PDF: [C4.pdf](../pdf/C4.pdf)
> Liên quan: [[ce224/note/C2-N]] (bus, Memory-mapped I/O, ngắt và gỡ lỗi đã tóm tắt ở C2)

**Môn học:** CE224 - Thiết kế Hệ thống Nhúng  
**Tài liệu tham khảo chính:** *Lee & Seshia, Introduction to Embedded Systems*

---

## 1. Hệ thống Bus (System Bus)

### 1.1. Khái niệm & Phân loại kết nối

- **System Bus:** Gồm 3 nhóm dây dùng chung kết nối CPU, Bộ nhớ và Ngoại vi. Tại mỗi thời điểm, chỉ **một** thiết bị được phát lên bus.
  - **Address Bus (Bus địa chỉ):** **Một chiều** (từ Bus Master như CPU/DMA tới bộ nhớ/ngoại vi). Dùng để chọn ô nhớ hoặc thanh ghi ngoại vi.
  - **Data Bus (Bus dữ liệu):** **Hai chiều**. Khi đọc, bộ nhớ/ngoại vi lái dây; khi ghi, CPU lái dây.
  - **Control Bus (Bus điều khiển):** Gồm các tín hiệu điều phối giao dịch: `RD/WR` (chiều đọc/ghi), `READY/WAIT` (xin thêm chu kỳ chờ), `IRQ` (yêu cầu ngắt), `BUSREQ/BUSGRANT` (xin/cấp quyền làm chủ bus), `CLK` (nhịp đồng hồ).
- **So sánh kết nối:**
  - **Bus dùng chung:** Ít dây, dễ mở rộng, nhưng phải chia sẻ băng thông và cần phân xử (arbitration).
  - **Điểm-điểm (Point-to-point):** Không tranh chấp, tốc độ cao (xu hướng hiện nay như PCIe, USB qua hub), nhưng tốn nhiều dây và chân nếu nối trực tiếp nhiều cặp.

### 1.2. Công thức & Đặc tính quan trọng

- **Không gian địa chỉ:** Với độ rộng $N$ bit địa chỉ, có thể phân biệt tối đa $2^N$ vị trí (byte).
  - *Ghi nhớ:* $2^{10} = 1\text{ K}$, $2^{20} = 1\text{ M}$, $2^{30} = 1\text{ G}$.
  - *Ví dụ:* 16-bit = 64 KB; 20-bit = 1 MB; 32-bit = 4 GB.
- **Băng thông Bus (lý thuyết):**
  $$\text{Băng thông} = \text{Số byte mỗi lần truyền} \times \text{Tần số truyền}$$
  *(Thực tế thấp hơn do mất thời gian cho chu kỳ địa chỉ, chu kỳ chờ, phân xử bus và làm tươi DRAM).*
- **Căn chỉnh dữ liệu (Alignment):** Bộ nhớ 32-bit lấy 1 word (4 byte) tại địa chỉ chia hết cho 4. Nếu dữ liệu (vd `int`) đặt lệch địa chỉ (vd `0x102`), CPU phải tốn **2 lần truy cập** (hoặc gây ngoại lệ).
- **Thứ tự byte (Endianness):** Ví dụ lưu `0x12345678` tại `0x100`:
  - **Little endian (ARM, x86):** Byte thấp `0x78` nằm ở địa chỉ thấp nhất (`0x100`).
  - **Big endian (PowerPC, giao thức mạng):** Byte cao `0x12` nằm ở địa chỉ thấp nhất (`0x100`).

### 1.3. Chu kỳ Bus & Giải mã địa chỉ

- **Đồng bộ vs Bất đồng bộ:**
  - **Đồng bộ:** Dùng chung tín hiệu `CLK`.
  - **Bất đồng bộ:** Không có clock chung, dùng cơ chế **bắt tay 4 pha** (`REQ` / `ACK`), tự thích ứng với tốc độ thiết bị.
- **Chu kỳ Đọc (Read Cycle):** (1) Đặt địa chỉ → (2) Bật `RD#` → (3) Thiết bị đưa dữ liệu lên bus (hoặc giữ `WAIT` nếu chậm) → (4) CPU chốt dữ liệu ở cạnh clock cuối, nhả `RD#`.
- **Chu kỳ Ghi (Write Cycle):** (1) Đặt địa chỉ → (2) CPU đặt dữ liệu lên bus → (3) Bật `WR` để thiết bị chốt → (4) Nhả `WR`.
- **Giải mã địa chỉ (Address Decoding):** Các bit địa chỉ cao đưa vào bộ giải mã để bật duy nhất 1 chân **Chọn chip (`CS`)**; các bit thấp đi tới mọi chip để chọn ô nhớ bên trong.
- **Memory-mapped I/O vs Port-mapped I/O:**
  - **Memory-mapped (ARM):** Thanh ghi ngoại vi dùng chung không gian địa chỉ với bộ nhớ (dùng lệnh `LDR/STR`, con trỏ C khai báo `volatile`).
  - **Port-mapped (x86):** Không gian I/O tách biệt, cần lệnh riêng (`IN/OUT`).

---

## 2. Công nghệ Bộ nhớ & Memory Map

### 2.1. Bộ nhớ bay hơi (Volatile)

| Tiêu chí | SRAM | DRAM |
| :--- | :--- | :--- |
| **Tốc độ** | Nhanh hơn | Chậm hơn |
| **Mật độ / Giá** | Diện tích lớn (đắt) | Nhỏ (mật độ cao, rẻ) |
| **Làm tươi (Refresh)** | Không cần | Bắt buộc định kỳ (vd mỗi 64 ms) |
| **Vị trí điển hình** | Trên chip (Cache, Scratchpad) | Ngoài chip (dung lượng lớn) |

*(Lưu ý: Thời gian truy cập DRAM không cố định nếu trùng lúc hệ thống đang làm tươi DRAM).*

### 2.2. Bộ nhớ không bay hơi (Non-volatile)

| Loại | Ghi / Xóa | Truy cập đọc | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **Mask ROM** | Cố định từ nhà máy | Ngẫu nhiên | Firmware sản xuất hàng loạt |
| **EEPROM** | Chậm, giới hạn số lần ghi | Ngẫu nhiên | Cấu hình, tham số |
| **Flash NOR** | Chậm, phải xóa theo khối | \| RMB \|> Ngẫu nhiên (như RAM) | Lưu mã chương trình |
| **Flash NAND** | Nhanh hơn NOR | Theo khối | Lưu trữ dữ liệu lớn |

- **Lưu ý với Flash:** Mỗi khối chỉ chịu được số lần xóa có hạn → Cần kỹ thuật **Wear leveling** để phân tán việc ghi đều các khối, tránh hỏng sớm.

### 2.3. Phân cấp & Kiến trúc bộ nhớ

- **Scratchpad vs Cache:** Đều là SRAM gần CPU. **Scratchpad** do phần mềm tự quản lý/chép dữ liệu (thời gian dự đoán được); **Cache** do phần cứng tự động (dễ dùng, nhưng hit/miss làm thời gian khó dự đoán).
- **Phân cấp (nhanh/đắt → chậm/rẻ):** Thanh ghi → SRAM (Cache/Scratchpad) → DRAM → Flash/Đĩa.
- **Bộ nhớ ảo (MMU + TLB):** Dịch địa chỉ logic sang vật lý. Thời gian truy cập chênh lệch rất lớn (lên tới >1000 lần khi bị *page fault*), nên vi điều khiển thời gian thực thường **không** dùng MMU.
- **Von Neumann vs Harvard:**
  - **Von Neumann:** Chung bộ nhớ, chung bus cho lệnh và dữ liệu (phải lấy lần lượt).
  - **Harvard:** Tách riêng bộ nhớ chương trình và dữ liệu, mỗi bên 1 bus → nạp đồng thời, tăng gấp đôi băng thông.
- **Memory Map (Ví dụ ARM Cortex-M3 / LM3S8962):**
  - `0x00000000`: Flash (mã chương trình).
  - `0x20000000`: SRAM (dữ liệu).
  - `0x40000000`: Thanh ghi ngoại vi (GPIO, UART, Timer, ADC).
  - `0x60000000`: DRAM.
  - `0xE0000000`: Private Peripheral Bus (NVIC, SysTick).
  - **Bit banding:** Ánh xạ mỗi bit thành một địa chỉ riêng, cho phép bật/tắt 1 bit chỉ bằng 1 lệnh ghi.

---

## 3. GIAO TIẾP I/O, PWM, DMA & MẠCH ĐIỆN GPIO

### 3.1. Điều chế độ rộng xung (PWM)

- Dùng mạch số thay đổi thời gian mức cao ($t_{\text{on}}$) trong một chu kỳ cố định ($T$).
- **Công thức:**
  - Duty cycle: $D = \frac{t_{\text{on}}}{T} \times 100\%$
  - Điện áp trung bình: $V_{\text{tb}} = D \times V_{\text{DD}}$
- **Cấu hình bộ đếm:** Số đếm chu kỳ = $f_{\text{clk}} / f_{\text{PWM}}$; Giá trị so sánh = $D \times \text{Số đếm chu kỳ}$.
- **Ứng dụng:** Điều khiển tải đáp ứng chậm (động cơ, LED, nhiệt). Có thể qua mạch lọc thông thấp RC để tạo DAC đơn giản.

### 3.2. Giao tiếp Nối tiếp (Serial) vs Song song (Parallel)

- **Hướng truyền:** *Simplex* (1 chiều), *Half-duplex* (2 chiều luân phiên), *Full-duplex* (2 chiều đồng thời).
- **Đồng bộ (SPI, I2C):** Master phát `SCLK`, lấy mẫu theo cạnh clock.
  - **SPI:** 4 dây (`SCLK`, `MOSI`, `MISO`, `SS` riêng cho từng slave), full-duplex, nhanh.
  - **I2C:** 2 dây (`SDA`, `SCL`), chọn slave bằng địa chỉ, dùng ngõ ra **open-drain** + điện trở kéo lên.
- **Bất đồng bộ (UART):** Không có dây clock, thống nhất trước tốc độ *baud*.
  - **Khung 8N1:** 1 Start bit (0) + 8 Data bit (gửi LSB `D0` trước) + 1 Stop bit (1) = **10 bit/byte** (hiệu suất 80%).
  - Sai lệch clock giữa 2 bên cộng dồn qua ~10 bit → nếu lệch quá vài % sẽ gây lỗi *framing error*.
  - **Polling vs Interrupt trên UART:** Polling làm CPU quay vòng chờ lãng phí (vd ở 57600 baud trên CPU 18 MHz mất ~2500 chu kỳ/byte).
- **Giới hạn của giao tiếp song song:** Bị **lệch thời gian (Skew)** giữa các dây khi tần số cao/dây dài, nhiễu xuyên âm (*crosstalk*), tốn chân và cáp cồng kềnh → Xu hướng chuyển sang nối tiếp (PATA→SATA, PCI→PCIe, IEEE-1284→USB).
- **MAC (Phân xử bus dùng chung):** Master/slave, Time-triggered (dự đoán được độ trễ, dùng cho hệ an toàn cao), Token ring, Bus arbiter, CSMA (va chạm → thử lại, độ trễ không cố định).

### 3.3. Truy cập bộ nhớ trực tiếp (DMA)

- Chuyển dữ liệu thẳng giữa ngoại vi và bộ nhớ không qua CPU.
- **Trình tự:** CPU cấu hình (nguồn, đích, số byte) → DMA xin bus (`BUSREQ`/`BUSGRANT`) → Truyền dữ liệu → Trả bus & phát ngắt báo hoàn tất.
- **2 chế độ:**
  - **Burst:** Giữ bus cho cả khối (truyền nhanh, nhưng chặn CPU lâu).
  - **Cycle stealing:** Chen từng chu kỳ (CPU chậm ít, nhưng truyền lâu hơn).

### 3.4. Chân GPIO & Kỹ thuật mạch điện

- **Thanh ghi:** `DIR` (chọn input/output), `DATA` (ghi/đọc mức logic).
- **Logic tích cực & LED:**
  - Tích cực cao: Ghi `1` sáng (chân cấp dòng).
  - Tích cực thấp: Ghi `0` sáng (chân hút dòng — thường được ưu tiên).
  - **Điện trở hạn dòng:** $R = \frac{V_{\text{DD}} - V_{\text{LED}}}{I_{\text{LED}}}$. Luôn kiểm tra giới hạn dòng mỗi chân (vd LM3S8962 tối đa 18 mA/chân).
- **Tải lớn & Tải cảm ứng:**
  - Dùng Transistor NPN / MOSFET để đóng cắt tải lớn (động cơ, rơ-le).
  - Bắt buộc mắc **diode bảo vệ** song song ngược với cuộn cảm/rơ-le để triệt tiêu xung áp ngược khi tắt.
- **Cách ly (Isolation):** Tách miền số và miền công suất (nguồn + GND riêng) bằng **Opto-isolator** (truyền được DC, chậm hơn) hoặc **Biến áp** (chỉ truyền xung biến thiên, nhanh, bền).
- **Ngõ vào & Chống nhiễu:**
  - **Schmitt trigger:** Có 2 ngưỡng ($V_{T+}$, $V_{T-}$) tạo vùng trễ, chống dao động do nhiễu.
  - **Nút nhấn:** Cần điện trở kéo lên/xuống (tránh chân trôi) và **chống dội** (mạch RC hoặc phần mềm chờ 10–20 ms).
- **Nhiều thiết bị chung 1 đường tín hiệu (tránh ngắn mạch):**
  - **Open collector / Open drain:** Chỉ kéo xuống thấp hoặc thả nổi; cần điện trở kéo lên (tạo mạch **Wired NOR**).
  - **Tristate:** 3 trạng thái (cao, thấp, trở kháng cao `high-Z`). Chỉ 1 thiết bị bật `EN = 1` tại một thời điểm.

---

## 4. NGẮT (INTERRUPT), QUẢN LÝ BỘ NHỚ & DEBUG

### 4.1. Cơ chế Ngắt

- **3 nguồn kích hoạt:** Ngắt phần cứng (`IRQ`), Ngắt phần mềm (lệnh/thanh ghi), Ngoại lệ (lỗi phần cứng, thường không quay lại).
- **Trình tự phục vụ:** Kiểm tra cho phép/ưu tiên → Cấm ngắt, lưu ngữ cảnh (`PC`, trạng thái...) lên stack (Cortex-M tự cất 8 thanh ghi: `xPSR`, `PC`, `LR`, `R12`, `R3–R0`) → Nhảy tới bảng vector → Chạy ISR → Khôi phục & quay lại.
- **Ngắt theo mức vs theo cạnh:**
  - *Theo mức:* Phải xóa nguồn ngắt trong ISR để tránh lặp vô tận.
  - *Theo cạnh:* Phần cứng chốt cạnh, 2 xung quá gần dễ bị mất.
- **Timer (PIT):** Dùng chế độ tự nạp lại để chu kỳ đều, không cộng dồn sai số trễ ISR.

### 4.2. Lỗi tương tranh & Nguyên tắc viết ISR

- **Tính nguyên tử (Atomicity):** ISR có thể chen vào **bất kỳ hai lệnh máy nào** của `main`. Ví dụ: trên CPU 8-bit, gán biến 16-bit tốn 2 lệnh ghi → nếu ISR chen giữa sẽ gây sai lệch dữ liệu (Race condition).
- **Từ khóa `volatile`:** Chỉ ngăn trình biên dịch tối ưu hóa biến, **KHÔNG** bảo đảm tính nguyên tử.
- **Phòng tránh:**
  - Khởi tạo biến chia sẻ trước khi bật ngắt.
  - Bảo vệ **đoạn găng (critical section)** bằng cách tạm cấm ngắt ngắn nhất có thể (`__disable_irq()` / `__enable_irq()`).
- **Nguyên tắc viết ISR:**
  - Giữ ISR thật ngắn (chỉ đọc dữ liệu, bật cờ `volatile`, hoặc đẩy vào ring buffer); việc nặng xử lý ở `main`.
  - **Không** dùng `printf`, chờ (delay), hay `malloc` trong ISR. Nhớ xóa cờ ngắt ngoại vi.
  - Đảm bảo thời gian chạy ISR < chu kỳ ngắt (nếu không `main` sẽ bị treo không bao giờ chạy).

### 4.3. Mô hình bộ nhớ C & Bảo vệ bộ nhớ

- **Bố cục:** `.text/.rodata` (Flash) | `.data/.bss` (biến toàn cục) | **Heap ↑** (`malloc/free`) | **Stack ↓** (biến cục bộ, tham số, ngữ cảnh ISR).
- **Rủi ro bộ nhớ:**
  - **Tràn stack:** Do gọi hàm sâu, đệ quy, ngắt lồng nhau → tránh đệ quy trong hệ nhúng.
  - **Trả về con trỏ tới biến cục bộ:** Lỗi kinh điển do vùng stack bị thu hồi sau khi hàm kết thúc.
  - **Heap:** Rò rỉ bộ nhớ & phân mảnh (tổng trống đủ nhưng không có khối liền kề) → Chuẩn MISRA C cấm `malloc/free`, thực tế chỉ cấp phát lúc khởi động.
- **MPU (Memory Protection Unit):** Kiểm tra quyền truy cập (R/W/X) từng vùng nhớ, sinh ngoại lệ khi truy cập trái phép. Khác MMU ở chỗ **không dịch địa chỉ**.

### 4.4. Kiểm thử (Testing), Gỡ lỗi (Debugging) & Watchdog

- **Tại sao debug hệ nhúng khó?** Triệu chứng tách rời nguyên nhân; lỗi xen kẽ hiếm gặp; **Heisenbug** (lỗi biến mất khi quan sát/chèn `printf`/breakpoint làm đổi thời gian); thế giới vật lý không dừng khi CPU dừng.
- **Thiết kế hướng kiểm thử (DFT):** Chừa sẵn LED trạng thái, cổng UART log, test point, đầu nối JTAG/SWD, tách driver khỏi logic ứng dụng, lưu mã lỗi vào bộ nhớ không bay hơi.
- **Phân loại lỗi:** Biên dịch, Thiết kế/thuật toán, Logic, Bộ nhớ (null pointer, tràn stack/mảng), Đồng thời (*race condition*, *deadlock* — chờ vòng tròn).
- **Quy trình debug chuẩn:** (1) Tái hiện lỗi (*reproduce*) → (2) Cô lập phạm vi → (3) Tìm nguyên nhân gốc & vá → (4) Kiểm thử hồi quy (*regression test*).
- **Công cụ:**
  - **Đo thời gian thực:** Bật/tắt chân GPIO đo bằng Oscilloscope, Logic Analyzer, hoặc bộ đếm DWT.
  - **Debug phần cứng:** IDE/GDB → Debug Probe (USB) → Cổng **JTAG / SWD** trên mạch.
- **Watchdog Timer:** Bộ đếm lùi độc lập, về 0 sẽ reset MCU nếu phần mềm treo.
  - *Lưu ý:* Phải làm mới (*kick*) watchdog ở **vòng lặp chính** sau khi kiểm tra các tác vụ — **KHÔNG** kick trong ISR timer.
