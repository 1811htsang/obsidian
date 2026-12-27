---
tags:
- ce224
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# CE224 - Chương 5: Thiết kế chương trình và phân tích

> Trước: [[ce224/note/C4-N]] · Tiếp theo: Chương 6 - Hệ điều hành nhúng và RTOS (chưa có note) · PDF: [C5.pdf](../pdf/C5.pdf)

Tài liệu ôn tập tổng hợp từ slide C5 (124 slide, 4 tiết). Số trong ngoặc dạng "(S12)" là số slide tương ứng trong file gốc.

Các phần ghi **Lời giải gợi ý** là phần tự giải thêm để ôn tập, không có trong slide.

## Tổng quan chương

Câu hỏi xuyên suốt: làm sao biến mã C thành mã máy chạy tốt, biết chắc nó chạy kịp thời hạn và kiểm chứng được nó đúng.

| Tiết | Chủ đề | Slide |
| --- | --- | --- |
| 1 | Mô hình hóa chương trình | 1-31 |
| 2 | Trình biên dịch và tối ưu hóa mã | 32-62 |
| 3 | Phân tích thời gian thực thi (WCET) | 63-93 |
| 4 | Kiểm thử, kiểm chứng và gỡ lỗi | 94-124 |

### Mục tiêu học tập (S4)

- Biểu diễn chương trình bằng basic block, CFG, DFG, dataflow và máy trạng thái.
- Giải thích các giai đoạn biên dịch, tối ưu hóa và liên kết cho hệ nhúng.
- Phân tích, đo thời gian thực thi; hiểu vì sao WCET khó và cách ước lượng cận trên.
- Xây dựng test case có hệ thống, viết đặc tả kiểm tra được, gỡ lỗi theo quy trình.

### Bốn chủ đề liên kết nhau (S5)

- Mô hình hóa giúp thấy cấu trúc điều khiển và phụ thuộc dữ liệu.
- Trình biên dịch dùng chính các mô hình đó để tối ưu và sinh mã.
- Phân tích thời gian dựa trên CFG của **mã máy đã biên dịch**.
- Kiểm thử và kiểm chứng xác nhận chương trình đúng chức năng và đúng thời gian.

---

## Tiết 1: Mô hình hóa chương trình

### Mã tuần tự và phần cứng song song (S6)

- Mã C viết tuần tự từ trên xuống, nhưng bộ xử lý thực thi chồng lấp (đường ống 5 tầng chạy 5 lệnh cùng lúc).
- Thứ tự lệnh trong C chưa chắc là thứ tự tốt nhất cho phần cứng.
- Cần mô hình trung gian để biết lệnh nào độc lập, lệnh nào phải chờ nhau.

### Chương trình như một đồ thị (S7)

| Đồ thị | Đỉnh | Cạnh |
| --- | --- | --- |
| CFG (luồng điều khiển) | Basic block | Đường đi của điều khiển |
| DFG (luồng dữ liệu) | Phép toán | Dữ liệu chảy giữa các phép toán |

Cùng một chương trình có thể biểu diễn ở mức mã C, mức IR hoặc mức hợp ngữ.

### Basic block và quy tắc leader (S8-S9)

**Basic block**: dãy lệnh liên tiếp, điều khiển chỉ vào ở đầu và chỉ ra ở cuối, không rẽ nhánh giữa chừng. Đã vào khối thì chắc chắn chạy hết tới lệnh cuối.

**Lệnh dẫn đầu (leader)** là:

1. Lệnh đầu tiên của hàm.
2. Đích của một lệnh nhảy.
3. Lệnh ngay sau một lệnh rẽ nhánh.

Mỗi basic block chạy từ một leader tới ngay trước leader kế tiếp.

Ví dụ hàm `modexp` được chia thành **6 basic block**:

```c
result = 1;                       // BB1
i = EXP_BITS;
while (i > 0) {                   // BB2
    if ((exponent & 1) == 1)      // BB3
        result = (result*base) % mod;   // BB4
    exponent >>= 1;               // BB5
    base = (base*base) % mod;
    i--;
}
return result;                    // BB6
```

### Đồ thị luồng điều khiển - CFG (S10-S11)

- CFG `G = (V, E)`: `V` là các basic block, `E` là các chuyển điều khiển.
- Đỉnh điều kiện ghi dấu `?`; cạnh ra nhãn `1` (đúng) hoặc `0` (sai).
- Vòng `while` tạo chu trình trên CFG: khối 2 → 3 → 5 → 2.
- Có đỉnh nguồn duy nhất (khối 1) và đỉnh đích duy nhất (khối 6).

Khi có lời gọi hàm:

- Thêm cạnh **gọi (call)** và cạnh **trở về (return)** nối CFG hai hàm.
- Hoặc **nội tuyến (inlining)**: chép thân hàm vào chỗ gọi rồi phân tích như một hàm.
- Hàm đệ quy cần cận độ sâu đệ quy, nên phần mềm thời gian thực thường tránh đệ quy.

### Đồ thị luồng dữ liệu - DFG (S12-S14)

- Mô tả phụ thuộc dữ liệu **bên trong một basic block** (không có điều kiện).
- Đỉnh là phép toán; cạnh có hướng là giá trị đi từ phép toán tạo ra tới phép toán dùng nó.
- Hai phép toán không có đường nối nhau thì có thể chạy song song hoặc đổi thứ tự.

Ví dụ một basic block:

```c
W = a + b;
X = a - c;
Y = X + d;
X = a + c;
Z = Y + e;
```

**Vấn đề ghi đè biến**: `X` được gán hai lần. Dòng 3 dùng `X` của dòng 2, không phải của dòng 4. Nếu vẽ DFG theo tên biến thì không phân biệt được `Y` dùng giá trị `X` nào. Thứ tự hai lệnh ghi `X` cũng không được đảo, dù chúng không dùng kết quả của nhau.

### Dạng gán đơn - Single Assignment (S15)

- Mỗi biến chỉ xuất hiện đúng một lần ở vế trái phép gán.
- Mỗi lần gán mới tạo một phiên bản mới: `X1`, `X2`.
- Trình biên dịch hiện đại dùng dạng **SSA** (Static Single Assignment) trong mã trung gian.

### DFG của đoạn mã và đường găng (S16-S18)

Sau khi chuyển sang gán đơn:

- Mức đầu vào: `a, b, c, d, e`.
- Mức 1: `W`, `X2`, `X1` chỉ cần đầu vào nên tính được ngay.
- Mức 2: `Y` cần `X1`. Mức 3: `Z` cần `Y`.

<!-- RMB - Nếu biểu thức phụ thuộc và kết quả của một phép toán trước đó thì sẽ hạ mức. -->

**Đường găng (critical path)**: chuỗi phụ thuộc dài nhất từ đầu vào tới đầu ra.

