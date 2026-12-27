---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Thiết kế hệ thống nhúng (CE224) — Chương 6: Hệ điều hành

Trước: [[C5-N]] · Tiếp theo: [[C7-N]] · PDF: [C6.pdf](../pdf/C6.pdf)

## Mục tiêu của Chương 6

- Phân biệt các kiến trúc phần mềm nhúng: super loop, foreground/background, RTOS, OS đa dụng.
- Mô tả các thành phần của kernel RTOS: tác vụ, TCB, trạng thái, chuyển ngữ cảnh.
- Lập lịch tác vụ tuần hoàn bằng RM và EDF, kiểm tra tính khả thi, vẽ Gantt chart.
- Nhận diện và xử lý đảo ngược ưu tiên. Thiết kế phần mềm với FreeRTOS.

---

## Tiết 1: Vai trò và phân loại OS nhúng

### 1.1. Bốn kiến trúc phần mềm nhúng

| Kiến trúc | Cách chạy | Phù hợp |
| --- | --- | --- |
| Super loop (bare-metal) | Một vòng lặp vô hạn gọi lần lượt các hàm | Thiết bị rất đơn giản |
| Foreground / background | ISR xử lý sự kiện gấp, vòng lặp chính làm phần còn lại | Đa số firmware vi điều khiển nhỏ |
| RTOS | Nhiều tác vụ có ưu tiên, kernel lập lịch chiếm quyền | Nhiều việc với yêu cầu thời gian khác nhau |
| OS đa dụng (Linux) | Tiến trình, bộ nhớ ảo, driver, hệ tệp, mạng | Thiết bị có giao diện, mạng phức tạp |

**Giới hạn của Super loop:**

- Thời gian đáp ứng một sự kiện có thể bằng cả một vòng lặp (ví dụ: nhấn phím ngay sau khi qua hàm `đọc phím` phải chờ hết vòng gồm đo cảm biến, cập nhật LCD, gửi UART mới được xử lý).
- Một hàm chạy lâu (cập nhật LCD) làm chậm mọi việc khác.
- Thêm chức năng làm thời gian vòng lặp thay đổi, phải kiểm tra lại toàn bộ.

**Foreground / Background (mẫu ISR ghi nhận, main xử lý):**

- ISR (foreground) ngắn, đáp ứng ngay sự kiện gấp, đọc dữ liệu và đặt cờ (`volatile flag`) hoặc đẩy vào bộ đệm vòng (`ring buffer`).
- Vòng lặp chính (background) kiểm tra cờ và xử lý phần việc nặng (in log, điều khiển).
- Giúp độ trễ ngắt thấp, ít lỗi tương tranh; đủ cho đa số firmware nhỏ nhưng khó mở rộng khi có nhiều việc nặng với thời hạn khác nhau.

### 1.2. Đa nhiệm trên một lõi và cái giá phải trả

Hệ điều hành chia CPU cho nhiều tác vụ luân phiên rất nhanh trên một lõi, tạo cảm giác chạy song song.

Mỗi tác vụ được viết như một chương trình tuần tự riêng; bộ lập lịch quyết định tác vụ nào chạy và khi nào.

**Cái giá của đa nhiệm:**

- Mỗi lần chuyển tác vụ tốn thời gian (chuyển ngữ cảnh) và làm nguội cache.
- Mỗi tác vụ cần stack riêng gây tốn RAM.
- Tài nguyên dùng chung cần đồng bộ, dễ sinh race condition và deadlock.
- Thứ tự xen kẽ thay đổi theo thời điểm nên khó kiểm thử và khó tái hiện lỗi.

### 1.3. Phân lớp kiến trúc phần mềm

Từ dưới lên trên:

1. **Phần cứng:** CPU, bộ nhớ, ngoại vi.
2. **BSP / HAL:** driver, khởi động (che giấu chi tiết phần cứng, dễ chuyển sang bo mạch khác).
3. **Kernel:** lập lịch, đồng bộ, timer, bộ nhớ.
4. **Middleware:** TCP/IP, hệ tệp, USB, Bluetooth stack.
5. **Ứng dụng:** các tác vụ.

### 1.4. Bốn dòng hệ điều hành nhúng

| Dòng OS | Đặc trưng | Ví dụ |
| --- | --- | --- |
| Nhúng đa dụng | Đủ dịch vụ như OS máy tính, cần MMU, bộ nhớ cỡ MB trở lên | Embedded Linux (Yocto, Buildroot), Android, Windows IoT |
| Nút cảm biến | Rất nhỏ (vài KB), hướng sự kiện, tiết kiệm năng lượng (ngủ sâu phần lớn thời gian) | TinyOS (nesC), Contiki (protothread), RIOT |
| Thẻ thông minh | Không có nguồn/clock riêng (nhận từ đầu đọc), chịu mất nguồn đột ngột, trọng tâm bảo mật và cô lập applet | JavaCard, MULTOS, BasicCard |
| Thời gian thực (RTOS) | Đáp ứng có thời hạn, tất định, ưu tiên chiếm quyền | FreeRTOS, Zephyr, VxWorks, QNX |

