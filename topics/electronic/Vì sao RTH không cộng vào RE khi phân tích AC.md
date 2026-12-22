---
tags:
  - electronic
  - transistor
  - rule
---

# Vì sao $R_{TH}$ không cộng vào $R_E$ khi phân tích AC

> Thuộc: [[ce124/note/C4-N]] · Liên quan: [[Xấp xỉ IE và IC khi phân tích BJT]] · [[Độ lợi Av Ai Ap của mạch khuếch đại BJT]]

Trong DC, mẫu số của $I_E$ có dạng $R_E + R_{TH}/\beta_{DC}$. Trong AC, $R_{TH}$ không xuất hiện cùng $R_E$ trong $R_{in(base)}$. Có hai lý do:

1. $R_E$ đã bị tụ bypass nối tắt, nên không còn trong mạch AC (trường hợp slide 4 và 5).
2. $R_{TH}$ không nối tiếp với base trong mạch AC, mà song song với nguồn tín hiệu.

## 1. Mạch AC của slide 4 và 5

Khi phân tích AC, các tụ $C_1$, $C_2$, $C_3$ ngắn mạch và nguồn $V_{CC}$ được nối đất AC.

```text
        Vs ──┬───────┬─────────── B
             │       │            │
           R1∥R2   (đất)      Rin(base) = βac × r'e
             │                    │
            đất                   E ── đất (vì C2 ngắn mạch RE)

  Phía collector:  nguồn dòng βac × Ib  song song với  RC
```

Hai điểm khác với cách hình dung thông thường:

- $R_E$ không còn trong mạch AC vì tụ bypass $C_2$ nối tắt nó xuống đất. Emitter lúc này nối đất AC, chỉ còn $r'_e$ giữa base và đất.
- $R_1$, $R_2$ không nối tiếp với base. Chúng song song với nguồn: một đầu ở nút base, đầu kia xuống đất (qua nguồn $V_{CC}$ đã nối đất AC).

## 2. Vì sao DC có $R_{TH}/\beta_{DC}$, còn AC thì không

**Trong DC**, mạch phân áp được thay bằng tương đương Thevenin ($V_{TH}$ nối tiếp $R_{TH}$). Dòng base $I_B$ phải chảy qua $R_{TH}$ trước khi vào base. Viết KVL vòng base - emitter:

$$V_{TH} = I_B R_{TH} + V_{BE} + I_E R_E$$

$I_B R_{TH}$ là một độ sụt áp thực sự. Vì $I_B = I_E / \beta_{DC}$, $R_{TH}$ được quy đổi về phía emitter thành $R_{TH}/\beta_{DC}$, từ đó có mẫu số $R_E + R_{TH}/\beta_{DC}$. Công thức này được dẫn trong [[ce124/note/C4-N]] (mục 3.1).

**Trong AC**, nguồn $V_s$ (lý tưởng, không có nội trở) nối thẳng vào nút base qua tụ $C_1$ ngắn mạch. Điện áp tại base bị nguồn ép bằng $V_{in}$, bất kể có $R_1 \parallel R_2$ hay không:

$$I_b = \frac{V_{in}}{R_{in(base)}} = \frac{V_{in}}{\beta_{ac} \cdot r'_e}$$

$R_1 \parallel R_2$ chỉ là nhánh rẽ dòng từ nguồn xuống đất. Nhánh này không làm đổi $I_b$, nên cũng không làm đổi $A_V$, vì $V_{out} = \beta_{ac} I_b R_C$ chỉ phụ thuộc $I_b$. Nó chỉ ảnh hưởng đến dòng nguồn phải cấp, tức là $R_{in}$ và $A_I$:

$$R_{in} = R_{TH} \parallel R_{in(base)}$$

$$A_I = \frac{\beta_{ac} R_{TH}}{R_{TH} + R_{in(base)}}$$

Các công thức $A_V$, $A_I$, $A_P$ và cách dùng xem [[Độ lợi Av Ai Ap của mạch khuếch đại BJT]].

## 3. Khi nào $R_{TH}$ đi vào phép tính như $R_E$

$R_{TH}$ chỉ gộp vào mạch base khi nguồn tín hiệu có nội trở $R_s$. Lúc này nhìn từ base, $R_s$ nối tiếp với base, còn $R_{TH}$ là nhánh rẽ. Mẫu số của $I_b$ trở thành:

$$I_b = \frac{V_s'}{R_s \parallel R_{TH} + \beta_{ac}(r'_e + R_e)}$$

Trong đó $V_s'$ là điện áp Thevenin sau khi chia áp giữa $R_s$ và $R_{TH}$. Slide 4 và 5 cho nguồn $V_s = 10\text{ mV}$ lý tưởng, không có $R_s$, nên không có phép gộp này.

## 4. Quy tắc quy đổi qua lại giữa base và emitter

Cả hai trường hợp đều dựa trên một quy tắc chung:

- **Điện trở ở emitter, nhìn từ base:** nhân với $(\beta + 1) \approx \beta$.
- **Điện trở ở base, nhìn từ emitter:** chia cho $(\beta + 1) \approx \beta$.

Áp dụng:

- **DC:** $R_{TH}$ ở phía base được chia $\beta_{DC}$ rồi cộng vào $R_E$, thành $R_E + R_{TH}/\beta_{DC}$.
- **AC:** $r'_e$ (và $R_e$ nếu không bypass) ở phía emitter được nhân $\beta_{ac}$, thành $R_{in(base)} = \beta_{ac}(r'_e + R_e)$.

Với mạch slide 4 và 5, $R_e = 0$ (vì có $C_2$) nên $R_{in(base)} = \beta_{ac} r'_e$. Với mạch slide 6, không có tụ bypass nên $R_e = R_E = 1\text{ k}\Omega$ quay lại mạch AC và $R_{in(base)} = \beta_{ac}(r'_e + R_E)$. Chi tiết số liệu xem [[ce124/note/C4-N]] (mục 8.2, 8.3).

**Lưu ý về xấp xỉ:** quy tắc nhân và chia cho $(\beta + 1) \approx \beta$ có sai số khoảng $1/\beta$, cùng mức với xấp xỉ $I_E \approx I_C$. Xem [[Xấp xỉ IE và IC khi phân tích BJT]].

## Liên kết

- Chương áp dụng: [[ce124/note/C4-N]] (mục 2.4, 3.1, 3.2, 4.4, 4.5, 8.2, 8.3)
- Xấp xỉ $I_E \approx I_C$ và sai số: [[Xấp xỉ IE và IC khi phân tích BJT]]
- Hệ số khuếch đại và cách dùng $A_I$: [[Độ lợi Av Ai Ap của mạch khuếch đại BJT]]
- Điện áp DC trước khi phân tích AC: [[Giá trị VBE và VCE khi phân tích BJT]]
- Cấu hình CE cụ thể: [[Khuếch đại đảo trong mạch Cực phát chung]]
- Quan hệ dòng và $\beta$: [[ce124/note/C3-N]] (mục 1.3)