- Ở ví dụ trên: `a, c → X1 → Y → Z` gồm 3 phép toán nối tiếp.
- Dù có bao nhiêu bộ tính toán cũng cần ít nhất 3 bước.
- Muốn nhanh hơn phải rút ngắn đường găng (ví dụ đổi công thức).

Số bước thực thi:

| Cấu hình | Số bước |
| --- | --- |
| Tuần tự, 1 ALU | 5 |
| Theo DFG, 2 ALU | 3 (bằng độ dài đường găng) |

<!-- RMB - DFG cho biết lệnh nào được chạy đồng thời mà không đổi kết quả. -->

### Lợi ích của DFG (S18-S19)

1. **Song song hóa**: cho biết lệnh nào chạy đồng thời mà không đổi kết quả.
2. **Lập lịch lệnh cho đường ống**: lệnh dùng kết quả của lệnh ngay trước gây hazard dữ liệu nên đường ống phải chèn bong bóng. trình biên dịch dựa vào DFG để xen lệnh độc lập vào chỗ chờ, đồng thời giảm số thanh ghi cần dùng cùng lúc.

### CDFG (S20)

- CFG mô tả luồng điều khiển giữa các basic block.
- Bên trong mỗi basic block là một DFG.
- **CDFG** (Control/Data Flow Graph) mô tả đầy đủ một hàm có rẽ nhánh và vòng lặp.

### Mô hình dataflow và SDF (S21-S24)

**Dataflow tổng quát** (Lee & Seshia):

- Actor xử lý dữ liệu, giao tiếp qua luồng token trên các kết nối có hàng đợi.
- Actor **bắn (fire)** khi đủ token đầu vào và tạo token ở đầu ra.
- Phù hợp xử lý tín hiệu: lọc, FFT, mã hóa âm thanh, video.
- DFG của một basic block là trường hợp đơn giản: mỗi phép toán bắn đúng một lần.

**Dataflow đồng bộ (SDF)**: mỗi actor tạo và tiêu thụ số token cố định mỗi lần bắn.

- Phương trình cân bằng trên mỗi kết nối: `q_A · M = q_B · N`, trong đó `q` là số lần bắn mỗi chu kỳ lịch.
- Ví dụ `M = 2`, `N = 3`: `q_A = 3`, `q_B = 2`, hàng đợi không phình ra vô hạn.
- Hệ phương trình cân bằng có nghiệm khác 0: mô hình **nhất quán**, lập được lịch tĩnh với bộ đệm hữu hạn.
- Chỉ có nghiệm 0: **không nhất quán**, token tích tụ vô hạn ở một kết nối.
- Kiểm tra được ngay lúc thiết kế, trước khi viết mã.

**Token khởi tạo trên vòng phản hồi**:

- Vòng phản hồi cần token khởi tạo, nếu không actor đầu tiên không bao giờ bắn được (deadlock).
- Token khởi tạo đóng vai trò như phần tử trễ một mẫu.
- Lịch tĩnh SDF: tính trước thứ tự bắn rồi chạy lặp, không cần hệ điều hành lập lịch động.

### Máy trạng thái - FSM (S25-S27)

- Phần mềm điều khiển thường phản ứng theo sự kiện nên hợp với FSM (Chương 3).
- Ví dụ bộ đếm xe trong bãi giữ xe: đầu vào `up` (xe vào), `down` (xe ra), đầu ra `count`. Chuyển trạng thái ghi dạng `guard / action`.

**FSM mở rộng (Extended FSM)**:

- Thêm biến (ví dụ `c`) để không phải vẽ một trạng thái cho mỗi giá trị đếm.
- Guard dùng biến: `up ∧ ¬down ∧ c < M`; action cập nhật biến: `c := c + 1`.
- Gần mã C: trạng thái thành biến `enum`, guard thành `if`, action thành phép gán.

Hiện thực bằng C, mỗi lần phản ứng gọi hàm `step()`: đọc đầu vào, xét trạng thái, chuyển trạng thái.

```c
switch (state) {
case COUNTING:
  if (up && !down && c < M) {
    c++;
  }
  break;
}
```

### Chọn mô hình nào (S28-S29)

| Mô hình | Dùng khi |
| --- | --- |
| CFG | Phân tích luồng điều khiển, WCET, độ bao phủ test |
| DFG | Tối ưu bên trong khối, lập lịch lệnh |
| SDF | Xử lý luồng dữ liệu đều đặn, lịch tĩnh |
| FSM | Logic điều khiển theo sự kiện, giao thức |

**Thiết kế dựa trên mô hình (Model-Based Design)**:

- Vẽ mô hình (dataflow, FSM, hệ lai), mô phỏng và kiểm chứng trên mô hình.
- Công cụ sinh mã C tự động: Simulink Embedded Coder, SCADE, Ptolemy II.
- Mã sinh ra khớp mô hình đã kiểm chứng, giảm lỗi viết tay; phổ biến trong ô tô, hàng không.

### Bài tập nhanh: vẽ DFG (S30)

Đề: chuyển về dạng gán đơn, vẽ DFG, chỉ ra đường găng. Có 2 bộ tính toán thì cần tối thiểu bao nhiêu bước?

```c
p = a * b;
q = a + c;
p = p + q;
r = q * d;
s = p - r;
```

**Lời giải gợi ý**:

```c
p1 = a * b;
q1 = a + c;
p2 = p1 + q1;
r1 = q1 * d;
s1 = p2 - r1;
```

- Mức 1: `p1`, `q1` (chỉ cần đầu vào).
- Mức 2: `p2` (cần `p1`, `q1`) và `r1` (cần `q1`).
- Mức 3: `s1` (cần `p2`, `r1`).
- Đường găng gồm 3 phép toán, ví dụ `a, c → q1 → p2 → s1`.
- Với 2 bộ tính toán: mỗi mức có tối đa 2 phép toán nên cần tối thiểu **3 bước**.

<!-- NOTE
Trong bài này, có thêm 2 đường găng khác là 

- a, b -> p1 -> p2 -> s1
- a, c -> q1 -> r1 -> s1
-->

### Tóm tắt Tiết 1

- Basic block, quy tắc leader, CFG và cạnh gọi hàm.
- DFG, gán đơn, đường găng, song song hóa, lập lịch lệnh, CDFG.
- SDF: phương trình cân bằng, nhất quán, token khởi tạo, lịch tĩnh.
- FSM và FSM mở rộng, hiện thực bằng `switch-case`.

---

## Tiết 2: Trình biên dịch và tối ưu hóa mã

### Trình biên dịch trong hệ nhúng (S33)

- **Cross-compiler**: chạy trên máy tính, sinh mã cho vi xử lý đích khác kiến trúc. Ví dụ `arm-none-eabi-gcc` trên PC x86 sinh mã cho ARM Cortex-M.
- Cân bằng giữa tốc độ thực thi và kích thước mã (flash có hạn).

### Các giai đoạn của quá trình dịch (S34)