- **Nhúng đa dụng:** dùng trong router, TV thông minh, máy POS, gateway IoT. Phần mềm thường cố định trong flash, có thể rút gọn dịch vụ không dùng. Bốn nhân tố thiết kế: chức năng, năng lượng, giá thành, khả năng tương thích. Thời gian đáp ứng trung bình tốt nhưng không bảo đảm cận trên chặt.
- **Nút cảm biến:** nhiều nút (MCU + radio + pin) thu thập dữ liệu, định tuyến về gateway rồi lên máy chủ/đám mây. Thức dậy khi có ngắt (timer, radio, cảm biến), xử lý xong lại ngủ; cập nhật qua mạng.
- **Thẻ thông minh:** chip gồm CPU, ROM (OS), EEPROM (dữ liệu), RAM nhỏ, khối mã hóa (crypto engine). Giao tiếp với đầu đọc qua VCC, CLK, RST, I/O. Chống tấn công vật lý và kênh kề (đo công suất, thời gian).
- **RTOS:** tính đúng phụ thuộc cả kết quả lẫn thời điểm có kết quả. Không cốt nhanh mà cốt **tất định** (thời gian đáp ứng có cận trên biết trước).

### 1.5. Thời gian thực cứng, vững và mềm

- **Cứng (hard):** trễ hạn là lỗi, có thể gây thảm họa (túi khí, phanh ABS, điều khiển bay, động cơ ô tô, máy tạo nhịp tim, cruise control).
- **Vững (firm):** kết quả trễ hạn vô giá trị nhưng không gây hại.
- **Mềm (soft):** trễ hạn làm giảm chất lượng (giao diện người dùng, phát video qua Internet, mô phỏng máy tính).

> **Tất định quan trọng hơn nhanh:** RTOS có độ trễ trung bình có thể chậm hơn nhưng phân bố hẹp và có cận trên; OS đa dụng trung bình nhanh nhưng có "đuôi dài" (thỉnh thoảng rất chậm). Hệ thời gian thực cứng thiết kế theo trường hợp xấu nhất.

**Linux và thời gian thực:**

- `PREEMPT_RT`: biến hầu hết kernel Linux thành có thể chiếm quyền (đã vào nhánh chính từ Linux 6.12 năm 2024).
- Nhân kép (Xenomai, RTAI): một nhân thời gian thực nhỏ chạy bên dưới Linux.
- Đa xử lý bất đối xứng (AMP): Linux trên lõi Cortex-A, RTOS trên lõi Cortex-M trong cùng chip.

### 1.6. Độ trễ, Tick hệ thống và Kiến trúc nhân

- **Độ trễ đáp ứng** = Độ trễ ngắt + Thời gian ISR + Độ trễ lập lịch (chọn tác vụ + chuyển ngữ cảnh).
- Độ trễ ngắt: từ lúc có sự kiện tới lúc ISR bắt đầu (kéo dài nếu ngắt đang bị cấm).
- RTOS phải công bố và bảo đảm cận trên của từng phần.

- **Tick hệ thống (jiffy):** timer phần cứng (như PIT) đếm lùi về 0, yêu cầu ngắt định kỳ (ví dụ 1 ms) rồi tự nạp lại. Dùng để đếm thời gian, delay, timeout, chia thời gian. Tick nhanh cho độ phân giải tốt nhưng tốn CPU; tick chậm tiết kiệm nhưng thô.
- **Nhân nguyên khối (monolithic) và Vi nhân (microkernel):**

| Tiêu chí | Nhân nguyên khối (monolithic) | Vi nhân (microkernel) |
| --- | --- | --- |
| Trong kernel | Lập lịch, driver, hệ tệp, mạng | Chỉ lập lịch, IPC, bộ nhớ tối thiểu |
| Driver, hệ tệp | Chạy trong kernel | Chạy như tiến trình riêng |
| Ưu điểm | Nhanh, gọi hàm trực tiếp | Lỗi driver không làm sập kernel, tăng độ tin cậy và an ninh |
| Nhược điểm | Lỗi một driver sập cả hệ thống | Tốn chi phí truyền thông điệp |
| Ví dụ | Linux, VxWorks (cổ điển) | QNX Neutrino, seL4 |

- **Chuẩn API:** POSIX (pthreads, semaphore, message queue), OSEK/VDX và AUTOSAR OS (ô tô), µITRON (Nhật Bản), CMSIS-RTOS (lớp API chung cho Cortex-M).

