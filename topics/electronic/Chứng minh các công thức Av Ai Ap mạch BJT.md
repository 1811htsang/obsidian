# Chứng minh các công thức Av, Ai, Ap của mạch khuếch đại BJT

## 0. Giả thiết và quan hệ cơ bản

Dùng mô hình tín hiệu nhỏ ở slide 3, bỏ qua `r'b` và `r'c`. Dưới đây chỉ xét độ lớn (bỏ dấu âm của pha đảo).

```text
ic = αac × ie ≈ ie                  (αac = βac/(βac+1) ≈ 1)
ic = βac × ib
ie = ic + ib = (βac + 1) × ib ≈ βac × ib
```

Hai kết luận được dùng xuyên suốt:

- Dòng emitter xoay chiều `ie` chảy qua `r'e` (và `Re` nếu `RE` không bị bypass), nên điện áp tại base là `vb = ie × (r'e + Re)`.
- Phía collector, dòng `ic` chảy qua điện trở tải AC `Rc`, nên `vout = ic × Rc`, với `Rc = RC` khi không có `RL` và `Rc = RC ∥ RL` khi có `RL`.

## 1. Chứng minh Av của mạch CE

Nguồn tín hiệu ép trực tiếp điện áp vào base, nên `vin = vb`. Với `RE` được bypass (`Re = 0`):

```text
vin  = ie × r'e
vout = ic × Rc ≈ ie × Rc

Av = vout / vin = (ie × Rc) / (ie × r'e) = Rc / r'e
```

`ie` triệt tiêu giữa tử và mẫu, nên `Av` không phụ thuộc `βac` và `Rin`. Khi không có `RL` thì `Rc = RC` và `Av = RC/r'e` (công thức slide 5).

Nếu `RE` không được bypass (slide 6), `vin = ie × (r'e + RE)` nên:

```text
Av = RC / (r'e + RE)
```

Kiểm tra slide 4 và 5: `1000 / 6,97 = 143,5`.

## 2. Chứng minh Rin(base) và Rin

Từ định nghĩa điện trở vào của chân base:

```text
Rin(base) = vb / ib = ie × (r'e + Re) / ib
          = (βac + 1) × (r'e + Re)
          ≈ βac × (r'e + Re)
```

Nhìn từ nguồn, `R1 ∥ R2 = RTH` nối song song với `Rin(base)` (cùng chịu `vin`), nên:

```text
Rin = RTH ∥ Rin(base) = RTH × Rin(base) / (RTH + Rin(base))
```

## 3. Chứng minh Ai của mạch CE

Theo slide, `Ai = ic / iin`. Dòng `iin` chia thành hai nhánh tại nút base: `RTH` và `Rin(base)`. Hai nhánh cùng điện áp `vin` nên chia dòng theo tỉ lệ nghịch với điện trở:

```text
ib = iin × RTH / (RTH + Rin(base))
ic = βac × ib

Ai = ic / iin = βac × RTH / (RTH + Rin(base))        (dạng 1)
```

Từ dạng 1 suy ra các dạng gọn hơn.

Dạng 2: `Ai = Av × Rin / Rc`. Dòng `ic = vout / Rc` và `iin = vin / Rin` (chiều dòng không quan trọng ở đây, chỉ xét độ lớn), nên:

```text
Ai = (vout / Rc) / (vin / Rin) = (vout / vin) × (Rin / Rc) = Av × Rin / Rc
```

Dạng 3: `Ai = Rin / r'e`, khi `Re = 0` và không có `RL`. Thay `Av = RC/r'e` vào dạng 2 với `Rc = RC`:

```text
Ai = (RC / r'e) × (Rin / RC) = Rin / r'e
```

Chứng minh dạng 3 khớp dạng 1 (để kiểm tra tính nhất quán), dùng `Rin = RTH × Rin(base) / (RTH + Rin(base))` và `Rin(base) = βac × r'e`:

```text
Rin / r'e = RTH × βac × r'e / [(RTH + Rin(base)) × r'e]
          = βac × RTH / (RTH + Rin(base))
```

Đúng bằng dạng 1. Số liệu slide 4 và 5:

```text
Dạng 1: 160 × 5,194k / (5,194k + 1,115k) = 131,7
Dạng 3: 918 / 6,97 = 131,7
```