```text
.c --tiền xử lý--> .i --biên dịch--> .s --hợp dịch--> .o --liên kết--> .elf
```

| Giai đoạn | Vào → ra | Việc chính |
| --- | --- | --- |
| Tiền xử lý | `.c` → `.i` | Mở rộng `#include`, `#define` |
| Biên dịch | `.i` → `.s` | Phân tích, IR, tối ưu, sinh mã |
| Hợp dịch | `.s` → `.o` | Chuyển hợp ngữ thành mã máy |
| Liên kết | các `.o` và thư viện → `.elf` | Ghép, giải ký hiệu, tái định vị |

### Front-end: từ văn bản tới IR (S35-S39)

**Tiền xử lý**:

- Xóa chú thích, chèn file header, thay macro `#define`, xử lý `#ifdef` và `#if`.
- Chỉ thao tác trên văn bản, không hiểu ngữ pháp C.
- Lỗi kinh điển: macro thiếu ngoặc. `SQUARE(x)` viết là `x*x` thì `SQUARE(a+1)` thành `a+1*a+1`.

**Phân tích từ vựng (lexer)**: gom ký tự thành token (từ khóa, định danh, toán tử, hằng số, dấu phân cách), bỏ khoảng trắng, phát hiện ký tự không hợp lệ.

**Phân tích cú pháp (parser)**: kiểm tra dãy token theo văn phạm C, báo lỗi cú pháp, xây dựng **cây cú pháp trừu tượng (AST)**. Cấu trúc cây thể hiện độ ưu tiên toán tử (phép nhân nằm sâu hơn nên được tính trước).

**Phân tích ngữ nghĩa**: câu đúng cú pháp vẫn có thể vô nghĩa.

- Kiểm tra kiểu: gán con trỏ cho số nguyên, gọi hàm sai số tham số.
- Kiểm tra phạm vi: biến chưa khai báo, khai báo trùng.
- Chèn chuyển đổi kiểu ngầm định (ví dụ `int` sang `float`).

**Biểu diễn trung gian (IR)**:

- AST chuyển thành mã trung gian độc lập máy: mã ba địa chỉ, LLVM IR, GIMPLE.
- Mỗi lệnh IR có tối đa một phép toán; biểu thức phức tạp được tách bằng biến tạm.
- Điều kiện và vòng lặp thành lệnh nhảy có điều kiện, từ đó dựng được CFG và DFG.

### Tối ưu hóa (S40-S42, S60)

**Tối ưu độc lập máy** (thực hiện trên IR):

| Kỹ thuật | Ý nghĩa |
| --- | --- |
| Gộp hằng, lan truyền hằng | Tính trước lúc biên dịch |
| Khử biểu thức chung (CSE) | Tính `a*b` một lần rồi dùng lại |
| Khử mã chết | Bỏ mã không ảnh hưởng kết quả |
| Giảm cường độ | Nhân 8 thành dịch trái 3 bit |

**Tối ưu vòng lặp**:

- **Trải vòng lặp (unrolling)**: giảm số lần kiểm tra điều kiện và nhảy, tăng cơ hội song song. Cái giá: mã dài hơn, tốn flash, có thể tăng cache miss lệnh.
- Đưa biểu thức bất biến ra ngoài vòng lặp (tính `k+1` một lần thay vì mỗi vòng).

**Mức tối ưu của compiler**:

| Cờ | Đặc điểm |
| --- | --- |
| `-O0` | Không tối ưu, dễ debug, mã lớn và chậm |
| `-O1/O2` | Cân bằng, thường dùng cho bản phát hành |
| `-O3` | Tối ưu mạnh (unroll, inline), mã có thể lớn hơn |
| `-Os` | Ưu tiên kích thước, phổ biến với vi điều khiển |

### Bài tập: tối ưu bằng tay (S60)

Đề: áp dụng gộp hằng, đưa bất biến ra ngoài vòng lặp, giảm cường độ; trải vòng lặp hệ số 2 khi `n` chẵn; đếm số phép nhân trước và sau.

```c
for (i = 0; i < n; i++) {
  y[i] = x[i] * (2 * k + 1) + 4 * 8;
}
```

**Lời giải gợi ý**:

```c
t = (k << 1) + 1;   /* bất biến + giảm cường độ: 2*k thành dịch trái */
c = 32;             /* gộp hằng: 4*8 */
for (i = 0; i < n; i += 2) {
  y[i]     = x[i]     * t + c;
  y[i + 1] = x[i + 1] * t + c;
}
```

| Phiên bản | Số phép nhân |
| --- | --- |
| Gốc (chưa tối ưu) | `3n` (`2*k`, `x[i]*(...)`, `4*8` mỗi vòng) |
| Sau tối ưu | `n` (chỉ còn `x[i]*t`) |

Trải vòng lặp không đổi số phép nhân nhưng giảm một nửa số lần so sánh và nhảy.

### Sinh mã (S43-S46)

**Chọn lệnh**:

- Ánh xạ lệnh IR sang lệnh kiến trúc đích (ARM Thumb-2, RISC-V, MIPS, AVR).
- Tận dụng lệnh đặc biệt: nhân-cộng (MAC), dịch kết hợp, lệnh điều kiện.
- Cùng một IR, kiến trúc khác nhau cho chuỗi lệnh khác nhau.

**Phân bổ thanh ghi**:

- Biến cùng "sống" một lúc không được dùng chung thanh ghi.
- **Đồ thị xung đột**: đỉnh là biến, cạnh nối hai biến sống cùng lúc. Tô màu đồ thị chính là gán thanh ghi.
- Không đủ màu (thanh ghi): một số biến bị **tràn (spill)** ra stack, tốn lệnh load/store.

**Quy ước gọi hàm (ABI) trên ARM - AAPCS**:

- Tham số 1-4 qua `R0-R3`, giá trị trả về qua `R0`.
- `R4-R11` do hàm được gọi cất và khôi phục; `R0-R3` và `R12` có thể bị ghi đè.
- Tham số thứ 5 trở đi, biến cục bộ lớn và thanh ghi được cất nằm trên stack frame.
- Hàm nhiều tham số hoặc struct lớn truyền theo giá trị tốn thêm stack và thời gian.

**Nội tuyến hàm (inline) và macro**:

- Inline chép thân hàm vào chỗ gọi, bỏ chi phí gọi và trở về. Có lợi với hàm nhỏ gọi nhiều lần; hàm lớn hoặc gọi nhiều nơi làm mã to ra.
- `static inline` an toàn hơn macro: có kiểm tra kiểu, tham số chỉ được tính một lần.
- Inline làm thay đổi CFG và thời gian, nên phải phân tích trên mã sau biên dịch.

### Lập lịch lệnh, đường ống và hazard (S47-S49)

- Bảng chiếm dụng tài nguyên: mỗi chu kỳ, mỗi tầng đường ống đang xử lý lệnh nào. Khi không có hazard, 5 lệnh A-E chồng lấp và mỗi chu kỳ hoàn thành một lệnh.