### 1.7. Bộ nhớ, Khởi động và Cập nhật OTA trong RTOS

- **Bộ nhớ:** ưu tiên cấp phát tĩnh lúc khởi động (tác vụ, stack, hàng đợi cố định). Dùng vùng nhớ khối cố định (memory pool) thay cho `malloc` để thời gian xác định và không phân mảnh. Mỗi tác vụ có một stack riêng (mọc xuống khi gọi lồng nhau, đệ quy, ngắt lồng nhau); phải ước lượng đủ và kiểm tra tràn stack.
- **Bảo vệ bộ nhớ (MPU):** không có MMU thì các tác vụ dùng chung không gian địa chỉ. MPU giúp kernel cấu hình vùng nhớ được phép cho từng tác vụ khi chuyển ngữ cảnh (truy cập trái phép sẽ gây ngoại lệ và kết thúc tác vụ). Hệ an toàn cao tách miền (partitioning) về bộ nhớ và thời gian.
- **Khởi động hệ thống có RTOS:** Reset/startup (`.data`/`.bss`) -> Khởi tạo phần cứng (clock, GPIO) -> Tạo tác vụ, hàng đợi, mutex -> Khởi động bộ lập lịch (`vTaskStartScheduler`) -> Tác vụ ưu tiên cao nhất chạy (`main()` không bao giờ chạy tiếp).
- **Bootloader, OTA và Watchdog:** Bootloader kiểm tra, chọn và nạp ảnh phần mềm. OTA tải ảnh mới vào flash dự phòng, kiểm tra chữ ký số; dùng cơ chế A/B để rollback nếu bản mới lỗi. Watchdog đếm lùi, nếu phần mềm treo không kick thì về 0 và tự reset.

### 1.8. Bài tập Tiết 1: Chọn kiến trúc phần mềm

- Đồng hồ đo nhịp tim: đọc cảm biến, hiển thị, Bluetooth, chạy pin 7 ngày.
- Máy giặt: điều khiển motor, van nước, cảm biến mực nước, bảng phím, màn hình.
- Bộ điều khiển phanh ABS: đọc cảm biến bánh xe và điều khiển van mỗi 1 ms.
- Gateway IoT: Wi-Fi, Ethernet, giao diện web, cập nhật phần mềm từ xa.

---

## Tiết 2: Kernel RTOS và tác vụ

### 2.1. Đặc điểm và Sáu thành phần của Kernel RTOS

- **Đặc điểm cốt lõi:** kích thước nhỏ (vài KB, chạy trực tiếp từ flash), hướng ngắt (không polling), chiếm quyền theo ưu tiên, thời gian mọi dịch vụ kernel có cận trên.
- **Gọi dịch vụ kernel:** OS đa dụng gọi qua ngắt mềm (system call) chuyển chế độ đặc quyền; RTOS nhỏ gọi API như hàm C thông thường (nhanh, đơn giản nhưng không bảo vệ giữa ứng dụng và kernel; RTOS có MPU dùng lệnh `SVC` cho tác vụ không đặc quyền).
- **Cấu trúc cơ bản:** Tác vụ người dùng gọi dịch vụ kernel; kernel gồm Bộ lập lịch, Xử lý ngắt, Đồng bộ/IPC, Timer; phần cứng gửi ngắt lên kernel và kernel điều khiển phần cứng qua driver.

| Thành phần kernel | Chức năng |
| --- | --- |
| Quản lý tác vụ | Tạo, xóa, lập lịch, chuyển ngữ cảnh |
| Truyền thông & đồng bộ | Mutex, semaphore, hàng đợi, cờ sự kiện |
| Quản lý bộ nhớ | Cấp phát tĩnh/vùng nhớ cố định, stack mỗi tác vụ |
| Ngắt & sự kiện | Nối ISR với tác vụ, ngắt lồng nhau |
| Quản lý I/O | Giao diện driver thống nhất |
| Timer | Tick hệ thống, delay, timeout, timer phần mềm |

### 2.2. Yêu cầu đối với RTOS và Ba hướng xử lý quá tải

- **Ba yêu cầu chính:**

1. Đa nhiệm, ưu tiên, lập lịch (chiếm quyền theo ưu tiên).
2. Đồng bộ và thời gian (mọi thao tác chờ nên có timeout để tránh treo vĩnh viễn).
3. Tính tất định (cấu trúc dữ liệu $O(1)$ như danh sách ready theo ưu tiên).

- **Ba hướng xử lý quá tải:**

