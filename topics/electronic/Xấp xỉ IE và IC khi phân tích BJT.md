---
tags:
  - electronic
  - transistor
  - rule
---

# Xấp xỉ $I_E \approx I_C$ khi phân tích BJT

> Thuộc: [[ce124/note/C4-N]] · Liên quan: [[ce124/note/C3-N]] · [[Quy tắc xác định cực chung, vào và ra của BJT]]

Trong vùng khuếch đại, BJT luôn thỏa mãn quan hệ chính xác:

$$I_E = I_C + I_B = (\beta + 1) I_B = \frac{\beta + 1}{\beta} I_C$$

Việc thay $I_E$ bằng $I_C$ là xấp xỉ có chủ đích. Có dùng xấp xỉ hay không phụ thuộc vào độ lớn của $\beta$, độ chính xác đề yêu cầu, và vị trí biến đó trong biểu thức.

## 1. Mức sai số của xấp xỉ

Khi thay $I_E \approx I_C$, sai số tương đối là $\frac{\beta+1}{\beta} - 1 = \frac{1}{\beta}$:

| $\beta$ | $\frac{\beta + 1}{\beta}$ | Sai số khi thay $I_E \approx I_C$ |
| :--- | :--- | :--- |
| 20 | 1,05 | khoảng 5% |
| 50 | 1,02 | khoảng 2% |
| 100 | 1,01 | khoảng 1% |
| 150 | 1,007 | khoảng 0,7% |

## 2. Khi nên dùng $I_E \approx I_C$

- **$\beta$ đủ lớn (thường $\beta \ge 100$):** sai số khoảng 1% hoặc nhỏ hơn.
- **Ước lượng nhanh điểm tĩnh Q:** tính sơ bộ $V_{CE} = V_{CC} - I_C(R_C + R_E)$ hoặc kiểm tra nhanh mạch có vào bão hòa không.
- **Tính $r'_e$ khi đề đã cho $I_C$:** $r'_e \approx \dfrac{25\text{ mV}}{I_C}$, nếu đề không yêu cầu giữ sai số $\frac{\beta+1}{\beta}$.
- **Mạch phân cực cầu phân áp khi $\beta R_E \gg R_{TH}$:** dòng nhánh ít nhạy với $\beta$, nên xấp xỉ ít làm lệch điểm làm việc.

## 3. Khi phải giữ công thức đầy đủ

- **$\beta$ nhỏ, hoặc đề cho $\beta$ cụ thể để kiểm tra độ nhạy:** ví dụ $\beta = 20\text{–}50$, khi đó $I_E$ lớn hơn $I_C$ khoảng 2–5%, đủ làm sai kết quả trắc nghiệm hoặc bài chấm chi tiết.
- **Bài toán dùng $I_B$ làm biến trung gian:** tính $I_C = \beta I_B$ và $I_E = (\beta + 1) I_B$ để không mất thông tin của nhánh base.
- **Biểu thức có phép trừ giữa hai đại lượng gần nhau:** ví dụ chênh lệch dòng giữa hai nhánh, hoặc kiểm tra sát ngưỡng $V_{CE(\text{sat})}$.
- **Có dòng rò:** nếu dùng $I_{CBO}$ thì $I_C = \beta I_B + (\beta + 1) I_{CBO}$. Nếu dùng $I_{CEO}$ thì $I_C = \beta I_B + I_{CEO}$. Hai cách này tương đương vì $I_{CEO} = (\beta+1) I_{CBO}$.

## 4. Lưu ý khi làm bài

- **$r'_e$ được định nghĩa theo $I_E$:** $r'_e = \dfrac{25\text{ mV}}{I_E}$ (xem [[ce124/note/C4-N]], mục 2.2). Dù $I_E \approx I_C$, khi làm bài nên dùng đúng $I_E$ đã tính ở bước DC. Đại lượng $g_m = I_C / V_T$ (với $V_T \approx 25\text{ mV}$) là nghịch đảo của $r'_e$, không phải một công thức thay thế cho $r'_e$ trong bài.
- **Có hai loại $\beta$:** $\beta_{DC}$ dùng khi tính điểm Q, $\beta_{ac}$ dùng khi tính thông số AC (xem [[ce124/note/C4-N]], mục 2.3). Xấp xỉ $I_E \approx I_C$ không thay đổi việc phân biệt này.
- **$\beta$ không cố định:** $\beta$ phụ thuộc $I_C$ và nhiệt độ, datasheet thường cho khoảng giá trị rộng. Quy tắc "$\beta \ge 100$" chỉ đúng khi $\beta$ đề cho là giá trị thực. Nếu $\beta$ là một khoảng, nên kiểm tra cả hai đầu.
- **Điều kiện ổn định phân cực cầu phân áp:** $R_{TH} \ll \beta R_E$, tính với $\beta$ đã dùng trong bài.
- **Ghi rõ giả thiết:** khi dùng xấp xỉ, ghi một dòng đầu bài, ví dụ "giả sử $I_C \approx I_E$ vì $\beta_{DC} = 150 \gg 1$", để tránh mất điểm giả thiết.

**Ví dụ:** trong [[ce124/note/C4-N]], mục 8.2, với $\beta_{DC} = 150$ thì $I_E \approx 3{,}59$ mA. Sai số do xấp xỉ là khoảng $3{,}59 / 150 \approx 0{,}024$ mA, tức khoảng 0,7%, nên $I_E \approx I_C$ là hợp lý.

## Liên kết

- Chương áp dụng: [[ce124/note/C4-N]] (mục 2.1, 3.1, 8.2)
- Quan hệ dòng, $\alpha$ và $\beta$: [[ce124/note/C3-N]] (mục 1.3)
- Xác định cực chung: [[Quy tắc xác định cực chung, vào và ra của BJT]]
- Giá trị $V_{BE}$ và $V_{CE}$: [[Giá trị VBE và VCE khi phân tích BJT]]
- Độ lợi $A_V$, $A_I$, $A_P$ (dùng $I_E$ hay $I_C$ khi tính): [[Độ lợi Av Ai Ap của mạch khuếch đại BJT]]
- Vì sao $R_{TH}$ không đi vào $R_{in(base)}$ khi phân tích AC: [[Vì sao RTH không cộng vào RE khi phân tích AC]]
- Mạch cụ thể: [[Khuếch đại đảo trong mạch Cực phát chung]] · [[Khuếch đại cực thu chung (CC)]] · [[Khuếch đại cùng pha trong mạch Cực nền chung]]