**Hazard dữ liệu**: lệnh B đọc thanh ghi ở chu kỳ 3 trong khi lệnh A chưa ghi xong (chu kỳ 5).

- **Interlock**: phần cứng phát hiện phụ thuộc và giữ lệnh B lại 3 chu kỳ (bong bóng).
- Có **forwarding** thì giảm còn 2 chu kỳ.
- **Đường ống tường minh**: trình biên dịch tự chèn `NOP` hoặc xếp lệnh độc lập vào chỗ trống.
- Thời gian thực thi phụ thuộc thứ tự lệnh nên lập lịch lệnh ảnh hưởng trực tiếp tới WCET.

**Hazard điều khiển**: lệnh rẽ nhánh chỉ biết đích khi tới tầng sau, các lệnh nạp phía sau có thể sai.

- **Nhánh trễ (delayed branch)**: lệnh ngay sau nhánh luôn được thực thi, trình biên dịch đặt lệnh có ích vào đó.
- Interlock chèn bong bóng; dự đoán nhánh và thực thi suy đoán nhanh trung bình nhưng thời gian biến thiên.
- Theo Lee & Seshia: trừ đường ống tường minh và nhánh trễ, các kỹ thuật khác đều làm thời gian thực thi biến thiên.

Ví dụ hoán vị `v[k]` và `v[k+1]` và mã MIPS tương ứng (thanh ghi `$2` chứa địa chỉ `v[k]`) (S50-S51):

```c
temp = v[k];
v[k] = v[k+1];
v[k+1] = temp;
```

```text
lw $15, 0($2);
lw $16, 4($2);
sw $16, 0($2);
sw $15, 4($2);
```

### Hợp dịch, liên kết và khởi động (S52-S56)

**File object `.o`**: assembler chuyển hợp ngữ thành mã máy, chia thành các section.

| Section | Nội dung |
| --- | --- |
| `.text` | Mã |
| `.rodata` | Hằng |
| `.data` | Biến có giá trị đầu |
| `.bss` | Biến khởi tạo 0 |

Bảng ký hiệu liệt kê hàm và biến được định nghĩa hoặc được dùng nhưng chưa có địa chỉ.

**Liên kết (linking)**: ghép nhiều file `.o` và thư viện tĩnh (`.a`) thành một file thực thi `.elf`.

- **Giải ký hiệu**: lời gọi `uart_send` trong `main.o` được nối tới định nghĩa trong `uart.o`.
- **Tái định vị**: gán địa chỉ tuyệt đối cho mọi section và sửa các tham chiếu.

**Linker script (`.ld`) và memory map**:

- Mô tả vùng nhớ vật lý: FLASH bắt đầu `0x0`, RAM bắt đầu `0x20000000`.
- `.text` và `.rodata` vào flash; `.data` và `.bss` vào RAM.
- Giá trị đầu của `.data` lưu trong flash và được chép sang RAM lúc khởi động.
- Phải khớp memory map của chip (LM3S8962: 256 KB flash, 64 KB SRAM).

**Mã khởi động (startup code)** chạy trước `main()`:

1. Khi reset, CPU nạp con trỏ stack và địa chỉ bắt đầu từ bảng vector.
2. Chép giá trị đầu của `.data` từ flash sang RAM, xóa `.bss` về 0.
3. Cấu hình clock, rồi gọi `main()`.

**Toàn cảnh chuỗi công cụ**:

```text
mã nguồn → tiền xử lý → compiler → assembler → linker
(+ thư viện, linker script) → .elf → .bin / .hex
```

- Xem kết quả trung gian bằng `gcc -save-temps`, `objdump`, file `.map`.
- File `.map` cho biết mỗi hàm, mỗi biến nằm ở địa chỉ nào và chiếm bao nhiêu byte.

<!-- NOTE
Đồng biên dịch cùng lúc (Parallel Compilation): Hoàn toàn được

Ở pha tiền xử lý và biên dịch (`.c` → `.o`), từng **translation unit** gần như độc lập (chỉ phụ thuộc header và cờ biên dịch/macro). Vì vậy:

- Các build system như **Ninja**, **Make (`-j`)**, **CMake (`--build --parallel`)** có thể biên dịch đồng thời các file `.c` của ứng dụng và của nhiều thư viện (`liba`, `libb`, `libc`) trên nhiều luồng CPU.
- Với cache/phân tán như `ccache`, `sccache` hoặc build cluster, các đơn vị biên dịch của nhiều thư viện có thể chạy song song trên nhiều máy.
- **Điều kiện cần:** không có bước sinh code/header trung gian chưa hoàn tất (ví dụ Protobuf/IDL/generated headers) chặn lẫn nhau trong DAG phụ thuộc.

Đồng liên kết cùng lúc (Simultaneous Linking): Có, chia theo 2 tầng

| Tầng | Có thể chạy đồng thời không? | Bản chất & giới hạn |
| --- | --- | --- |
| **Đồ thị target của build system** | **Có** | Nhiều artifact độc lập (ví dụ `libfoo.so`, `libbar.a`, `unit_test_runner`, `app`) có thể được link song song nếu không nằm trên cùng một chuỗi phụ thuộc. |
| **Một lần gọi linker (`ld` / `lld`) cho 1 binary** | **Truyền nhiều thư viện cùng lúc được; giải quyết symbol không hoàn toàn song song/độc lập** | Bạn truyền nhiều thư viện (`-lfoo -lbar ...` hoặc danh sách `.a`/`.so`) trong một lệnh, nhưng bảng symbol toàn cục vẫn phải hợp nhất và kiểm tra xung đột (`multiple definition`, `undefined reference`). |
-->

### Tối ưu hóa: volatile, debug và thời gian (S57-S59, S61)

**`volatile`**: trình biên dịch có thể giữ biến trong thanh ghi và bỏ qua lần đọc "thừa". Với thanh ghi ngoại vi hoặc biến chia sẻ với ISR, điều này làm chương trình sai.

```c
volatile uint32_t *status = (uint32_t *)0x4000C018;
while ((*status & 0x20) == 0) {
}
```

**Tối ưu ảnh hưởng tới gỡ lỗi**:

- Biến bị đặt vào thanh ghi hoặc bị loại bỏ: debugger báo "optimized out".
- Lệnh bị sắp xếp lại: chạy từng bước nhảy lung tung trong mã nguồn.
- Hàm bị nội tuyến: không đặt được breakpoint tại hàm.
- Thực hành: phát triển với `-Og` hoặc `-O0`, nhưng kiểm thử cuối cùng trên đúng mức tối ưu sẽ phát hành.

**Thời gian thực thi phụ thuộc trình biên dịch**:

