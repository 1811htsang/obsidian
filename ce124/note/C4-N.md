---
tags:
- ce124
- ghi-chu-mon-hoc
cap-nhat: 2026-12-28
---

# Chương 4: Phân tích các mạch khuếch đại BJT

> Trước: [[ce124/note/C3-N]] · Tiếp theo: chưa có note · Xem thêm: [[Xấp xỉ IE và IC khi phân tích BJT]] (khi nào được thay $I_E$ bằng $I_C$)

Tài liệu ôn tập môn Các Thiết Bị và Mạch Điện Tử (UIT-HCM, giảng viên Trịnh Lê Huy). Nội dung gồm mô hình tương đương của BJT, phân tích DC và AC cho mạch khuếch đại CE, CC, CB, và lời giải chi tiết các bài tập trong slide.

## Mục lục

- [1. Tổng quan chương](#1-tổng-quan-chương)
- [2. Kiến thức nền](#2-kiến-thức-nền)
- [3. Quy trình phân tích mạch khuếch đại](#3-quy-trình-phân-tích-mạch-khuếch-đại)
- [4. Mạch khuếch đại CE](#4-mạch-khuếch-đại-ce)
- [5. Mạch khuếch đại CC](#5-mạch-khuếch-đại-cc)
- [6. Mạch khuếch đại CB](#6-mạch-khuếch-đại-cb)
- [7. So sánh ba cấu hình](#7-so-sánh-ba-cấu-hình)
- [8. Bài tập có lời giải](#8-bài-tập-có-lời-giải)
- [9. Lỗi thường gặp](#9-lỗi-thường-gặp)
- [10. Câu hỏi tự kiểm tra](#10-câu-hỏi-tự-kiểm-tra)
- [11. Bảng tổng hợp kết quả](#11-bảng-tổng-hợp-kết-quả)

## 1. Tổng quan chương

Chương này trả lời hai câu hỏi chính:

1. Phân cực DC: chọn và tính điểm làm việc tĩnh Q (`IE`, `IC`, `VE`, `VB`, `VC`, `VCE`) để BJT luôn ở vùng tuyến tính (vùng khuếch đại).
2. Phân tích AC tín hiệu nhỏ: tính các thông số của mạch khuếch đại gồm `Rin(base)`, `Rin`, `Rout`, `Av`, `Ai`, `Ap`.

Cấu trúc slide:

- Mạch tương đương của BJT (slide 3).
- Mạch khuếch đại CE, gồm phân tích DC (slide 4), phân tích AC (slide 5) và 3 bài tập (slide 6, 7, 8).
- Mạch khuếch đại CC, gồm công thức DC, AC và 2 bài tập (slide 10, 11).
- Bài kiểm tra 20 phút (load line, điểm Q) và bài kiểm tra 15 phút.

## 2. Kiến thức nền

### 2.1. Các dòng điện trong BJT NPN

```text
IE = IC + IB
IC = βDC × IB
IE = (βDC + 1) × IB ≈ IC   (vì βDC lớn)
```

Chi tiết về mức sai số và các trường hợp không được xấp xỉ: [[Xấp xỉ IE và IC khi phân tích BJT]].

- Điều kiện vùng khuếch đại (active): mối nối BE phân cực thuận, mối nối BC phân cực ngược.
- Với BJT silicon, `VBE ≈ 0,7 V` (nếu đề không cho giá trị khác). Chi tiết: [[Giá trị VBE và VCE khi phân tích BJT]].
- Điều kiện kiểm tra vùng khuếch đại: `VCE > VCE(sat)`, tức `VC > VB`. Nếu `VCE` nhỏ (khoảng dưới 0,2 V) thì BJT đã bão hòa.

### 2.2. Mạch tương đương AC của BJT (slide 3)

Các tham số r (r parameters):

| Tham số | Ý nghĩa |
| --- | --- |
| `αac` | Hệ số khuếch đại dòng AC, `Ic/Ie` |
| `βac` | Hệ số khuếch đại dòng AC, `Ic/Ib` |
| `r'e` | Điện trở emitter AC |
| `r'b` | Điện trở base AC |
| `r'c` | Điện trở collector AC |

Công thức quan trọng nhất của chương:

```text
r'e ≈ 25 mV / IE
```

- Mô hình đơn giản (dùng trong các bài tập): bỏ qua `r'b` và `r'c`.
- Nhìn từ cực B vào, mô hình gồm `r'e` mắc ở emitter và nguồn dòng phụ thuộc `αac·Ie ≈ βac·Ib` ở collector.
- `IE` dùng để tính `r'e` là dòng DC tại điểm Q, vì vậy phải phân tích DC trước khi phân tích AC.
- Tính VTH: giữ VCC, tháo base ra. R1 nối tiếp R2, lấy áp rơi trên R2.
- Tính RTH: tắt VCC, nhìn vào AB. R1 song song R2.
- RC, RE và transistor nằm ngoài phép tính Thevenin, chỉ dùng khi viết KVL.

Hình ảnh bên dưới minh họa mạch phân áp dùng để tính RTH cho mạch khuếch đại BJT:

```ascii
(VCC bị ngắt)                                  
    GND ───────── R1 ───┐                      
                        │                      
                        ●───── nút base (để hở)
                        │                      
    GND ───────── R2 ───┘  
```

Hình ảnh minh họa mạch phân áp dùng để tính VTH cho mạch khuếch đại BJT:

```ascii
                                       
                R1 ─── VCC                              
                │                      
                │                      
                │                      
GND ─── V_th ───●───── nút base (để hở)
                │                      
                │                      
                │                                
                R2 ─── GND             
```

Hình ảnh khái quát mạch tương đương thevenin:

![Tương đương Thevenin](/image/EC%20Thevenin.png)

### 2.3. Phân biệt βDC và βac

| Hệ số | Định nghĩa | Dùng trong |
| --- | --- | --- |
| `βDC` | `IC / IB` (tỉ số dòng một chiều) | Phân tích DC, tính `IE`, `VTH` |
| `βac` | `ΔIC / ΔIB` (tỉ số biến thiên) | Phân tích AC, tính `Rin(base)`, `Ai` |

Trong đề bài, hai giá trị này có thể khác nhau (ví dụ `βDC = 150`, `βac = 160`). Bài tập ở slide 8 cho `βDC = βac = 150`.

### 2.4. Vai trò của các tụ điện

| Tụ | Vị trí | Vai trò |
| --- | --- | --- |
| Tụ ghép vào (`C1`) | Giữa nguồn tín hiệu và base | Chặn DC của nguồn, chỉ cho AC đi qua |
| Tụ ghép ra (`C3`, `C2` ở CC) | Giữa collector (hoặc emitter) và tải `RL` | Chặn DC ra tải, chỉ cho AC đi qua |
| Tụ bypass (`C2` ở CE) | Song song với `RE` | Nối tắt `RE` ở AC, giúp tăng `Av` |

| CRITICAL |> Quy tắc khi phân tích:

- DC: tụ hở mạch, bỏ `RL` và nguồn tín hiệu.
- AC: tụ ngắn mạch, nguồn DC `VCC` nối đất AC.

### 2.5. Phân biệt DC và AC trong slide

Slide đánh dấu "Tín hiệu lớn" cho phần DC (xác định điểm làm việc) và "Tín hiệu nhỏ" cho phần AC (khuếch đại biên độ nhỏ quanh điểm Q). Điểm Q phải được đặt sao cho biên độ tín hiệu ra không bị méo.

## 3. Quy trình phân tích mạch khuếch đại

1. Vẽ mạch DC: hở mạch tất cả tụ, bỏ `RL`.
2. Tính `RTH` và `VTH` (định lý Thevenin cho mạch phân áp `R1`, `R2`).
3. Tính `IE`, sau đó `IC ≈ IE`, `VE`, `VB`, `VC`, `VCE`.
4. Kiểm tra BJT đang ở vùng khuếch đại (`VC > VB`).
5. Tính `r'e = 25 mV / IE`.
6. Vẽ mạch AC: ngắn mạch tụ, nối `VCC` xuống đất.
7. Tính `Rin(base)`, `Rin`, `Rout`, `Av`, `Ai`, `Ap`.

<!-- RMB
Rin(base) là điện trở nhìn từ chân base của BJT. Chỉ riêng transistor, βac × (r'e + Re)

Rin là điện trở nhìn từ nguồn tín hiệu, sau tụ C1 R1 ∥ R2 ∥ Rin(base)
-->

### 3.1. Công thức DC (phân cực bằng cầu phân áp)

```text
RTH = (R1 × R2) / (R1 + R2)
VTH = (R2 / (R1 + R2)) × VCC
IE  = (VTH − VBE) / (RE + RTH/βDC)
VE  = IE × RE
VB  = VE + VBE
VC  = VCC − IC × RC        (mạch CE)
VC  = VCC                  (mạch CC, collector nối thẳng VCC)
```

Nguồn gốc công thức `IE`: viết KVL vòng base - emitter. Vì sao `RTH` chỉ xuất hiện ở DC mà không ở AC: [[Vì sao RTH không cộng vào RE khi phân tích AC]].

```text
VTH = IB × RTH + VBE + IE × RE
IB  = IE / (βDC + 1) ≈ IE / βDC
=> IE = (VTH − VBE) / (RE + RTH/βDC)
```

### 3.2. Công thức AC tổng quát

```text
r'e         = 25 mV / IE
Rin(base)   = βac × (r'e + Re)        (Re là phần RE không được bypass)
Rin         = R1 ∥ R2 ∥ Rin(base)
Av          = Rc / (r'e + Re)         (Rc là điện trở tải AC ở collector)
Ai          = Ic / Iin
Ap          = Av × Ai
```

Trong đó `Rin` là điện trở vào của cả tầng (nhìn từ nguồn tín hiệu), còn `Rin(base)` chỉ là điện trở nhìn vào chân base. Lý do `R1 ∥ R2` không đi vào `Rin(base)`: [[Vì sao RTH không cộng vào RE khi phân tích AC]].

## 4. Mạch khuếch đại CE

### 4.1. Đặc điểm

- Tín hiệu vào ở base, tín hiệu ra ở collector, emitter là điểm chung (về AC).
- Hệ số khuếch đại áp cao.
- Hệ số khuếch đại dòng cao.
- Tín hiệu ra đảo pha 180° so với tín hiệu vào.

### 4.2. Công thức AC (slide 5)

Khi `RE` được bypass hoàn toàn bằng tụ (`Re = 0`):

```text
r'e       = 25 mV / IE
Rin(base) = βac × r'e
Rout      ≈ RC
Av        = RC / r'e
Ai        = Ic / Iin
Ap        = Av × Ai
```

### 4.3. Ảnh hưởng của tải RL

Khi có tải `RL` ghép qua tụ, điện trở tải AC ở collector là `RC ∥ RL`:

```text
Rc  = RC ∥ RL = (RC × RL) / (RC + RL)
Av' = Rc / r'e
```

`RL` không ảnh hưởng đến phân tích DC.

| CRITICAL |> Khi đề bài không cho `RL`, xem như không có tải. Khi đề cho `RL`, phải tính `Rc = RC ∥ RL` để tính `Av`. Ghi chú này áp dụng cho mạch CC.

### 4.4. Khi RE không được bypass

Nếu không có tụ bypass (như bài ở slide 6), `RE` xuất hiện trong mạch AC:

```text
Rin(base) = βac × (r'e + RE)
Av        = RC / (r'e + RE)
```

| CRITICAL |> Lưu lý rằng khi RE không bypass thì r'e != RE, vẫn tính r'e = 25 mV / IE. RE chỉ xuất hiện trong công thức tính Av và Rin(base).

Hệ quả:

- `Av` giảm mạnh (vì mẫu số lớn hơn `r'e` rất nhiều).
- `Rin(base)` tăng mạnh.
- Mạch ổn định hơn, ít phụ thuộc `r'e` (và do đó ít phụ thuộc nhiệt độ).
- Đây là sự đánh đổi giữa độ lợi và độ ổn định.

### 4.5. Ý nghĩa của Ai trong mạch CE

Dòng vào `Iin` tách thành hai nhánh: một phần đi vào mạng phân áp (`R1 ∥ R2`), phần còn lại vào base.

```text
Ib  = Iin × (R1 ∥ R2) / ((R1 ∥ R2) + Rin(base))
Ic  = βac × Ib
Ai  = Ic / Iin = βac × RTH / (RTH + Rin(base))
```

Vì phần dòng rẽ vào phân áp làm hao hụt, `Ai < βac`. Định nghĩa và các bẫy khi dùng `Ai`, `Av`, `Ap` xem [[Độ lợi Av Ai Ap của mạch khuếch đại BJT]].

Cách tính tương đương: `Ai = Av × Rin / Rc` (với `Rc` là điện trở tải AC ở collector khi tính `Ic`).

| CRITICAL |> Dùng Rin(base) chứ không dùng Rin để tính Ai. Vì Ai là tỉ số dòng vào và dòng ra, dòng vào là Iin (từ nguồn tín hiệu), còn Rin(base) chỉ là điện trở nhìn từ chân base của transistor.

## 5. Mạch khuếch đại CC

CC còn gọi là mạch lặp emitter (emitter follower).

### 5.1. Đặc điểm (slide 12)

- Hệ số khuếch đại áp gần bằng 1.
- Điện trở đầu vào lớn.
- Hệ số khuếch đại dòng cao.
- Tín hiệu ra cùng pha với tín hiệu vào.
- Điện trở ra nhỏ, thích hợp làm tầng đệm (buffer) để ghép tải nhỏ.

### 5.2. Công thức DC

Giống CE, nhưng collector nối thẳng `VCC`:

```text
IE = (VTH − VBE) / (RE + RTH/βDC)
VE = IE × RE
VB = VE + VBE
VC = VCC
VCE = VCC − VE
```

Mạch tương đương Thevenin như hình bên dưới:

![Mạch tương đương Thevenin](/image/CC%20Thevenin.png)

### 5.3. Công thức AC (slide 10)

```text
r'e         = 25 mV / IE
Re          = RE ∥ RL                    (điện trở emitter AC)
Rin(base)   = βac × (r'e + Re) ≈ βac × Re
Rin         = R1 ∥ R2 ∥ Rin(base)
Av          = Re / (r'e + Re) ≈ 1
Ai          = Ie / Iin
Ap          = Av × Ai ≈ Ai
Rout        = (Rs / βac) ∥ RE            (Rs là nội trở nguồn)
```

Ghi chú:

- Công thức `Rin(base) ≈ βac × Re` rất hữu ích: tải `Re` ở emitter được "nhân" lên `βac` lần khi nhìn từ base, nên `Rin` lớn.
- Vì `Av ≈ 1` nên `Ap ≈ Ai`.
- `Ai = Ie / Iin`. Có thể tính nhanh bằng `Ai = Av × Rin / Re`.

| CRITICAL |> Trong công thức Av, mạch EC lẫn mạch CC đều tham khảo nguyên tắc đầu ra có tải AC RL ở collector (CE) hoặc emitter (CC). Khi đề không cho RL, xem như không có tải. r'e vẫn phải có trong mẫu số Av, vì r'e là điện trở nhìn từ chân emitter của transistor.

## 6. Mạch khuếch đại CB

Slide của chương có liệt kê CB trong mục lục nhưng không có bài tập. Phần này chỉ là kiến thức mở rộng để so sánh.

- Tín hiệu vào ở emitter, tín hiệu ra ở collector, base là điểm chung (về AC).
- `Rin ≈ r'e` (rất nhỏ).
- `Av ≈ Rc / r'e` (lớn).
- `Ai ≈ 1` (chính xác là `αac`, hơi nhỏ hơn 1).
- Ra cùng pha với vào.
- Thường dùng ở mạch tần số cao.

## 7. So sánh ba cấu hình

| Tiêu chí | CE | CC | CB |
| --- | --- | --- | --- |
| Tín hiệu vào | Base | Base | Emitter |
| Tín hiệu ra | Collector | Emitter | Collector |
| Điểm chung | Emitter | Collector | Base |
| `Av` | Lớn | ≈ 1 | Lớn |
| `Ai` | Lớn | Lớn | ≈ 1 |
| `Ap` | Rất lớn | Trung bình | Trung bình |
| `Rin` | Trung bình | Lớn | Nhỏ |
| `Rout` | ≈ RC (lớn) | Nhỏ | ≈ RC (lớn) |
| Pha ra so với vào | Đảo 180° | Cùng pha | Cùng pha |
| Ứng dụng | Khuếch đại điện áp, dòng | Tầng đệm | Tần số cao |

## 8. Bài tập có lời giải

Quy ước chung: `VBE = 0,7 V`, `IC ≈ IE`, `r'e = 25 mV / IE`. Các kết quả được làm tròn hợp lý. Khi đề không cho `RL` (slide 4, 5, 6, 11) thì xem như không có tải.

### 8.1. Kiểm tra 20 phút: DC load line và điểm Q (slide 1)

Đề bài: mạch CE có `VCC = 10 V`, `RC = 450 Ω`, `RB = 10 kΩ`, `βDC = 100`, `VBB` biến đổi từ 0 đến 5 V. Cho họ đặc tuyến `IC - VCE` với `IB` từ 100 µA đến 600 µA. Yêu cầu:

- Vẽ đường DC load line và xác định điểm Q để mạch khuếch đại tuyến tính với tín hiệu vào `Ipp = 400 µA`.
- Đưa ra giải pháp nếu không xác định được điểm Q.

#### Bước 1: Vẽ đường tải DC

Phương trình đường tải DC (KVL vòng collector):

```text
VCE = VCC − IC × RC
```

Hai điểm đặc trưng:

| Điểm | Điều kiện | Tọa độ |
| --- | --- | --- |
| Ngắt (cutoff) | `IC = 0` | `VCE = VCC = 10 V` |
| Bão hòa (saturation) | `VCE = 0` | `IC = VCC / RC = 10 / 450 ≈ 22,2 mA` |

Nối hai điểm (10 V, 0) và (0, 22,2 mA) trên đồ thị ta được đường tải DC.

#### Bước 2: Đọc đặc tuyến

Từ đồ thị (vùng phẳng, `VCE` từ khoảng 1,2 V trở lên):

| `IB` | `IC` (đọc từ đồ thị) |
| --- | --- |
| 100 µA | ≈ 7,5 mA |
| 200 µA | ≈ 17,5 mA |
| 300 µA | ≈ 27,5 mA |
| 400 µA | ≈ 37,5 mA |
| 500 µA | ≈ 47,5 mA |
| 600 µA | ≈ 57 mA |

| CRITICAL |> Giá trị IC là lấy từ điểm DC loadline cắt với đặc tuyến tương ứng của IB. Giá trị IC đọc từ đồ thị có thể khác với tính toán lý thuyết (IC = βDC × IB) vì βDC thay đổi theo dòng và nhiệt độ.

Nhận xét: đồ thị cho `β` khoảng 90 đến 95, hơi nhỏ hơn `βDC = 100` ghi trong đề. Khi vẽ load line trên đồ thị, ta dùng số liệu đọc từ đặc tuyến.

#### Bước 3: Xét điều kiện Ipp = 400 µA

`Ipp = 400 µA` nghĩa là `IB` dao động ±200 µA quanh `IBQ`.

- Điều kiện không bị cắt: `IBmin = IBQ − 200 µA ≥ 0`, suy ra `IBQ ≥ 200 µA`.
- Khi đó `IBmax = IBQ + 200 µA ≥ 400 µA`, tương ứng `IC ≈ 37,5 mA`.
- Nhưng dòng `IC` lớn nhất mà đường tải cho phép chỉ là `22,2 mA`.

Kết luận: không có điểm Q nào thỏa mãn. Tại `IB = 200 µA` thì `IC ≈ 17,5 mA` và `VCE = 10 − 17,5 mA × 450 Ω ≈ 2,1 V` (còn trong vùng khuếch đại), nhưng khi `IB` tăng lên 300 µA trở đi, `IC` bị giới hạn bởi bão hòa, đỉnh dương của tín hiệu ra bị cắt (méo).

#### Bước 4: Các giải pháp

Giải pháp 1: giảm `RC` (đổi sang điện trở nhỏ hơn).

- Cần đường tải đi qua vùng `IB = 400 µA` ở `VCE` lớn hơn đầu gối đặc tuyến (khoảng 1,2 V): `RC ≤ (10 − 1,2) / 37,5 mA ≈ 235 Ω`.
- Chọn `RC = 220 Ω` (giá trị chuẩn): `ISAT = 10 / 220 ≈ 45,5 mA`.
- Chọn Q tại `IBQ = 200 µA`: `ICQ ≈ 17,5 mA`, `VCEQ = 10 − 17,5 mA × 220 Ω ≈ 6,15 V`.
- Khi `IB = 400 µA`: `IC ≈ 37,5 mA`, `VCE ≈ 1,75 V` (vẫn trên đầu gối). Khi `IB = 0`: `VCE = 10 V`.
- Tính `VBB` cho điểm Q: `VBB = IBQ × RB + VBE = 200 µA × 10 kΩ + 0,7 = 2,7 V` (nằm trong khoảng 0 đến 5 V của biến trở).

Giải pháp 2: tăng `VCC`, giữ `RC = 450 Ω`.

- Cần `VCC ≥ 1,2 V + 37,5 mA × 450 Ω ≈ 18,1 V`.
- Chọn `VCC = 20 V`: `ISAT = 20 / 450 ≈ 44,4 mA`.
- Điểm Q tại `IBQ = 200 µA`: `ICQ ≈ 17,5 mA`, `VCEQ = 20 − 17,5 mA × 450 Ω ≈ 12,1 V`.
- Khi `IB = 400 µA`: `VCE = 20 − 37,5 mA × 450 Ω ≈ 3,1 V` (còn trong vùng khuếch đại).

Giải pháp 3: giảm biên độ tín hiệu vào.

- Với `RC = 450 Ω`, `VCC = 10 V`, `IB` tối đa còn trong vùng khuếch đại khoảng 200 đến 230 µA.
- Chọn `IBQ = 100 µA`, dao động ±100 µA (tức `Ipp ≈ 200 µA`): `ICQ ≈ 7,5 mA`, `VCEQ = 10 − 7,5 mA × 450 Ω ≈ 6,6 V`, `VBB = 100 µA × 10 kΩ + 0,7 = 1,7 V`.

Giải pháp 4 (thêm một tầng, nếu cần giữ nguyên cả nguồn lẫn tải): dùng transistor có dòng cực đại lớn hơn hoặc ghép thêm tầng đệm để giảm yêu cầu dòng.

### 8.2. Slide 4 và 5, kiểm tra 15 phút (câu 1): CE có tụ bypass

Thông số: `VCC = 12 V`, `R1 = 22 kΩ`, `R2 = 6,8 kΩ`, `RC = 1,0 kΩ`, `RE = 560 Ω` (có tụ bypass), `βDC = 150`, `βac = 160`, `Vs = 10 mV`. Không cho `RL`.

#### Phần DC (tính IE, IC, VE, VB, VC)

```text
RTH = (22k × 6,8k) / (22k + 6,8k) = 5,194 kΩ
VTH = (6,8k / 28,8k) × 12 = 2,833 V
IE  = (2,833 − 0,7) / (560 + 5194/150)
    = 2,133 / (560 + 34,6) = 2,133 / 594,6
    = 3,59 mA
IC  ≈ IE = 3,59 mA
VE  = 3,59 mA × 560 = 2,01 V
VB  = 2,01 + 0,7 = 2,71 V
VC  = 12 − 3,59 mA × 1k = 8,41 V
```

Kết quả:

| Đại lượng | Giá trị |
| --- | --- |
| `IE` | ≈ 3,59 mA |
| `IC` | ≈ 3,59 mA |
| `VE` | ≈ 2,01 V |
| `VB` | ≈ 2,71 V |
| `VC` | ≈ 8,41 V |
| `VCE` | ≈ 6,40 V (BJT ở vùng khuếch đại) |

Ghi chú về slide 9: hình minh họa ghi `VB = 2,83 V`, `VE = 2,13 V`, `VC = 8,20 V`. Đây là kết quả gần đúng khi bỏ qua `RTH/βDC` và lấy `VB ≈ VTH`. Đáp án chính xác theo công thức `IE` có kèm `RTH/βDC` là kết quả ở bảng trên; hai kết quả chênh nhau không nhiều. Nếu đề kiểm tra dùng công thức ở slide 4 thì dùng kết quả của bảng trên.

#### Phần AC (tính Rin(base), Rin, Av, Ai, Ap)

```text
r'e       = 25 mV / 3,59 mA = 6,97 Ω
Rin(base) = βac × r'e = 160 × 6,97 = 1,115 kΩ
Rin       = R1 ∥ R2 ∥ Rin(base) = 5,194k ∥ 1,115k = 918 Ω
Av        = RC / r'e = 1000 / 6,97 = 143,5
Ai        = βac × RTH / (RTH + Rin(base))
          = 160 × 5,194 / (5,194 + 1,115) = 131,7
Ap        = Av × Ai = 143,5 × 131,7 ≈ 18 900
Rout      ≈ RC = 1 kΩ
```

Kiểm tra: với `Vs = 10 mV`, `Vout ≈ 143,5 × 10 mV ≈ 1,4 V` (đỉnh), nhỏ hơn mức dư địa của `VC` (từ 8,41 V có thể dao động lên đến 12 V hoặc xuống gần `VE`), nên tín hiệu không bị cắt. Pha ra đảo so với vào.

Nếu có `RL`: thay `RC` bằng `RC ∥ RL` khi tính `Av`.

### 8.3. Slide 6: CE không bypass RE

Thông số: `VCC = 15 V`, `R1 = 22 kΩ`, `R2 = 4,7 kΩ`, `RC = 2,2 kΩ`, `RE = 1,0 kΩ` (không có tụ bypass), `βDC = 90`, `βac = 100`.

#### Phần DC

```text
RTH = (22k × 4,7k) / 26,7k = 3,873 kΩ
VTH = (4,7k / 26,7k) × 15 = 2,640 V
IE  = (2,640 − 0,7) / (1000 + 3873/90)
    = 1,940 / (1000 + 43,0) = 1,86 mA
IC  ≈ 1,86 mA
VE  = 1,86 mA × 1k = 1,86 V
VB  = 1,86 + 0,7 = 2,56 V
VC  = 15 − 1,86 mA × 2,2k = 10,91 V
```

| Đại lượng | Giá trị |
| --- | --- |
| `IE`, `IC` | ≈ 1,86 mA |
| `VE` | ≈ 1,86 V |
| `VB` | ≈ 2,56 V |
| `VC` | ≈ 10,91 V |
| `VCE` | ≈ 9,05 V |

#### Phần AC

Vì `RE` không được bypass nên `Re = RE = 1 kΩ` xuất hiện trong mạch AC.

```text
r'e       = 25 mV / 1,86 mA = 13,4 Ω
Rin(base) = βac × (r'e + RE) = 100 × (13,4 + 1000) = 101,3 kΩ
Rin       = R1 ∥ R2 ∥ Rin(base) = 3,873k ∥ 101,3k = 3,73 kΩ
Av        = RC / (r'e + RE) = 2200 / 1013,4 = 2,17
Ai        = βac × RTH / (RTH + Rin(base))
          = 100 × 3,873 / (3,873 + 101,3) = 3,68
Ap        = Av × Ai = 2,17 × 3,68 ≈ 8,0
```

Nhận xét: không bypass `RE` làm `Av` giảm từ hàng trăm xuống còn khoảng 2, đổi lại `Rin(base)` tăng lên hơn 100 kΩ.

### 8.4. Slide 7: CE có tải RL

Thông số: `VCC = 18 V`, `R1 = 47 kΩ`, `R2 = 12 kΩ`, `RC = 3,3 kΩ`, `RE = 1,0 kΩ` (có bypass `C2`), `RL = 10 kΩ`, `βDC = 75`, `βac = 70`.

#### Phần giải DC

```text
RTH = (47k × 12k) / 59k = 9,559 kΩ
VTH = (12k / 59k) × 18 = 3,661 V
IE  = (3,661 − 0,7) / (1000 + 9559/75)
    = 2,961 / (1000 + 127,5) = 2,63 mA
IC  ≈ 2,63 mA
VE  = 2,63 mA × 1k = 2,63 V
VB  = 2,63 + 0,7 = 3,33 V
VC  = 18 − 2,63 mA × 3,3k = 9,33 V
```

| Đại lượng | Giá trị |
| --- | --- |
| `IE`, `IC` | ≈ 2,63 mA |
| `VE` | ≈ 2,63 V |
| `VB` | ≈ 3,33 V |
| `VC` | ≈ 9,33 V |
| `VCE` | ≈ 6,71 V |

#### Phần giải AC

```text
r'e       = 25 mV / 2,63 mA = 9,52 Ω
Rin(base) = βac × r'e = 70 × 9,52 = 666 Ω
Rin       = R1 ∥ R2 ∥ Rin(base) = 9,559k ∥ 666 = 623 Ω
Rc        = RC ∥ RL = 3,3k ∥ 10k = 2,48 kΩ
Av        = Rc / r'e = 2481 / 9,52 = 260,7
Ai        = Ic / Iin = βac × RTH / (RTH + Rin(base)) = 70 × 9,559 / (9,559 + 666) = 65,4
Ap        = Av × Ai = 260,7 × 65,4 ≈ 17 000   (theo công thức slide)
```

Ghi chú về tải: dòng `Ic` tính ở trên là dòng collector. Dòng thực sự chảy vào tải `RL` nhỏ hơn, vì `Ic` chia giữa `RC` và `RL`:

```text
Iload = Ic × RC / (RC + RL)
Ai(tải) = 65,4 × 3,3 / 13,3 = 16,2
Ap(tải) = Av × Ai(tải) ≈ 260,7 × 16,2 ≈ 4 230
```

Khi làm bài, dùng định nghĩa mà giảng viên yêu cầu (slide dùng `Ai = Ic / Iin`). Khi cần công suất thực tế đưa ra tải thì dùng `Ai(tải)`.

### 8.5. Slide 8: biến trở RE từ 0 đến 100 Ω

Thông số: `VCC = 8 V`, `R1 = 12 kΩ`, `R2 = 3,3 kΩ`, `RC = 330 Ω`, biến trở `RE = 100 Ω` (con trượt nối tụ `C2 = 100 µF` xuống đất), `βDC = βac = 150`.

Cách hiểu mạch:

- Về DC, tụ `C2` hở mạch nên toàn bộ 100 Ω của biến trở nằm giữa emitter và đất: `RE(DC) = 100 Ω`, không đổi.
- Về AC, tụ `C2` nối tắt phần biến trở từ con trượt xuống đất. Phần từ emitter đến con trượt, ký hiệu `Re`, không được bypass và biến thiên từ 0 đến 100 Ω.
- `Re = 0` khi con trượt ở sát emitter (bypass toàn bộ), `Re = 100 Ω` khi con trượt ở sát đất (không bypass gì).

#### Phần DC (không phụ thuộc vị trí con trượt)

```text
RTH = (12k × 3,3k) / 15,3k = 2,588 kΩ
VTH = (3,3k / 15,3k) × 8 = 1,726 V
IE  = (1,726 − 0,7) / (100 + 2588/150)
    = 1,0255 / (100 + 17,25) = 8,75 mA
IC  ≈ 8,75 mA
VE  = 8,75 mA × 100 = 0,875 V
VB  = 0,875 + 0,7 = 1,575 V
VC  = 8 − 8,75 mA × 330 = 5,11 V
```

| Đại lượng | Giá trị |
| --- | --- |
| `IE`, `IC` | ≈ 8,75 mA |
| `VE` | ≈ 0,875 V |
| `VB` | ≈ 1,575 V |
| `VC` | ≈ 5,11 V |
| `VCE` | ≈ 4,24 V |

#### Phần AC theo Re

`r'e = 25 mV / 8,75 mA = 2,86 Ω`. Các công thức:

```text
Rin(base) = βac × (r'e + Re)
Rin       = RTH ∥ Rin(base)
Av        = RC / (r'e + Re)
Ai        = βac × RTH / (RTH + Rin(base))
Ap        = Av × Ai
```

| `Re` (Ω) | `Rin(base)` | `Rin` | `Av` | `Ai` | `Ap` |
| --- | --- | --- | --- | --- | --- |
| 0 | 429 Ω | 368 Ω | 115,4 | 128,7 | ≈ 14 900 |
| 25 | 4,18 kΩ | 1,60 kΩ | 11,9 | 57,4 | ≈ 680 |
| 50 | 7,93 kΩ | 1,95 kΩ | 6,2 | 36,9 | ≈ 230 |
| 75 | 11,7 kΩ | 2,12 kΩ | 4,2 | 27,2 | ≈ 115 |
| 100 | 15,4 kΩ | 2,22 kΩ | 3,2 | 21,6 | ≈ 69 |

Kết luận:

- Tăng `Re`: `Rin` tăng, `Av`, `Ai`, `Ap` giảm.
- `Re = 0` cho độ lợi lớn nhất nhưng độ lợi phụ thuộc nhiều vào `r'e` (nhạy với nhiệt độ).
- Biến trở này cho phép điều chỉnh độ lợi của tầng khuếch đại.

### 8.6. Slide 10: CC với BJT 2N3904

Thông số: `VCC = 10 V`, `R1 = 18 kΩ`, `R2 = 51 kΩ`, `RE = 470 Ω`, `RL = 470 Ω`, `Vin = 3 V rms`, BJT 2N3904.

Đề không cho `β`. Giả sử `βDC = βac = 100` (giá trị điển hình của 2N3904; datasheet cho `hFE` trong khoảng 100 đến 300). Cần ghi rõ giả thiết này khi làm bài.

#### Phần trình bày DC

```text
RTH = (18k × 51k) / 69k = 13,30 kΩ
VTH = (51k / 69k) × 10 = 7,391 V
IE  = (7,391 − 0,7) / (470 + 13304/100)
    = 6,691 / (470 + 133,0) = 11,1 mA
IC  ≈ 11,1 mA
VE  = 11,1 mA × 470 = 5,22 V
VB  = 5,22 + 0,7 = 5,92 V
VC  = VCC = 10 V
```

| Đại lượng | Giá trị |
| --- | --- |
| `IE`, `IC` | ≈ 11,1 mA |
| `VE` | ≈ 5,22 V |
| `VB` | ≈ 5,92 V |
| `VC` | = 10 V |
| `VCE` | ≈ 4,78 V |

#### Phần trình bày AC

```text
r'e       = 25 mV / 11,1 mA = 2,25 Ω
Re        = RE ∥ RL = 470 ∥ 470 = 235 Ω
Rin(base) = βac × (r'e + Re) = 100 × 237,25 = 23,7 kΩ
Rin       = R1 ∥ R2 ∥ Rin(base) = 13,30k ∥ 23,7k = 8,52 kΩ
Av        = Re / (r'e + Re) = 235 / 237,25 = 0,99
Ai        = Ie / Iin = Av × Rin / Re = 0,99 × 8520 / 235 = 35,9
Ap        ≈ Av × Ai ≈ 35,6
```

Kiểm tra độ méo: biên độ đỉnh của `Vin` là `3 × √2 ≈ 4,24 V`, tín hiệu ra đỉnh khoảng 4,2 V. Dòng emitter AC đỉnh khoảng `4,2 V / 235 Ω ≈ 18 mA`, lớn hơn `IEQ = 11,1 mA`. BJT sẽ bị ngắt ở nửa chu kỳ âm, tín hiệu ra bị cắt. Biên độ ra tối đa không méo (phía âm) khoảng `IEQ × Re ≈ 2,6 V` đỉnh. Nếu muốn khuếch đại nguyên vẹn tín hiệu 3 V rms cần tăng `IEQ` (giảm `R1`, `R2` hoặc `RE`).

### 8.7. Slide 11 và kiểm tra 15 phút (câu 2): CC phân cực đơn giản

Thông số: `VCC = 5,5 V`, `R1 = 10 kΩ`, `R2 = 4,7 kΩ`, `RE = 1,0 kΩ`, `βDC = 90`, `βac = 100`. Không có `RL`.

#### Phần luận giải DC

```text
RTH = (10k × 4,7k) / 14,7k = 3,197 kΩ
VTH = (4,7k / 14,7k) × 5,5 = 1,759 V
IE  = (1,759 − 0,7) / (1000 + 3197/90)
    = 1,0585 / (1000 + 35,5) = 1,02 mA
IC  ≈ 1,02 mA
VE  = 1,02 mA × 1k = 1,02 V
VB  = 1,02 + 0,7 = 1,72 V
VC  = VCC = 5,5 V
```

| Đại lượng | Giá trị |
| --- | --- |
| `IE`, `IC` | ≈ 1,02 mA |
| `VE` | ≈ 1,02 V |
| `VB` | ≈ 1,72 V |
| `VC` | = 5,5 V |
| `VCE` | ≈ 4,48 V |

#### Phần luận giải AC

```text
r'e       = 25 mV / 1,02 mA = 24,5 Ω
Re        = RE = 1 kΩ                       (không có RL)
Rin(base) = βac × (r'e + Re) = 100 × 1024,5 = 102,4 kΩ
Rin       = R1 ∥ R2 ∥ Rin(base) = 3,197k ∥ 102,4k = 3,10 kΩ
Av        = Re / (r'e + Re) = 1000 / 1024,5 = 0,976
Ai        = Av × Rin / Re = 0,976 × 3100 / 1000 = 3,03
Ap        = Av × Ai ≈ 2,95
```

## 9. Lỗi thường gặp

1. Dùng `βac` thay cho `βDC` khi tính `IE` (hoặc ngược lại khi tính `Rin(base)`, `Ai`).
2. Quên cộng `RTH/βDC` vào mẫu số của `IE`, dẫn đến kết quả lệch so với đáp án chính xác.
3. Quên bỏ tụ và `RL` khi phân tích DC, hoặc quên ngắn mạch tụ khi phân tích AC.
4. Dùng `Av = RC / r'e` trong khi `RE` không được bypass. Phải dùng `Av = RC / (r'e + RE)`.
5. Quên song song `RC` với `RL` khi mạch có tải.
6. Quên tính `RTH = R1 ∥ R2` vào `Rin`, chỉ lấy `Rin(base)`.
7. Nhầm `VC` của mạch CC: collector nối trực tiếp `VCC` nên `VC = VCC`, không trừ `IC × RC`.
8. Nhầm đơn vị: `25 mV / IE` cho kết quả ohm khi `IE` tính bằng ampe (ví dụ `25 mV / 3,59 mA = 6,97 Ω`).
9. Vẽ load line sai điểm: điểm ngắt là `VCE = VCC`, điểm bão hòa là `IC = VCC / RC`.
10. Quên kiểm tra tín hiệu ra có bị cắt (clipping) hay không khi tín hiệu vào lớn.

## 10. Câu hỏi tự kiểm tra

1. Công thức tính `r'e` là gì? Vì sao phải phân tích DC trước khi phân tích AC?
2. Phân biệt `βDC` và `βac`. Mỗi loại dùng ở đâu?
3. Tụ bypass có tác dụng gì? Điều gì xảy ra với `Av` nếu bỏ tụ bypass?
4. Vì sao `Rin(base)` của mạch CC lớn hơn nhiều so với CE?
5. Vì sao `Av` của mạch CC gần bằng 1 nhưng `Ai` vẫn lớn?
6. Trong mạch CE, tín hiệu ra lệch pha bao nhiêu độ so với tín hiệu vào? Còn mạch CC?
7. Cho `ISAT = 22 mA`, cần dao động `IB` là ±200 µA với `β = 90`. Điểm Q có tồn tại không? Nêu cách khắc phục.
8. Khi `RL` được ghép vào mạch CE, thông số nào thay đổi (DC hay AC)?
9. Biến trở `RE` (có con trượt nối tụ bypass) tăng dần thì `Rin`, `Av` thay đổi thế nào?
10. Nêu ứng dụng điển hình của CE, CC, CB.

Gợi ý đáp án ngắn:

- Câu 7: không tồn tại, vì `IBQ ≥ 200 µA` kéo theo `IB` đỉnh 400 µA, `IC ≈ 36 mA > 22 mA`. Giải pháp: giảm `RC`, tăng `VCC`, hoặc giảm biên độ vào.
- Câu 9: `Rin` tăng, `Av` giảm.

## 11. Bảng tổng hợp kết quả

### 11.1. Phân tích DC

| Bài | `IE` (mA) | `VE` (V) | `VB` (V) | `VC` (V) | `VCE` (V) |
| --- | --- | --- | --- | --- | --- |
| CE slide 4, 5, 14 | 3,59 | 2,01 | 2,71 | 8,41 | 6,40 |
| CE slide 6 | 1,86 | 1,86 | 2,56 | 10,91 | 9,05 |
| CE slide 7 | 2,63 | 2,63 | 3,33 | 9,33 | 6,71 |
| CE slide 8 | 8,75 | 0,875 | 1,575 | 5,11 | 4,24 |
| CC slide 10 (giả sử β = 100) | 11,1 | 5,22 | 5,92 | 10 | 4,78 |
| CC slide 11, 15 | 1,02 | 1,02 | 1,72 | 5,5 | 4,48 |

### 11.2. Phân tích AC

| Bài | `r'e` (Ω) | `Rin(base)` | `Rin` | `Av` | `Ai` | `Ap` |
| --- | --- | --- | --- | --- | --- | --- |
| CE slide 5 | 6,97 | 1,115 kΩ | 918 Ω | 143,5 | 131,7 | ≈ 18 900 |
| CE slide 6 | 13,4 | 101,3 kΩ | 3,73 kΩ | 2,17 | 3,68 | ≈ 8,0 |
| CE slide 7 (có RL) | 9,52 | 666 Ω | 623 Ω | 260,7 | 65,4 | ≈ 17 000 |
| CC slide 10 | 2,25 | 23,7 kΩ | 8,52 kΩ | 0,99 | 35,9 | ≈ 35,6 |
| CC slide 11, 15 | 24,5 | 102,4 kΩ | 3,10 kΩ | 0,976 | 3,03 | ≈ 2,95 |

### 11.3. Công thức cần nhớ

```text
RTH = R1∥R2         VTH = R2/(R1+R2) × VCC
IE  = (VTH − 0,7) / (RE + RTH/βDC)
r'e = 25 mV / IE
CE  : Rin(base) = βac(r'e + Re)   Av = Rc/(r'e + Re)
CC  : Rin(base) = βac(r'e + Re)   Av = Re/(r'e + Re) ≈ 1
Rin = R1 ∥ R2 ∥ Rin(base)
Ai  = Ic/Iin  (CE)       Ai = Ie/Iin  (CC)
Ap  = Av × Ai
```