| Hướng tiếp cận | Ý tưởng | Ví dụ |
| --- | --- | --- |
| Kiểm soát thu nhận (admission control) | Chỉ nhận tác vụ mới nếu phân tích cho thấy mọi hạn chót vẫn giữ được | Kiểm tra cận RM trước khi tạo tác vụ |
| Đặt trước tài nguyên (resource reservation) | Mỗi tác vụ được bảo đảm một phần CPU, bộ nhớ, băng thông | Tác vụ A: 2 ms mỗi 10 ms |
| Phản chiếu (reflection) | OS dùng siêu dữ liệu về tác vụ để điều chỉnh lúc chạy | Giảm chất lượng video khi quá tải |

- **Ví dụ kiểm soát thu nhận:** Hệ có 2 tác vụ, hiệu suất $\mu = 0,6$. Tác vụ mới cần $e = 2\text{ ms}$, $p = 10\text{ ms}$. Hiệu suất mới $\mu_{\text{mới}} = 0,6 + 0,2 = 0,8 > 3(2^{1/3} - 1) \approx 0,78$ -> không thỏa cận RM, kernel từ chối hoặc yêu cầu phân tích chính xác hơn.

### 2.3. Tác vụ và Trạng thái của tác vụ

- Tác vụ là một hàm thường chạy vòng lặp vô hạn, có stack riêng, mức ưu tiên và TCB riêng. Có hai dạng: tuần hoàn và hướng sự kiện.
- Ví dụ tác vụ tuần hoàn trong FreeRTOS (`vTaskDelayUntil` giữ chu kỳ đều, không bị trôi theo thời gian chạy thân vòng lặp):

```c
void vSensorTask(void *p) {
    TickType_t t = xTaskGetTickCount();
    for (;;) {
        read_sensor();
        vTaskDelayUntil(&t, pdMS_TO_TICKS(10));
    }
}

```

**Các trạng thái:**

- **Mới tạo -> Ready (Sẵn sàng):** có đủ mọi thứ, chỉ thiếu CPU.
- **Ready -> Running (Đang chạy):** được bộ lập lịch chọn.
- **Running -> Ready:** bị chiếm quyền / hết lượt.
- **Running -> Blocked (Chờ):** đợi sự kiện, mutex, delay. Tác vụ Blocked không tốn CPU (một hệ khỏe có phần lớn tác vụ ở trạng thái Blocked).
- **Blocked -> Ready:** sự kiện đã xảy ra hoặc hết timeout.
- **Suspended (FreeRTOS):** bị tạm dừng bằng lệnh, không tham gia lập lịch tới khi được Resume; khác Blocked là không có timeout và không tự thức dậy theo sự kiện.
- **Running -> Kết thúc:** trả về / xóa tác vụ (giải phóng TCB và stack nếu cấp phát động).

### 2.4. TCB, Danh sách Ready và Chuyển ngữ cảnh

- **Khối điều khiển tác vụ (TCB/PCB):** lưu định danh/tên, trạng thái, ưu tiên (gốc và hiện tại do kế thừa), con trỏ stack đã lưu, thông tin lập lịch (hạn chót, chu kỳ, thời điểm thức dậy), liên kết danh sách (ready/blocked), thông tin bộ nhớ (đáy stack, kích thước, vùng MPU).
- **Danh sách sẵn sàng (Ready) theo ưu tiên:** kernel giữ một danh sách Ready cho mỗi mức ưu tiên; chọn tác vụ đầu danh sách của mức cao nhất khác rỗng bằng bitmap và lệnh đếm số 0 đứng đầu (`CLZ`) trong thời gian cố định $O(1)$.
- **Bộ điều phối (Dispatcher) và Chuyển ngữ cảnh:**
- Bộ lập lịch quyết định tác vụ nào chạy; bộ điều phối thực hiện lưu ngữ cảnh tác vụ cũ vào TCB và nạp ngữ cảnh tác vụ mới.
- Được gọi khi: có ngắt timer (tick), ngắt I/O đánh thức tác vụ ưu tiên cao hơn, tác vụ gọi dịch vụ OS (delay, gửi/nhận queue), hoặc lấy/nhả mutex, kiểm tra semaphore.

**Chuyển ngữ cảnh trên ARM Cortex-M:**

1. SysTick hoặc API đặt cờ `PendSV` (ưu tiên thấp nhất, chỉ chạy khi mọi ISR khác đã xong).
2. Phần cứng tự cất 8 thanh ghi (`R0–R3, R12, LR, PC, xPSR`) lên stack của tác vụ.
3. `PendSV` cất `R4–R11` và lưu `PSP` vào TCB.
4. Chọn TCB mới, nạp `R4–R11` và `PSP`.
5. Trở về ngắt: phần cứng tự nạp phần còn lại.