- Đổi mức tối ưu hoặc phiên bản compiler thì thời gian thay đổi.
- Phân tích thời gian phải làm trên **mã máy đã biên dịch**, không phải mã C.
- Cập nhật compiler hoặc đổi cờ tối ưu đều phải kiểm tra lại thời gian.

**Năng lượng và kích thước mã**:

- Năng lượng ≈ công suất trung bình × thời gian thực thi, nên chạy nhanh rồi ngủ sâu thường tiết kiệm hơn.
- Năng lượng còn phụ thuộc hoạt động chuyển mạch, tức phụ thuộc dữ liệu.
- Mã nhỏ hơn: ít truy cập flash, có thể dùng chip ít bộ nhớ hơn và rẻ hơn.

### Tóm tắt Tiết 2

- Chuỗi công cụ chéo: tiền xử lý, biên dịch, hợp dịch, liên kết, nạp.
- Lexer, parser, AST, phân tích ngữ nghĩa, IR ba địa chỉ.
- Tối ưu: hằng, CSE, mã chết, vòng lặp, chọn lệnh, phân bổ thanh ghi, lập lịch lệnh, hazard.
- Object, linker, linker script, startup code; `volatile` và tác động của tối ưu lên debug và thời gian.

---

## Tiết 3: Phân tích thời gian thực thi (WCET)

### Tính chất định lượng (S64-S67)

- Với hệ thời gian thực, thời gian thực thi là một phần của tính đúng đắn.
- **Tính chất định lượng**: đo được, ví dụ thời gian phản ứng, công suất, bộ nhớ, nhiệt độ.

Mô hình hóa bài toán: `q = f_P(x, w)`, trong đó `x` là đầu vào chương trình và `w` là tham số môi trường (nội dung cache, độ trễ mạng). Thường không tìm được `f_P` chính xác, chỉ cần cực trị, trung bình hoặc chứng minh một ngưỡng.

| Loại phân tích | Nội dung |
| --- | --- |
| Cực trị | `max` hoặc `min` của `q`, ví dụ WCET và BCET |
| Ngưỡng | `q ≤ T` với mọi `x` và `w`; có thể dễ hơn tìm WCET chính xác |
| Trung bình | Kỳ vọng theo phân bố đầu vào; khó ở chỗ chọn phân bố thực tế |

**Cận chặt và cận lỏng**:

- Thường chỉ cần **cận trên** của WCET (hoặc cận dưới của BCET).
- Cận chặt: bằng hoặc rất sát giá trị thật. Cận lỏng: an toàn nhưng cách xa.
- Đo đạc cho giá trị nằm **dưới** WCET thật; phân tích tĩnh cho cận trên an toàn.
- Cận quá lỏng buộc phải chọn phần cứng mạnh hơn cần thiết.

### Năm yếu tố làm WCET khó (S68-S73)

| # | Yếu tố | Ý chính |
| --- | --- | --- |
| 1 | Cận vòng lặp | Mọi vòng lặp phải dừng và có số lần lặp tối đa |
| 2 | Bùng nổ số đường đi | Mỗi `if` nhân đôi số đường |
| 3 | Tính khả thi của đường đi | Có đường trên CFG không bao giờ chạy được |
| 4 | Phân cấp bộ nhớ | Cache hit và miss chênh tới 100 lần |
| 5 | Vi kiến trúc và ngắt | Thời gian lệnh phụ thuộc lịch sử và hoạt động bus |

**Yếu tố 1 - cận vòng lặp**:

- Tìm cận vòng lặp tổng quát là không quyết định được (quy về bài toán dừng).
- Thực tế: viết vòng lặp có cận rõ ràng, ví dụ `for` với hằng số `EXP_BITS = 32`.
- Vòng `while (exponent != 0)` với `exponent >>= 1` không có cận tường minh nhưng chứng minh được tối đa 32 lần (số bit của `exponent`).

**Yếu tố 2 - bùng nổ đường đi**:

- Thời gian thực thi là thuộc tính của đường đi qua CFG.
- Vòng lặp 100 × 100 lần có một `if` cho `2^10000` đường đi.
- Không thể thử hết; cần phương pháp không liệt kê từng đường (IPET).

**Yếu tố 3 - đường không khả thi**:

- Ví dụ Paparazzi UAV: `desired_climb < -1` và `desired_climb > 1` không thể cùng đúng.
- CFG có 11 đường nhưng chỉ 9 đường khả thi.
- Bỏ đường không khả thi giúp cận WCET chặt hơn.

**Yếu tố 4 - phân cấp bộ nhớ** (ví dụ `dot_product`, cache ánh xạ trực tiếp 2 set, mỗi set 4 float):

- `n = 2`: chỉ miss lần đầu, sau đó toàn hit.
- `n = 8`: `x[i]` và `y[i]` rơi vào cùng set, đuổi nhau liên tục, mọi truy cập đều miss.
- Cùng mã, thời gian thay đổi rất lớn.

**Yếu tố 5 - vi kiến trúc và ngắt**:

- Đường ống, dự đoán nhánh, thực thi suy đoán làm thời gian từng lệnh phụ thuộc lịch sử.
- DMA và ngắt chiếm bus và CPU, làm chậm chương trình đang phân tích.
- Flash có trạng thái chờ, DRAM có làm tươi.
- Phân tích WCET phải mô hình hóa **nền tảng thực thi**, không chỉ chương trình.

### Phương pháp IPET (S74-S80)

IPET (Implicit Path Enumeration Technique) không liệt kê từng đường mà dùng biến đếm:

- `x_i`: số lần basic block `i` được thực thi.
- `d_ij`: số lần cạnh `i → j` được đi qua.
- Khối nguồn và khối đích chạy đúng một lần: `x1 = x6 = 1`.
- Một vector `x` hợp lệ tương ứng với một lần thực thi chương trình.

**Ràng buộc bảo toàn luồng** (giống định luật Kirchhoff về dòng điện):

```text
x_i = Σ d_ji (vào) = Σ d_ij (ra)
x_1 = 1, x_n = 1
```

Ví dụ cho `modexp`:

```text
x1 = d12
x2 = d12 + d52 = d23 + d26
x3 = d23 = d34 + d35
x4 = d34 = d45
x5 = d35 + d45 = d52
x6 = d26
```

**Bài toán tối ưu tìm WCET**:

```text
WCET = max Σ w_i · x_i
```

- `w_i` là cận trên thời gian của basic block `i`.
- Ràng buộc: bảo toàn luồng và `x1 = x_n = 1`.
- Đây là bài toán **quy hoạch tuyến tính (LP)**, giải được trong thời gian đa thức.

**Ràng buộc logic**:

| Loại | Ràng buộc | Hệ quả |
| --- | --- | --- |
| Cận vòng lặp | `x3 ≤ 32` | Suy ra `x2 ≤ 33` và cận cho `x4`, `x5`; vẫn là LP |
| Loại đường không khả thi | `d12 + d34 ≤ 1` | Cần biến nguyên nên thành ILP (NP-khó nhưng thực tế giải nhanh) |