Với `RL` (slide 7), `Ai = ic/iin` vẫn dùng dạng 2 với `Rc = RC ∥ RL`. Còn dòng thực chảy vào tải là:

```text
Ai(tải) = iload / iin = (vout / RL) / (vin / Rin) = Av × Rin / RL
```

Hai giá trị liên hệ bởi `iload = ic × RC / (RC + RL)` (chia dòng giữa `RC` và `RL`).

## 4. Chứng minh Ap

Hệ số khuếch đại công suất là tỉ số công suất ra trên công suất vào. Với tín hiệu hình sin (dùng cùng một loại giá trị, ví dụ cùng rms), công suất bằng điện áp nhân dòng điện:

```text
Ap = Pout / Pin = (vout × iout) / (vin × iin)
   = (vout / vin) × (iout / iin)
   = Av × Ai
```

Từ dạng 2 và dạng 3 của `Ai`, với `Re = 0` và không có `RL`:

```text
Ap = Av × Ai = (RC / r'e) × (Rin / r'e) = RC × Rin / r'e²
```

Kiểm tra slide 4 và 5: `1000 × 918 / 6,97² = 918 000 / 48,6 ≈ 18 900`, khớp `143,5 × 131,7 = 18 900`.

Chú ý khi có `RL`: nếu dùng `Ai = ic/iin` theo slide thì `Ap = Av × Ai ≈ 17 000` (slide 7). Để ra công suất thật sự đưa vào tải phải dùng `Ai(tải)`, cho `Ap(tải) = Av × Ai(tải) ≈ 4 230`.

## 5. Chứng minh cho mạch CC

Ở CC, tín hiệu vào ở base, tín hiệu ra lấy ở emitter trên `Re = RE ∥ RL`.

`Av`:

```text
vin  = vb   = ie × (r'e + Re)
vout = ie × Re

Av = vout / vin = Re / (r'e + Re)
```

Vì `r'e ≪ Re` (vài ôm so với hàng trăm ôm đến hàng kΩ), `Av` nhỏ hơn 1 một chút và xấp xỉ 1. Đây là lý do mạch CC có `Av ≈ 1` và tín hiệu ra cùng pha tín hiệu vào, theo sát điện áp ở emitter.

`Rin(base)`: chứng minh giống mục 2, `Rin(base) ≈ βac × (r'e + Re) ≈ βac × Re`. Điện trở ở emitter được nhân `βac` lần khi nhìn từ base, nên `Rin` lớn.

`Ai`: slide định nghĩa `Ai = ie / iin`, trong đó `ie = vout / Re`:

```text
Ai = (vout / Re) / (vin / Rin) = Av × Rin / Re
```

`Ap`:

```text
Ap = Av × Ai ≈ Ai        (vì Av ≈ 1)
```

Kiểm tra slide 11 (`Av = 0,976`, `Rin = 3,10 kΩ`, `Re = 1 kΩ`): `Ai = 0,976 × 3100 / 1000 = 3,03`, `Ap ≈ 2,95`.

## 6. Bảng tóm tắt các dạng gọn

| Mạch | `Av` | `Ai` | `Ap` |
| --- | --- | --- | --- |
| CE, bypass, không `RL` | `RC / r'e` | `βac × RTH/(RTH + Rin(base))` hoặc `Rin / r'e` | `RC × Rin / r'e²` |
| CE, có `RL` (slide 7) | `Rc / r'e`, với `Rc = RC ∥ RL` | `Av × Rin / Rc` (`Ic/Iin`) hoặc `Av × Rin / RL` (dòng qua tải) | `Av × Ai` |
| CE, không bypass (slide 6) | `RC / (r'e + RE)` | `βac × RTH/(RTH + Rin(base))` | `Av × Ai` |
| CC | `Re / (r'e + Re)` | `Av × Rin / Re` | `Av × Ai ≈ Ai` |

Mọi dạng gọn đều xuất phát từ một ý duy nhất: `Ai` là tỉ số dòng, nên `Ai = (vout / R tải) / (vin / Rin)`, tức `Ai = Av × Rin / R tải`. Phần còn lại chỉ là thay `Av` và `R tải` theo từng cấu hình.
