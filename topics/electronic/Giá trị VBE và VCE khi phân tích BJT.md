---
tags:
  - electronic
  - transistor
  - rule
---

# Giá trị VBE và VCE khi phân tích BJT

> Thuộc: [[ce124/note/C4-N]] · Liên quan: [[Xấp xỉ IE và IC khi phân tích BJT]] · [[ce124/note/C3-N]]

Hai đại lượng này được xử lý khác nhau: $V_{BE}$ thường là giả thiết đầu vào, còn $V_{CE}$ là kết quả cần tính.

## 1. VBE: giá trị giả thiết

Không bắt buộc phải có $V_{BE}$ trong đề. Cách xử lý:

- **Đề không cho $V_{BE}$:** mặc định dùng $0{,}7\text{ V}$ cho BJT silicon, và ghi rõ giả thiết này trong bài làm.
- **Đề có cho $V_{BE}$** (ví dụ $0{,}65\text{ V}$ hoặc $0{,}6\text{ V}$), hoặc có datasheet: dùng giá trị đề cho, không dùng $0{,}7\text{ V}$.
- **BJT germanium:** $V_{BE} \approx 0{,}3\text{ V}$.
- **BJT Darlington:** $V_{BE}$ khoảng $1{,}4\text{ V}$ (hai mối nối B-E nối tiếp).

$V_{BE}$ chỉ là một hằng số trong phương trình:

$$I_E = \frac{V_{TH} - V_{BE}}{R_E + R_{TH}/\beta_{DC}}$$

Vì $V_{TH}$ thường lớn hơn nhiều so với $V_{BE}$, sai số do $V_{BE}$ ảnh hưởng ít đến kết quả. Đó là lý do đề thường để mặc định.

Công thức này được dẫn trong [[ce124/note/C4-N]] (mục 3.1). Mức sai số khi thay $I_E$ bằng $I_C$ xem [[Xấp xỉ IE và IC khi phân tích BJT]].

## 2. VCE: đại lượng cần tính

$V_{CE}$ không phải hằng số. Nó phụ thuộc vào mạch:

```text
VCE = VCC − IC × RC − IE × RE      (CE)
VCE = VCC − IE × RE                (CC)
VCE = VC − VE                      (tổng quát)
```

**Ví dụ** (mục 8.2 của [[ce124/note/C4-N]]): $V_{CE} = V_C - V_E = 8{,}41 - 2{,}01 = 6{,}40\text{ V}$.

Hai mốc cần nhớ để đánh giá chế độ làm việc:

| Chế độ | $V_{CE}$ | Ghi chú |
| :--- | :--- | :--- |
| Ngắt (cutoff) | $\approx V_{CC}$ | $I_C = 0$, không có dòng qua $R_C$ |
| Bão hòa (saturation) | $V_{CE(\text{sat})} \approx 0{,}2\text{ V}$ (khoảng 0,1 đến 0,3 V) | BJT như công tắc đóng, dùng khi BJT làm khóa |
| Khuếch đại (active) | $V_{CE} > V_{CE(\text{sat})}$ | Giá trị tính được từ mạch |

**Cách dùng trong bài tập:**

1. Sau khi tính DC, **kiểm tra** $V_{CE} > V_{CE(\text{sat})}$, tương đương $V_C > V_B$. Nếu không thỏa, công thức $I_C = \beta_{DC} I_B$ không còn đúng. Quy trình kiểm tra này xem [[ce124/note/C4-N]] (mục 3, bước 4).
2. Khi thiết kế mạch khuếch đại, thường chọn điểm Q có $V_{CE} \approx V_{CC}/2$ để tín hiệu ra dao động đối xứng, ít bị cắt.
3. Với bài đọc từ đặc tuyến (như bài load line trong [[ce124/note/C4-N]], mục 8.1), vùng khuếch đại bắt đầu từ "đầu gối" của đường cong, khoảng 1 V trên đồ thị đó. Khi đó dùng giá trị đọc từ đồ thị thay cho $0{,}2\text{ V}$.

## 3. Tóm tắt

- $V_{BE}$ là **giả thiết đầu vào**: dùng giá trị đề cho, nếu không có thì mặc định $0{,}7\text{ V}$ với silicon.
- $V_{CE}$ là **kết quả đầu ra**: tính từ mạch, sau đó kiểm tra vùng làm việc bằng các mốc $V_{CC}$ (ngắt) và $0{,}2\text{ V}$ (bão hòa).

## Liên kết

- Chương áp dụng: [[ce124/note/C4-N]] (mục 2.1, 3, 8.1, 8.2)
- Xấp xỉ $I_E \approx I_C$: [[Xấp xỉ IE và IC khi phân tích BJT]]
- Quan hệ dòng và vùng làm việc của BJT: [[ce124/note/C3-N]] (mục 1.3, 2.2)
- Độ lợi khuếch đại sau khi có điểm Q: [[Độ lợi Av Ai Ap của mạch khuếch đại BJT]]
- Xác định cực chung: [[Quy tắc xác định cực chung, vào và ra của BJT]]