Thiếu cận vòng lặp thì `x2`, `x3` không bị chặn và WCET ra vô hạn.

**Ví dụ tính WCET bằng số**: giả sử `w1..w6 = 5, 2, 3, 20, 25, 2` chu kỳ (minh họa). Trường hợp xấu nhất `x2 = 33`, `x3 = x4 = x5 = 32` (mọi bit của `exponent` bằng 1):

```text
WCET = 5 + 33·2 + 32·3 + 32·20 + 32·25 + 2 = 1609 chu kỳ
Thời gian = 1609 / 50 MHz ≈ 32,2 µs
```

<!-- NOTE
Khi giải bài toán WCET thì ở trường hợp xấu nhất phải tính thêm trường hợp N + 1 để xử lý cuối cùng.
-->

### Cận thời gian cho từng basic block (S81-S83)

- Cách đơn giản là cộng thời gian xấu nhất của từng lệnh, nhưng rất lỏng.
- Lệnh load có thể chênh tới 100 lần giữa cache hit và miss.
- Cần mô hình vi kiến trúc: trạng thái đường ống và cache ở đầu mỗi khối.

Hai hướng mô hình hóa vi kiến trúc:

- **ILP mở rộng** (Li & Malik): thêm ràng buộc tuyến tính về số lần cache hit và miss.
- **Diễn giải trừu tượng**: suy ra bất biến về trạng thái cache, đường ống tại đầu mỗi khối.
- Kết hợp đo đạc trên phần cứng để lấy số chu kỳ hit và miss.

| Phương pháp | Công cụ | Ưu điểm | Nhược điểm |
| --- | --- | --- | --- |
| Phân tích tĩnh | aiT, Bound-T, OTAWA, SWEET | Cận trên an toàn | Khó chuyển sang nền tảng mới |
| Đo đạc | Chạy nhiều đầu vào | Dễ áp dụng | Không bảo đảm chạm WCET |

Thường kết hợp: phân tích tĩnh hướng dẫn chọn đầu vào và đường đi để đo.

### Các kỹ thuật đo đạc (S84-S91)

**Bộ đếm chu kỳ CPU**: `rdtsc` (x86), `DWT->CYCCNT` (Cortex-M3/M4).

```c
uint32_t t0 = DWT->CYCCNT;
filter();
uint32_t cycles = DWT->CYCCNT - t0;
```

**Timer phần cứng**:

- Khởi động timer trước, đọc sau khi hàm chạy xong.
- **Hiệu ứng thăm dò (probe effect)**: lệnh đọc timer cũng tốn chu kỳ, cần trừ chi phí đo.
- Timer có thể tràn nếu hàm chạy lâu hơn chu kỳ đếm.
- Ngắt xảy ra giữa lúc đo làm số đo lớn hơn thời gian thật của hàm.

**GPIO và logic analyzer**:

- Bật chân GPIO khi vào đoạn mã, tắt khi ra; đo độ rộng xung bằng oscilloscope hoặc logic analyzer.
- Logic analyzer có thể bắt địa chỉ lệnh (PC) mà không cần sửa mã.
- Ít xâm lấn hơn timer nhưng cần thiết bị đo và dây nối.
- Giới hạn: bộ nhớ lấy mẫu có hạn; quan sát lâu phải giảm tần số lấy mẫu nên mất độ phân giải, xung ngắn bị bỏ sót. Giải pháp: **trigger** theo sự kiện, chỉ ghi quanh thời điểm quan tâm.

**Checkpoint**:

- Chia đoạn mã dài bằng các mốc `CP1`, `CP2`, ... và đo thời gian giữa hai mốc liên tiếp.
- Tìm đoạn chiếm nhiều thời gian nhất (nút thắt cổ chai) để tối ưu trước.
- Mốc có thể là GPIO, giá trị bộ đếm chu kỳ ghi vào mảng, hoặc dòng log.

**Vết chương trình (program trace)**:

- Dãy địa chỉ lệnh CPU đã chạy, ghi bằng phần cứng trace (ETM, SWO).
- Cho biết đường đi thực tế và thời gian mỗi đoạn, không cần sửa mã.
- Khó khăn: phải tìm được đầu vào kích hoạt đường đi dài nhất.

**Bộ mô phỏng chính xác chu kỳ**:

- Mô phỏng tới từng chu kỳ: đường ống, cache, bộ nhớ.
- Dùng khi phần cứng chưa có hoặc cần quan sát bên trong.
- Chậm hơn phần cứng thật hàng nghìn lần và chỉ chính xác bằng mô hình của nó.

**Kết hợp đo đạc và phân tích tĩnh**:

- Đo đạc cho thời gian thực tế nhưng nằm dưới WCET thật.
- Phân tích tĩnh cho cận trên an toàn, có thể bi quan.
- Thời gian thật nằm giữa hai giá trị; khoảng cách lớn thì cần tìm hiểu nguyên nhân.
- Thực hành: dành dư địa (margin), ví dụ dùng không quá 70% thời hạn.

### Phân tích bộ nhớ: stack (S92)

- Vi điều khiển có ít RAM (LM3S8962 chỉ có 64 KB).
- Cận stack: duyệt đồ thị lời gọi hàm, cộng kích thước stack frame trên đường sâu nhất.
- Phải cộng thêm stack cho ISR (và ngắt lồng nhau). Đệ quy làm bài toán khó.

### Tóm tắt Tiết 3

- `q = f_P(x, w)`; phân tích cực trị, ngưỡng, trung bình; cận chặt và cận lỏng.
- Năm yếu tố: cận vòng lặp, bùng nổ đường đi, đường không khả thi, cache, vi kiến trúc.
- IPET: biến đếm `x_i`, bảo toàn luồng, ràng buộc logic, LP/ILP; cận cho basic block.
- Đo đạc: bộ đếm chu kỳ, timer, GPIO, logic analyzer, checkpoint, trace, mô phỏng; cận stack.

---

## Tiết 4: Kiểm thử, kiểm chứng và gỡ lỗi

### Kiểm thử và gỡ lỗi (S95-S96)

- **Kiểm thử (testing)**: chủ động tìm lỗi.
- **Gỡ lỗi (debugging)**: định vị nguyên nhân và sửa lỗi.
- Hai việc nối thành vòng lặp: test, debug, sửa, test hồi quy.
- Kiểm thử chỉ cho thấy **có** lỗi, không chứng minh được **không còn** lỗi (Dijkstra).
- **Kiểm chứng hình thức**: chứng minh toán học rằng mô hình thỏa đặc tả trong mọi trường hợp (Lee & Seshia Phần III: bất biến, logic thời gian, tương đương, kiểm tra mô hình).
- Thực tế: kết hợp kiểm thử rộng rãi và kiểm chứng hình thức cho phần quan trọng nhất.

### Đặc tả có thể kiểm tra (S97-S99)