**Chi phí:** vài trăm chu kỳ trên Cortex-M (vài $\mu\text{s}$), cộng chi phí ẩn do nguội cache và bộ dự đoán nhánh.

### 2.5. Chiếm quyền, Hợp tác, Round-Robin và Tickless

- **Chiếm quyền (preemptive):** tác vụ ưu tiên cao sẵn sàng là chạy ngay, ngắt tác vụ đang chạy.
- **Hợp tác (cooperative):** tác vụ đang chạy tự nhường CPU (`yield`) mới đổi; đơn giản, ít lỗi tương tranh nhưng một tác vụ dài làm trễ mọi tác vụ khác.
- **Cùng ưu tiên (time slicing / round-robin):** các tác vụ cùng mức ưu tiên luân phiên mỗi tick (FreeRTOS bật bằng `configUSE_TIME_SLICING`).
- **Tác vụ Idle và chế độ Tickless:** Idle có ưu tiên thấp nhất, đưa CPU vào chế độ ngủ (`WFI`). Chế độ tickless tắt tick khi idle và hẹn timer đánh thức đúng lúc tác vụ kế tiếp cần chạy để tiết kiệm pin.

### 2.6. Đồng bộ hóa trong RTOS

Khi nhiều tác vụ dùng chung tài nguyên (biến toàn cục, UART, SPI, flash) và bị chiếm quyền giữa chừng, thao tác xen kẽ gây race condition (ví dụ hai chuỗi in UART bị trộn lẫn thành dữ liệu rác).

| Cơ chế | Dùng để | Lưu ý |
| --- | --- | --- |
| Mutex | Bảo vệ tài nguyên dùng chung | Có chủ sở hữu, có kế thừa ưu tiên, không dùng trong ISR |
| Semaphore nhị phân | Báo hiệu: ISR đánh thức tác vụ | Không có chủ sở hữu |
| Semaphore đếm | Đếm sự kiện hoặc tài nguyên | Ví dụ: số bộ đệm trống |
| Hàng đợi (queue) | Truyền dữ liệu giữa tác vụ, ISR | Sao chép dữ liệu, có chặn khi đầy/rỗng |
| Cờ sự kiện | Chờ một hoặc nhiều sự kiện | Kết hợp AND / OR |

---

## Tiết 3: Lập lịch thời gian thực

### 3.1. Khái niệm, Phân loại và Mô hình tác vụ

- Một quyết định lập lịch gồm 3 phần: gán bộ xử lý (assignment), thứ tự (ordering), thời điểm (timing).

| Loại bộ lập lịch | Gán bộ xử lý | Thứ tự | Thời điểm |
| --- | --- | --- | --- |
| Tĩnh hoàn toàn | Thiết kế | Thiết kế | Thiết kế |
| Thứ tự tĩnh (off-line) | Thiết kế | Thiết kế | Lúc chạy |
| Gán tĩnh | Thiết kế | Lúc chạy | Lúc chạy |
| Động hoàn toàn (on-line) | Lúc chạy | Lúc chạy | Lúc chạy |

**Mô hình tác vụ:**

- **Tuần hoàn (periodic):** kích hoạt đều đặn mỗi chu kỳ $p$.
- **Rời rạc (sporadic):** không đều nhưng có khoảng cách tối thiểu giữa hai lần.
- **Không tuần hoàn (aperiodic):** kích hoạt bất kỳ lúc nào.

**Các mốc thời gian của tác vụ $i$:**

- $r_i$: thời điểm phát (release time).
- $s_i$: thời điểm bắt đầu (start time).
- $f_i$: thời điểm kết thúc (finish time).
- $d_i$: hạn chót (deadline).
- $e_i$: thời gian thực thi thực sự (execution time, không tính lúc bị chặn/chiếm quyền).
- $o_i = f_i - r_i$: thời gian đáp ứng (response time).

**Tiêu chí so sánh bộ lập lịch:**

- Khả thi (feasible): $f_i \le d_i$ với mọi $i$.
- Tối ưu theo khả thi: tìm được lịch khả thi nếu tồn tại.
- Hiệu suất sử dụng CPU: $\mu = \sum \frac{e_i}{p_i}$ (nếu $\mu > 1$ thì không lịch nào khả thi).
- Độ trễ tối đa: $L_{\max} = \max(f_i - d_i)$.
- Makespan: $\max f_i - \min r_i$.

### 3.2. Rate Monotonic (RM) và Phân tích thời gian đáp ứng (RTA)

