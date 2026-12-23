# Phân tích mạch BJT bằng đồ thị đặc tuyến

Hình dưới minh họa quá trình phân tích trên họ đặc tuyến, dùng số liệu bài load line ở slide 1 (phương án `RC = 220 Ω`, `VCC = 10 V`).

![Load line và đặc tuyến](/image/Specific%20DC%20loadline%20analysis.png)

## 1. Quy trình tổng quát

### Bước 1: vẽ đường tải DC

Viết KVL vòng collector - emitter:

```text
VCE = VCC − IC × (RC + RE)       (RDC = RC + RE; xấp xỉ IE ≈ IC)
```

Chỉ cần hai điểm:

| Điểm | Điều kiện | Tọa độ |
| --- | --- | --- |
| Ngắt | `IC = 0` | `VCE = VCC` |
| Bão hòa (lý tưởng) | `VCE = 0` | `IC = VCC / RDC` |

Bài slide 1 không có `RE` nên `RDC = RC`.

### Bước 2: xác định điểm Q

Điểm Q là giao điểm của đường tải DC với đặc tuyến ứng với `IBQ`.

- Nếu cho mạch phân cực: tính `IBQ = (VBB − VBE) / RB`, tìm đặc tuyến có `IB = IBQ`, giao điểm với đường tải cho `ICQ` và `VCEQ`.
- Nếu yêu cầu thiết kế: chọn `Q` ở giữa phần tuyến tính của đường tải, sau đó tính ngược `VBB` hoặc `R1`, `R2`.

Khi đọc từ đồ thị, dùng `IC` đọc trên đặc tuyến thay cho `βDC × IB`, vì `β` thực của đồ thị thường hơi khác giá trị ghi trong đề (slide 1 cho `βDC = 100` nhưng đồ thị cho khoảng 90 đến 95).

### Bước 3: từ Ipp suy ra dao động của IB

`Ipp` là biên độ đỉnh - đỉnh của dòng base xoay chiều, nên:

```text
ΔIB = Ipp / 2                    (biên độ đỉnh)
IB(max) = IBQ + Ipp/2
IB(min) = IBQ − Ipp/2
```

Trên đồ thị, điểm làm việc di chuyển dọc theo đường tải giữa hai điểm ứng với `IB(max)` và `IB(min)` (xem hình).

### Bước 4: kiểm tra hai điều kiện không bị cắt

Điều kiện 1: không bị ngắt (cutoff clipping).

```text
IB(min) = IBQ − Ipp/2 ≥ 0   =>   IBQ ≥ Ipp/2
```

Điều kiện 2: không bị bão hòa (saturation clipping). Điểm giao của đặc tuyến `IB(max)` với đường tải phải nằm trong vùng khuếch đại, tức bên phải "đầu gối" (khoảng 1 đến 1,2 V trên đồ thị slide 1):

```text
VCE(min) > VCE(sat)
hay: IC(max) ≤ (VCC − VCE(sat)) / RDC
```

| NOTE |> Lưu ý răng VCE(sat) là giá trị mà đề bài yêu cầu, hoặc đọc từ đồ thị (đầu gối của đặc tuyến). Không dùng VCE(sat) = 0.

Nếu đặc tuyến `IB(max)` không cắt đường tải trong vùng khuếch đại (nó đã "chìm" vào vùng bão hòa), tín hiệu ra sẽ bị cắt ở đỉnh.

### Bước 5: đọc biên độ ngõ ra

Từ hai điểm biên chiếu xuống trục `VCE`:

```text
ΔVCE(pp) = VCE(max) − VCE(min)
Av ≈ ΔVCE / ΔVBE   (nếu cần), hoặc đọc ΔIC rồi nhân với điện trở tải
```

Biên độ ra tối đa không méo (đối xứng quanh Q):

```text
Vout(pk, max) = min[ VCEQ − VCE(sat),  VCC − VCEQ ]
```

Nếu có tải AC, thay đường tải DC bằng đường tải AC đi qua cùng điểm Q nhưng dốc hơn (điện trở tải AC `Rc + Re` nhỏ hơn `RDC`). Lúc này các điều kiện cắt được kiểm tra trên đường tải AC.

## 2. Ipp lớn nhất cho phép

Chọn Q ở giữa để thỏa cả hai điều kiện: `IBQ = Ipp/2` (vừa chạm ngắt), `IB(max) = Ipp` ≤ `IB(sat)`. Do đó:

```text
Ipp(max) = IB(sat) = (VCC − VCE(sat)) / (β × RDC)
```

Suy ra điều kiện để một `Ipp` cho trước thực hiện được:

```text
RDC ≤ (VCC − VCE(sat)) / (β × Ipp)
```

## 3. Áp dụng cho bài slide 1

Với `VCC = 10 V`, `RDC = 450 Ω`, `VCE(sat) ≈ 1,2 V`, `β ≈ 94` (đọc từ đồ thị):

```text
Ipp(max) = 8,8 / (94 × 450) ≈ 208 µA
```

Vì đề yêu cầu `Ipp = 400 µA > 208 µA` nên không có điểm Q thỏa mãn. Điều kiện để thực hiện được:

```text
RDC ≤ 8,8 / (94 × 400 µA) ≈ 234 Ω     =>   chọn RC = 220 Ω
```

Kết quả với `RC = 220 Ω` (như trong hình):

| Điểm | `IB` | `IC` (đọc đồ thị) | `VCE` |
| --- | --- | --- | --- |
| `IB(min)` | 0 | 0 | 10 V |
| `Q` | 200 µA | ≈ 17,5 mA | ≈ 6,15 V |
| `IB(max)` | 400 µA | ≈ 37,5 mA | ≈ 1,75 V |

`VCE(min) ≈ 1,75 V > 1,2 V` nên không bị bão hòa, và `IB(min) = 0` nên vừa chạm ngưỡng ngắt, tức Q đã đặt đúng mức dưới cùng cho phép. Điện áp `VBB` để có Q: `VBB = 200 µA × 10 kΩ + 0,7 V = 2,7 V`.

## 4. Các lỗi hay gặp

1. Dùng `Ipp` làm độ lệch của `IB` thay vì `Ipp/2` (đây là biên độ đỉnh - đỉnh).
2. Quên rằng Q phải thỏa đồng thời cả hai điều kiện, chỉ kiểm tra một phía.
3. Dùng `VCE(sat) = 0` thay vì lấy vị trí "đầu gối" của đặc tuyến. Điều này làm kết quả lạc quan hơn thực tế.
4. Dùng `IC = β × IB` với `β` ghi trong đề thay vì đọc `IC` từ đặc tuyến khi đề yêu cầu phân tích bằng đồ thị.
5. Dùng đường tải DC cho điều kiện cắt khi mạch có `RL`, trong khi dao động xoay chiều đi trên đường tải AC.