> Thiết kế không có đặc tả thì không thể đúng hay sai, chỉ có thể gây bất
> ngờ.

**Bất biến**: tính chất phải đúng ở mọi thời điểm, sau mọi phản ứng.

- Ví dụ: không bao giờ đèn xanh cho xe khi có người qua đường; không bao giờ dùng con trỏ null.
- **Hậu điều kiện**: `desired_climb` nằm trong `[-CLIMB_MAX, CLIMB_MAX]` khi hàm trả về.

Biến đặc tả thành kiểm tra lúc chạy bằng `assert`:

```c
assert(desired_climb >= -CLIMB_MAX && desired_climb <= CLIMB_MAX);
```

**Logic thời gian tuyến tính (LTL)**: bất biến chưa đủ cho yêu cầu về thứ tự và thời điểm.

| Toán tử | Nghĩa |
| --- | --- |
| `G` | Luôn luôn |
| `F` | Cuối cùng (sẽ xảy ra) |
| `X` | Bước kế tiếp |
| `U` | Cho tới khi |

- `G ¬(xanh ∧ người_qua_đường)`: bất biến.
- `G (request ⟹ F grant)`: mọi yêu cầu cuối cùng đều được đáp ứng.
- Ví dụ SpaceWire: reset thì bước kế tiếp phải vào `ErrorReset` và ở đó cho tới khi hết reset.

### Chiến lược kiểm thử (S100-S104)

**Nguyên tắc độc lập**: người viết mã không nên là người kiểm thử duy nhất vì có điểm mù (vô thức chỉ thử kịch bản đã nghĩ tới khi viết). Người kiểm thử độc lập đọc đặc tả, không đọc mã, và cố tình làm hỏng hệ thống.

**Các cấp độ kiểm thử (mô hình chữ V)**:

| Cấp | Phạm vi |
| --- | --- |
| Đơn vị | Từng hàm, từng module |
| Tích hợp | Các module ghép lại, giao tiếp có đúng không |
| Hệ thống | Toàn bộ sản phẩm theo đặc tả |
| Chấp nhận | Theo yêu cầu khách hàng |

**Hộp đen và hộp trắng**:

- Hộp đen: thiết kế test từ đặc tả, không nhìn mã; tìm chức năng thiếu.
- Hộp trắng: thiết kế test từ cấu trúc mã (CFG), nhắm phủ câu lệnh và nhánh; tìm nhánh chưa từng chạy.
- Hai loại bổ sung cho nhau.

**Độ bao phủ mã (code coverage)**:

| Loại | Yêu cầu |
| --- | --- |
| Phủ câu lệnh | Mọi câu lệnh chạy ít nhất một lần |
| Phủ nhánh | Mọi cạnh CFG được đi qua; mỗi `if` đủ hai nhánh |
| Phủ đường đi | Mọi đường từ đầu tới cuối; bùng nổ khi có vòng lặp |

Tiêu chuẩn hàng không DO-178C yêu cầu mức phủ **MC/DC** cho phần mềm cấp A.

**Phân hoạch tương đương và giá trị biên**:

- Chia miền đầu vào thành các lớp mà chương trình xử lý giống nhau; mỗi lớp chọn một giá trị đại diện.
- Lỗi hay nằm ở biên: thử ngay tại biên và hai bên biên (ví dụ `-1, 0, 1, 99, 100, 101`).

### Từ use case tới test case (S105-S109)

- Use case mô tả hệ thống làm gì từ góc nhìn người dùng hoặc môi trường; khi yêu cầu đổi, chỉ cập nhật test của use case bị ảnh hưởng.

**Luồng sự kiện trong một use case**:

- Luồng chính: mọi bước đều thành công.
- Luồng rẽ nhánh: các tình huống nghiệp vụ hợp lệ khác (ví dụ thẻ không có quyền).
- Luồng ngoại lệ: sự cố (mất kết nối cơ sở dữ liệu, cảm biến hỏng). Với hệ nhúng, đây thường là nơi chứa nhiều lỗi nguy hiểm nhất.

**Ba bước sinh test case**:

1. Liệt kê mọi đường đi qua các luồng sự kiện; mỗi đường là một kịch bản (giống phủ đường đi nhưng ở mức chức năng).
2. Xác định điều kiện để mỗi kịch bản xảy ra: tiền điều kiện và sự kiện kích hoạt.
3. Mô tả trình tự thao tác, dữ liệu vào và kết quả mong muốn. Kết quả phải **đo được** ("mở cửa trong 1 s", không phải "mở cửa nhanh"). Kết quả thực tế khác mong muốn thì test case **Fail**.

**Ma trận test case**: mỗi hàng gồm ID, kịch bản, đầu vào, kết quả mong muốn, kết quả thực tế, trạng thái. Ví dụ TC03 Fail: mất mạng làm hệ thống treo 30 s thay vì dùng danh sách cục bộ. Đây là bằng chứng định lượng về độ tin cậy, là tài liệu bàn giao bắt buộc.

### Hồi quy, tự động hóa và kiểm thử theo mức tích hợp (S110-S112)

**Kiểm thử hồi quy**:

- Mỗi lần sửa mã, chạy lại toàn bộ test cũ để chắc không làm hỏng chỗ khác.
- Tự động hóa: unit test trên PC (Unity, Ceedling, GoogleTest) sau mỗi lần commit.
- Tách mã phụ thuộc phần cứng để logic kiểm thử được trên PC.
- Lỗi đã sửa phải có một test riêng để không quay lại.

**MIL, SIL, PIL, HIL**:

| Mức | Nội dung |
| --- | --- |
| MIL | Mô hình bộ điều khiển chạy cùng mô hình môi trường (Simulink, Ptolemy) |
| SIL | Mã C thật chạy trên PC |
| PIL | Mã chạy trên chip thật |
| HIL | Bo mạch thật nối với máy mô phỏng nhà máy theo thời gian thực |

Nhờ vậy thử được các tình huống nguy hiểm (mất phanh, cháy động cơ) mà không gây hại.

**Ép lỗi (fault injection)**:

- Nhiều lỗi chỉ xảy ra trong tình huống bất thường.
- Phần mềm: mở file thất bại, cấp phát bộ nhớ bị từ chối, cảm biến trả giá trị ngoài dải.
- Phần cứng: rút cáp, sụt nguồn, nhiễu điện, ngắt dồn dập.
- Đánh giá: hệ thống có phát hiện, chuyển về trạng thái an toàn và phục hồi được không.

### Thiết kế hướng tới kiểm thử và gỡ lỗi (S113)

- Khi viết mã, nghĩ ngay sẽ kiểm thử và gỡ lỗi nó thế nào.
- Viết test cùng lúc với mã, dùng `assert` cho bất biến.
- Dự trù đường quan sát: LED, UART log, test point, cổng JTAG/SWD trên mạch in.
- Giữ hàm nhỏ, ít phụ thuộc toàn cục để kiểm thử độc lập được.