- **Quy tắc RM:** ưu tiên cố định, chiếm quyền; **chu kỳ càng ngắn thì ưu tiên càng cao**.
- **Thời điểm tới hạn (critical instant):** thời gian đáp ứng của tác vụ ưu tiên thấp lớn nhất khi nó phát cùng lúc với các tác vụ ưu tiên cao ($t = 0$).
- **Định lý Liu–Layland:** với lập lịch chiếm quyền ưu tiên cố định cho các tác vụ tuần hoàn độc lập, nếu có cách gán ưu tiên nào cho lịch khả thi thì gán theo RM cũng cho lịch khả thi.
- **Cận hiệu suất RM (điều kiện đủ):**

$$\mu = \sum_{i=1}^{n} \frac{e_i}{p_i} \le n\left(2^{1/n} - 1\right)$$

- $n = 1$: $100\%$; $n = 2$: $82,8\%$; $n = 3$: $78,0\%$; $n \to \infty$: $\ln 2 \approx 69,3\%$.
- Vượt cận chưa chắc không khả thi, phải kiểm tra chính xác bằng vẽ Gantt chart hoặc RTA.
- **Phân tích thời gian đáp ứng (RTA — điều kiện cần và đủ cho ưu tiên cố định):**

$$R_i = e_i + \sum_{j \in hp(i)} \left\lceil \frac{R_i}{p_j} \right\rceil e_j$$

- Bắt đầu với $R_i = e_i$, lặp tới khi hội tụ (không đổi). Khả thi nếu $R_i \le d_i$ với mọi tác vụ.
- Ví dụ: $\tau_1(1, 4)$, $\tau_2(2, 6)$, $\tau_3(3, 12)$ có $\mu = 1/4 + 2/6 + 3/12 \approx 0,833 > 0,780$. Tính RTA cho $\tau_3$: $R_3 = 3 \to 6 \to 7 \to 9 \to 10 \to 10 \le 12$ nên lịch khả thi.

### 3.3. EDD, EDF và Ràng buộc thứ tự

- **EDD (thuật toán Jackson):** cho tập tác vụ không lặp, không ràng buộc thứ tự, cùng sẵn sàng -> chạy theo hạn chót tăng dần; cực tiểu hóa $L_{\max}$.
- **EDF (Earliest Deadline First — thuật toán Horn):** mở rộng EDD cho tác vụ đến bất kỳ lúc nào; tại mỗi thời điểm chạy tác vụ đã đến có hạn chót gần nhất (ưu tiên động). Với hạn chót bằng chu kỳ, khả thi khi và chỉ khi $\mu \le 1$.
- **Ràng buộc thứ tự:** có thể làm EDF mất tính tối ưu. Khắc phục bằng:
- **LDF (Lawler):** xếp lịch ngược từ cuối, chọn tác vụ có hạn chót muộn nhất trong các tác vụ không ai phụ thuộc.
- **$EDF^*$:** sửa hạn chót $d'_i = \min\left(d_i, \min(d'_j - e_j)\right)$ theo các tác vụ kế tiếp rồi chạy EDF.

| Tiêu chí | Rate Monotonic (RM) | Earliest Deadline First (EDF) |
| --- | --- | --- |
| Ưu tiên | Cố định, chu kỳ ngắn hơn ưu tiên cao | Động, hạn chót gần nhất ưu tiên cao |
| Tối ưu trong lớp | Lập lịch ưu tiên cố định | Lập lịch ưu tiên động |
| Hiệu suất bảo đảm | $\mu \le n(2^{1/n} - 1), \ge 69,3\%$ | $\mu \le 100\%$ (hạn chót = chu kỳ) |
| Hiện thực | Đơn giản, có sẵn trong mọi RTOS | Phức tạp hơn, ít RTOS hỗ trợ sẵn |
| Khi quá tải | Tác vụ ưu tiên thấp trễ trước | Khó dự đoán tác vụ nào trễ |

### 3.4. Phương pháp vẽ Gantt chart và Bài tập lập lịch

1. Gán ưu tiên (RM theo chu kỳ, EDF theo hạn chót hiện tại).
2. Đánh dấu thời điểm phát (mũi tên lên) và hạn chót (mũi tên xuống) tới bội chung nhỏ nhất của các chu kỳ.
3. Tại mỗi đơn vị thời gian, chạy tác vụ sẵn sàng có ưu tiên cao nhất.
4. Kiểm tra mọi lần chạy xong trước hạn chót, tính thời gian đáp ứng.

**Bài tập:** $\tau_1(e=1, p=4)$, $\tau_2(2, 5)$, $\tau_3(1, 10)$. Hạn chót bằng chu kỳ, cùng phát tại $t = 0$.

- a) Tính $\mu$ và so sánh với cận RM cho 3 tác vụ. Kết luận được gì?
- b) Vẽ Gantt chart RM và EDF từ $0$ tới $20$. Có tác vụ nào trễ hạn không?
- c) Tính thời gian đáp ứng xấu nhất của $\tau_3$ bằng RTA và đối chiếu với Gantt chart.

