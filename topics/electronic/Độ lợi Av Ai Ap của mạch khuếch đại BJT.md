---
tags:
  - electronic
  - transistor
  - rule
---

# Độ lợi $A_V$, $A_I$, $A_P$ của mạch khuếch đại BJT

> Thuộc: [[ce124/note/C4-N]] · Liên quan: [[Giá trị VBE và VCE khi phân tích BJT]] · [[Xấp xỉ IE và IC khi phân tích BJT]]

Ba đại lượng này đo mức khuếch đại của tầng BJT, thường xét ở chế độ tín hiệu nhỏ (xoay chiều AC).

## 1. Định nghĩa

| Ký hiệu | Tên gọi | Định nghĩa | Công thức |
| :--- | :--- | :--- | :--- |
| $A_V$ | Độ lợi điện áp (Voltage gain) | Tỷ số điện áp ra trên điện áp vào | $A_V = \dfrac{v_o}{v_i}$ |
| $A_I$ | Độ lợi dòng điện (Current gain) | Tỷ số dòng điện ra trên dòng điện vào | $A_I = \dfrac{i_o}{i_i}$ |
| $A_P$ | Độ lợi công suất (Power gain) | Tỷ số công suất ra trên công suất vào | $A_P = \dfrac{P_o}{P_i} = A_V \cdot A_I$ |

Các công thức tính $A_V$, $A_I$ theo từng cấu hình (CE, CC) được dẫn trong [[ce124/note/C4-N]] (mục 3.2, 4.2, 4.5, 5.3).

## 2. $A_V$: độ lợi điện áp

- **Dấu thể hiện pha:** $A_V < 0$ nghĩa là đảo pha 180°. Mạch CE thường có $A_V < 0$. Mạch CC thường có $A_V \approx +1$, cùng pha với tín hiệu vào.
- **Phân biệt $A_{VL}$ và $A_{VS}$:**
  - $A_{VL}$: đo tại ngõ ra có tải $R_L$.
  - $A_{VS}$: tính từ nguồn tín hiệu $v_s$, có thêm hệ số chia áp do điện trở nguồn $R_s$ tạo ra ở ngõ vào.
- Nếu đề không nói rõ mốc đo, hãy hỏi lại hoặc ghi giả thiết trước khi tính.

## 3. $A_I$: độ lợi dòng điện

- Trong bài tập, người ta hay viết lẫn $A_I$ với $\beta$ (hoặc $h_{fe}$). Hai đại lượng này **chỉ bằng nhau khi** $i_i = i_b$ và $i_o = i_c$.
- Khi có điện trở phân cực ở ngõ vào (cầu chia áp $R_1 \parallel R_2$) hoặc tải chia dòng ở ngõ ra ($R_C \parallel R_L$), dòng vào và dòng ra thực tế của tầng khác $\beta$. Cần tách rõ $i_i$ và $i_o$ như trong [[ce124/note/C4-N]] (mục 4.5).
- Ví dụ trong mục 4.5 của [[ce124/note/C4-N]]: $A_i = \beta_{ac} \cdot R_{TH} / (R_{TH} + R_{in(base)})$, luôn nhỏ hơn $\beta_{ac}$.

## 4. $A_P$: độ lợi công suất

- Với tín hiệu xoay chiều hình sin, $A_P = A_V \cdot A_I$.
- Nếu $A_V$ là giá trị đại số có dấu, khi tính $A_P$ thường lấy độ lớn để so sánh mức khuếch đại. Dấu chỉ phản ánh pha.

## 5. Đổi sang decibel

Công suất dùng hệ số 10, điện áp và dòng điện dùng hệ số 20:

$$A_{V(\text{dB})} = 20 \log_{10} |A_V|$$

$$A_{I(\text{dB})} = 20 \log_{10} |A_I|$$

$$A_{P(\text{dB})} = 10 \log_{10} |A_P| = A_{V(\text{dB})} + A_{I(\text{dB})}$$

Lưu ý: đổi sang dB dùng độ lớn $|A|$. Dấu âm của $A_V$ không đi vào dB, nên không được đưa dấu vào logarit.

## 6. Bẫy hay gặp khi làm bài

- **Dùng $\beta$ thay cho $A_I$** khi mạch có $R_1 \parallel R_2$ hoặc $R_L$ chia dòng. Xem mục 3 ở trên.
- **Dùng $A_{VL}$ khi đề hỏi $A_{VS}$** (hoặc ngược lại). Xem mục 2.
- **Đổi sang dB bằng hệ số 10 cho điện áp**, sai: điện áp và dòng dùng 20, công suất dùng 10.
- **Lấy $\log$ của số âm**: phải lấy $|A_V|$.

## Liên kết

- Chương áp dụng: [[ce124/note/C4-N]] (mục 3.2, 4.2, 4.3, 4.5, 5.3, 7)
- Điện áp và dòng DC trước khi tính AC: [[Giá trị VBE và VCE khi phân tích BJT]]
- Xấp xỉ $I_E \approx I_C$ khi tính $r'_e$: [[Xấp xỉ IE và IC khi phân tích BJT]]
- Cấu hình CE và CC cụ thể: [[Khuếch đại đảo trong mạch Cực phát chung]] · [[Khuếch đại cực thu chung (CC)]]
- Quan hệ dòng và hệ số $\beta$: [[ce124/note/C3-N]] (mục 1.3)
- Vì sao $R_{TH}$ không đi vào mẫu số AC (ảnh hưởng đến $A_I$): [[Vì sao RTH không cộng vào RE khi phân tích AC]]