### Gỡ lỗi (S114-S118)

**Vì sao gỡ lỗi hệ nhúng khó**:

- Triệu chứng và nguyên nhân có thể ở hai nơi tách rời trong chương trình.
- Thay đổi nhỏ (vá lỗi khác, thêm tính năng) có thể che giấu lỗi.
- Lỗi ngẫu nhiên, khó tái hiện: **Heisenbug**, lỗi do xen kẽ ngắt.
- Thời gian thực và môi trường vật lý không dừng lại khi ta quan sát.

**Phân loại lỗi**: biên dịch, thiết kế thuật toán, logic chương trình, bộ nhớ, đồng thời. Lỗi bộ nhớ và đồng thời khó tìm nhất vì phụ thuộc thời điểm và gây hậu quả ở nơi khác. Mỗi loại cần công cụ khác: compiler, test chức năng, `assert`, phân tích tĩnh, mô hình hóa.

**Phân tích tĩnh mã nguồn** (không chạy mã):

- Công cụ: cppcheck, clang-tidy, PC-lint, Polyspace, Coverity.
- Tìm con trỏ null, tràn mảng, biến chưa khởi tạo, rò rỉ bộ nhớ, mã chết.
- Kiểm tra tuân thủ chuẩn như MISRA C (ô tô) và CERT C.
- Có thể báo nhầm (false positive) nhưng rẻ và chạy được từ đầu dự án.

**Quy trình gỡ lỗi**:

1. Tái hiện lỗi một cách chắc chắn.
2. Cô lập: thu hẹp phạm vi tới module nhỏ nhất.
3. Tìm nguyên nhân gốc, sửa, rồi kiểm thử hồi quy.
4. Cập nhật tài liệu và thêm test cho lỗi vừa sửa.

**Debugger và debug phần cứng**:

- Debugger: dừng tại breakpoint, chạy từng bước, xem biến và thanh ghi.
- Debugger không phải là IDE, dù thường được tích hợp.
- Hệ nhúng cần phần cứng: debug probe nối máy tính với cổng JTAG/SWD của chip.

### Chuẩn bị, quản lý kiểm thử và model checking (S119-S120)

**Quản lý kiểm thử**:

- Phân tích yêu cầu, lập kế hoạch test (phạm vi, nguồn lực, tiêu chí dừng).
- Lập checklist và chuẩn bị dữ liệu test, kể cả dữ liệu bất thường.
- Viết quy trình chạy test, theo dõi thay đổi của mã và của test.
- Báo cáo: tỷ lệ pass, độ bao phủ, lỗi còn mở, xu hướng theo thời gian.

**Kiểm tra mô hình (model checking)**:

- Duyệt hết mọi trạng thái của mô hình FSM để kiểm tra một tính chất LTL.
- Tìm thấy vi phạm thì trả về **phản ví dụ**, một vết dẫn tới lỗi.
- Ví dụ: mô hình chương trình chính và ISR (Hình 13.2) để kiểm tra chương trình luôn tới được vị trí C.
- Công cụ: SPIN, NuSMV, UPPAAL. Giới hạn: bùng nổ số trạng thái.

---

## Tóm tắt toàn chương (S121)

- **Mô hình**: basic block, CFG, DFG, SDF, FSM.
- **Biên dịch**: IR, tối ưu, lập lịch lệnh, liên kết, khởi động.
- **Phân tích**: WCET, IPET, đo đạc.
- **Kiểm thử và kiểm chứng**: bất biến, LTL, bao phủ, use case.

## Câu hỏi thảo luận và gợi ý trả lời

Năm câu hỏi dưới đây lấy từ slide 122; phần trả lời là gợi ý tự soạn để ôn tập.

### Câu 1: Vì sao phải chuyển về dạng gán đơn trước khi vẽ DFG

Khi một biến được gán nhiều lần, tên biến không đủ để xác định giá trị nào đang được dùng. Dạng gán đơn đổi mỗi lần gán thành một phiên bản mới (`X1`, `X2`) nên mỗi cạnh DFG chỉ ra đúng nguồn dữ liệu và thấy rõ lệnh nào độc lập.

### Câu 2: Vì sao giá trị lớn nhất đo được không phải là WCET

Phép đo chỉ chạy trên một số đầu vào và trạng thái cache hữu hạn, nên có thể không chạm tới đường đi dài nhất; số đo luôn nằm dưới hoặc bằng WCET thật. Phân tích tĩnh (IPET kèm mô hình vi kiến trúc) xét mọi đường hợp lệ nên cho cận trên an toàn, và có thể kết hợp đo đạc để hiệu chỉnh số chu kỳ từng khối.

### Câu 3: Ràng buộc bảo toàn luồng cho vòng for có một if bên trong

Gọi các khối: `B1` khởi tạo, `B2` kiểm tra điều kiện vòng, `B3` kiểm tra `if`, `B4` thân nhánh then, `B5` tăng biến đếm, `B6` thoát. Cấu trúc này giống `modexp`:

```text
x1 = 1, x6 = 1
x1 = d12
x2 = d12 + d52 = d23 + d26
x3 = d23 = d34 + d35
x4 = d34 = d45
x5 = d35 + d45 = d52
x6 = d26
```

Thêm cận vòng lặp, ví dụ `x3 ≤ n`.

### Câu 4: Yêu cầu cần LTL mà bất biến không viết được

Yêu cầu về tương lai như "mọi yêu cầu cuối cùng đều được đáp ứng": `G (request ⟹ F grant)`. Bất biến chỉ phát biểu tính chất đúng tại mỗi thời điểm nên không diễn đạt được "sẽ xảy ra sau này".

### Câu 5: Phủ câu lệnh 100% có đủ không

Không đủ. Ví dụ:

```c
d = 0;
if (c) {
  d = 2;
}
r = 10 / d;
```

Chạy với `c = true` phủ mọi câu lệnh nhưng không phát hiện lỗi chia cho 0 khi `c = false`. Cần phủ nhánh, và phủ MC/DC với phần mềm an toàn.

## Định hướng ôn tập (S123)

- Basic block, leader, CFG, DFG, gán đơn, đường găng, SDF và phương trình cân bằng, FSM mở rộng.
- Các giai đoạn biên dịch, tối ưu, phân bổ thanh ghi, hazard, linker script, startup code, `volatile`.
- WCET: năm yếu tố, IPET, ràng buộc luồng và ràng buộc logic, các phương pháp đo.
- Bất biến, LTL, mô hình chữ V, hộp đen/hộp trắng, bao phủ, use case → test case, quy trình gỡ lỗi.
- Bài tập Lee & Seshia: Chương 16 (lập ràng buộc IPET), Chương 13 (viết LTL), Chương 6 (cân bằng SDF).

Chương kế tiếp: Chương 6 - Hệ điều hành nhúng và RTOS.