### 3.5. Đảo ngược ưu tiên (Priority Inversion)

- **Sự cố Mars Pathfinder (1997):** chạy RTOS VxWorks, bị reset liên tục do đảo ngược ưu tiên giữa tác vụ khí tượng (thấp), tác vụ bus (cao) và các tác vụ trung bình. Sửa từ Trái Đất bằng cách bật kế thừa ưu tiên cho mutex.
- **Cơ chế đảo ngược ưu tiên:** tác vụ 3 (thấp) lấy khóa; tác vụ 1 (cao) chiếm quyền, cố lấy khóa và bị chặn; tác vụ 2 (trung bình) chiếm quyền tác vụ 3 và chạy tùy ý -> tác vụ 1 bị chặn vô thời hạn bởi tác vụ 2 không liên quan.
- **Giao thức kế thừa ưu tiên (Priority Inheritance):** tác vụ giữ khóa thừa hưởng ưu tiên của tác vụ cao nhất đang chờ khóa đó (FreeRTOS: mutex có kế thừa ưu tiên, semaphore nhị phân thì không). Tuy nhiên vẫn có thể xảy ra **deadlock** nếu hai tác vụ lấy hai khóa `a` và `b` theo thứ tự ngược nhau.
- **Giao thức trần ưu tiên (Priority Ceiling):** mỗi khóa có trần ưu tiên bằng ưu tiên cao nhất của các tác vụ có thể lấy khóa đó. Tác vụ chỉ được lấy khóa nếu ưu tiên của nó cao hơn hẳn trần của mọi khóa đang bị tác vụ khác giữ -> ngăn được deadlock nhưng cần biết trước tác vụ nào dùng khóa nào.

---

## Tiết 4: RTOS thực tế và thiết kế phần mềm

### 4.1. Thị trường RTOS

| RTOS | Nguồn gốc / giấy phép | Đặc điểm nổi bật |
| --- | --- | --- |
| VxWorks | Wind River, thương mại | Hàng không, vũ trụ (Mars Pathfinder), hỗ trợ đa lõi, DO-178C |
| QNX Neutrino | BlackBerry QNX, thương mại | Vi nhân, tương thích POSIX, ô tô, y tế |
| FreeRTOS | Richard Barry, nay AWS; MIT | Rất nhỏ, phổ biến nhất với MCU, hơn 40 kiến trúc |
| Zephyr | Linux Foundation; Apache 2.0 | Cấu hình Kconfig/devicetree, nhiều driver, Bluetooth LE, mạng |
| µITRON / TOPPERS | Dự án TRON, Nhật Bản | Điện tử tiêu dùng Nhật, MCU 8/16/32-bit |
| AUTOSAR OS | Chuẩn ô tô (gốc OSEK) | Cấu hình tĩnh, ưu tiên cố định, OSEK PCP |

- Ngoài ra còn có LynxOS (hàng không, quốc phòng, tương thích POSIX), RT-Thread, NuttX, Eclipse ThreadX, và các hệ học thuật như Chimera, Maruti.

### 4.2. FreeRTOS

- **Lập lịch:** mặc định chiếm quyền theo ưu tiên cố định (hợp tác nếu `configUSE_PREEMPTION = 0`); luân phiên cùng ưu tiên theo tick (`time slicing`); số lớn hơn là ưu tiên cao hơn (`configMAX_PRIORITIES`); không có EDF sẵn (dùng RM để gán ưu tiên).
- **Tạo tác vụ và khởi động bộ lập lịch:**

```c
xTaskCreate(vSensorTask, "sensor", 256, NULL, 3, NULL);
xTaskCreate(vUiTask, "ui", 512, NULL, 1, NULL);
vTaskStartScheduler();

```

- **Truyền thông và đồng bộ:** hàng đợi (queue), semaphore nhị phân/đếm, mutex/mutex đệ quy (có kế thừa ưu tiên), task notification (nhẹ và nhanh nhất để báo hiệu tới một tác vụ cụ thể), event group, stream buffer, message buffer.

```c
xQueueSend(q, &temp, 0);
if (xQueueReceive(q, &val, pdMS_TO_TICKS(100)) == pdPASS) {
    log_value(val);
}

```

- **Timer phần mềm & Tickless:** callback của timer phần mềm chạy trong tác vụ dịch vụ timer nên phải ngắn và không được chặn. Bật `configUSE_TICKLESS_IDLE` để tiết kiệm pin.
- **Gỡ lỗi:** `configCHECK_FOR_STACK_OVERFLOW` (hook kiểm tra tràn stack), `uxTaskGetStackHighWaterMark` (đo lượng stack chưa dùng), thống kê thời gian chạy từng tác vụ, ghi vết bằng Tracealyzer.
- **Ngắt và mẫu xử lý ngắt trì hoãn (Deferred Interrupt Handling):**
- Trong ISR chỉ dùng hàm có hậu tố `FromISR` (không chặn). Ngắt có ưu tiên cao hơn `configMAX_SYSCALL_INTERRUPT_PRIORITY` không được gọi API kernel.
- ISR ngắn đọc dữ liệu rồi give semaphore / gửi notification; kernel chuyển ngay sang tác vụ ưu tiên cao để xử lý phần nặng:

```c
BaseType_t w = pdFALSE;
xSemaphoreGiveFromISR(xRxSem, &w);
portYIELD_FROM_ISR(w);

```

### 4.3. Thiết kế phần mềm và An toàn với RTOS

**Quy tắc thiết kế an toàn:**

- ISR thật ngắn, chuyển việc nặng cho tác vụ.
- Hạn chế biến toàn cục dùng chung, ưu tiên truyền thông điệp.
- Mọi thao tác chờ đều có timeout; không vòng chờ bận trong tác vụ ưu tiên cao.
- Gán ưu tiên theo RM, kiểm tra khả thi, đo thời gian chạy thật.
- Lấy nhiều khóa luôn theo cùng một thứ tự để tránh deadlock.

**Chia hệ thống thành tác vụ:** tách theo chu kỳ hoặc nguồn sự kiện; gộp các việc cùng chu kỳ/mức quan trọng; một tác vụ sở hữu mỗi ngoại vi dùng chung (UART, SPI) nhận yêu cầu qua queue.

**Ví dụ bộ điều khiển động cơ** ($\mu = 0,3 + 0,1 + 0,1 + 0,1 + 0,05 = 0,65 \le 0,743$ với $n=5$ nên chắc chắn khả thi):

| Tác vụ | Chu kỳ / hạn | WCET | Ưu tiên (RM) |
| --- | --- | --- | --- |
| Điều khiển động cơ | 1 ms | 0,3 ms | Cao nhất |
| Đọc cảm biến | 10 ms | 1 ms | Cao |
| Giao tiếp CAN | 20 ms | 2 ms | Trung bình |
| Giao diện LCD | 100 ms | 10 ms | Thấp |
| Ghi log | 1000 ms | 50 ms | Thấp nhất |

- **Định kích thước stack:** ước lượng từ call graph cộng ngữ cảnh ngắt/chuyển tác vụ, đo bằng tô màu stack + high water mark, cộng biên an toàn 20–30% (chú ý `printf` và hàm định dạng chuỗi tốn rất nhiều stack).
- **Watchdog trong RTOS:** không kick từ ISR timer hay một tác vụ bất kỳ; mỗi tác vụ quan trọng báo "còn sống" định kỳ cho một tác vụ giám sát kiểm tra đủ rồi mới kick.
- **An toàn chức năng:** các chuẩn IEC 61508 (chung), ISO 26262 (ô tô), DO-178C (hàng không), IEC 62304 (y tế); các RTOS chứng nhận như SAFERTOS, VxWorks Cert, QNX OS for Safety.
- **Các lỗi thường gặp:** tràn stack; gọi API thường (không `FromISR`) trong ISR hoặc gọi API từ ngắt ưu tiên quá cao; vòng chờ bận ở tác vụ ưu tiên cao; dùng semaphore thay mutex cho tài nguyên dùng chung; lấy khóa khác thứ tự gây deadlock.

---

## Định hướng ôn tập và Liên hệ bài thi cuối kỳ

**Dạng bài thi:** cho tập tác vụ $(e, p)$, yêu cầu lập lịch RM hoặc EDF và vẽ Gantt chart từ $t = 0$ tới bội chung nhỏ nhất của chu kỳ, tính $\mu$, so cận, ghi rõ thời điểm chiếm quyền và thời gian đáp ứng từng lần chạy; có thể kèm câu hỏi đảo ngược ưu tiên với mutex.

**Trọng tâm ôn tập:**

- Bốn kiến trúc phần mềm, bốn dòng OS nhúng, cứng/vững/mềm, độ trễ ngắt và lập lịch.
- Trạng thái tác vụ, TCB, chuyển ngữ cảnh, `PendSV`, chiếm quyền và hợp tác, round-robin.
- Mốc thời gian $r, s, f, e, d, o$, RM, cận Liu–Layland, RTA, EDD, EDF, $EDF^*$, vẽ Gantt chart.
- Đảo ngược ưu tiên, kế thừa ưu tiên, trần ưu tiên, mẫu xử lý ngắt trì hoãn trong FreeRTOS.
- Bài tập tham khảo: *Lee & Seshia, Introduction to Embedded Systems*, Chương 12 (bài 1–4).
