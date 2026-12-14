---
tags:
  - electronic
  - transistor
---

# Khuếch đại cực thu chung (CC - Emitter Follower)

> Thuộc: [[ce124/note/C3-N]] · Liên quan: [[topics/electronic/Khuếch đại đảo trong mạch Cực phát chung]] · [[topics/electronic/Khuếch đại cùng pha trong mạch Cực nền chung]] · [[topics/electronic/Quy tắc xác định cực chung, vào và ra của BJT]]

Mạch khuếch đại cực thu chung (**CC - Common Collector**), còn gọi là **mạch lặp cực phát (Emitter Follower)**, là cấu hình BJT không khuếch đại điện áp ($A_V \approx 1$) nhưng có khả năng **khuếch đại dòng điện rất lớn** và đóng vai trò làm **tầng đệm phối hợp trở kháng**.

## 1. Cấu trúc và Nguyên lý hoạt động cùng pha

### 1.1. Sơ đồ kết nối cơ bản

- **Cực chung (Mass AC)**: Cực **Collector (C)** nối trực tiếp vào nguồn $+V_{CC}$. Với nguồn DC lý tưởng, $+V_{CC}$ có điện thế không đổi nên đóng vai trò mass xoay chiều.
- **Ngõ vào ($v_i$)**: Đưa vào cực **Base (B)** qua tụ liên lạc $C_1$.
- **Ngõ ra ($v_o$)**: Lấy trên điện trở cực phát $R_E$ tại cực **Emitter (E)** qua tụ liên lạc $C_2$. Lưu ý mạch CC **không** mắc tụ thoát $C_E$ song song $R_E$, vì nếu nối tắt $R_E$ thì điện áp ra $v_o$ sẽ bằng $0$.

### 1.2. Tại sao mạch CC khuếch đại cùng pha và lặp lại điện áp vào

Chuỗi biến thiên điện áp và dòng điện (với BJT NPN):

$$v_i \uparrow \implies V_B \uparrow \implies V_{BE} \uparrow \implies I_B, I_E \uparrow \implies v_o = V_E = I_E R_E \uparrow$$

- Khi điện áp vào tại B tăng, dòng qua $R_E$ tăng nên điện áp tại E tăng theo (và ngược lại khi $v_i$ giảm).
- Theo quan hệ DC và AC: $V_E = V_B - V_{BE}$. Độ biến thiên xoay chiều trên tiếp giáp B-E ($i_e r_e$) rất nhỏ so với điện áp rơi trên $R_E$, nên điện áp xoay chiều tại E bám sát điện áp tại B ($v_o \approx v_i$, cùng pha $0^\circ$). Đó là lý do mạch được gọi là **Emitter Follower** (mạch lặp cực phát).

## 2. Phân tích tín hiệu nhỏ (AC) bằng mô hình $r_e$

Từ mô hình tương đương $r_e$ (trang 84 trong slide Chương 3), khi cực C nối mass AC, mạch tương đương tín hiệu nhỏ gồm:

- Ngõ vào tại B nối qua điện trở $R_B$ (hoặc $R_1 \parallel R_2$) xuống mass, đồng thời đi vào cực B qua $\beta r_e$ tới cực E.
- Tại cực E có nguồn dòng phụ thuộc $\beta i_b$ đổ từ C (mass AC) xuống E, gộp với dòng $i_b$ tạo thành dòng $i_e = (1 + \beta) i_b$ đi qua $R_E$ xuống mass.

### 2.1. Độ lợi điện thế ($A_V$)

- Điện áp ngõ vào: $v_i = i_b (\beta r_e) + (1 + \beta) i_b R_E$
- Điện áp ngõ ra: $v_o = (1 + \beta) i_b R_E$
- Suy ra độ lợi điện thế:

  $$A_V = \frac{v_o}{v_i} = \frac{(1 + \beta) R_E}{\beta r_e + (1 + \beta) R_E}$$

- Do $\beta \gg 1$ nên $\beta + 1 \approx \beta$:

  $$A_V \approx \frac{R_E}{r_e + R_E}$$

- Khi $R_E \gg r_e$, ta có **$A_V \approx 1$** (luôn nhỏ hơn $1$ một chút và mang dấu dương, tức **cùng pha**). Nếu có tải $R_L$ mắc vào ngõ ra, thay $R_E$ bằng $R_E \parallel R_L$.

### 2.2. Tổng trở vào ($Z_i$)

- Tổng trở nhìn trực tiếp vào cực Base:

  $$Z_b = \frac{v_i}{i_b} = \beta r_e + (1 + \beta) R_E \approx \beta (r_e + R_E) \approx \beta R_E$$

- Tổng trở vào toàn mạch:
  - Với mạch phân cực cố định (dùng $R_B$): $Z_i = R_B \parallel Z_b$
  - Với mạch phân cực cầu phân áp ($R_1, R_2$): $Z_i = R_1 \parallel R_2 \parallel Z_b$
- Nhờ thừa số khuếch đại $\beta$, **$Z_i$ của mạch CC rất lớn**.

### 2.3. Tổng trở ra ($Z_o$)

- Để tính $Z_o$, nối tắt ngõ vào ($v_i = 0$, cực B nối mass AC) và đặt nguồn thử $v_o$ tại cực E.
- Nhìn từ cực E: một nhánh đi xuống mass qua $R_E$, nhánh còn lại nhìn ngược lên cực B qua điện trở tương đương ở phía E là $r_e$:

  $$Z_o = R_E \parallel r_e$$

  *(Nếu kể thêm nội trở $R_s$ của nguồn tín hiệu ở ngõ vào, công thức đầy đủ là $Z_o = R_E \parallel \left(r_e + \frac{R_B \parallel R_s}{\beta}\right)$).*
- Vì $r_e = \frac{26\text{ mV}}{I_E}$ thường rất nhỏ (vài $\Omega$ đến vài chục $\Omega$), nên **$Z_o \approx r_e$ rất nhỏ**.

### 2.4. Độ lợi dòng điện ($A_i$)

- Tính theo tỉ số giữa dòng điện ra trên $R_E$ ($i_o = \frac{v_o}{R_E}$) và dòng điện vào ($i_i = \frac{v_i}{Z_i}$):

  $$A_i = \frac{i_o}{i_i} = A_V \cdot \frac{Z_i}{R_E} \approx \frac{Z_i}{R_E}$$

- Vì $Z_i$ rất lớn (hàng chục $\text{k}\Omega$) còn $R_E$ nhỏ hơn nhiều, nên **$A_i \gg 1$** (mạch khuếch đại dòng điện rất mạnh).

## 3. Ví dụ tính toán nhanh mạch CC

Cho mạch CC phân cực dùng điện trở $R_B = 100\text{ k}\Omega$ (hoặc $R_1 \parallel R_2 = 100\text{ k}\Omega$), $R_E = 1\text{ k}\Omega$, $\beta = 100$, và dòng phân cực tĩnh đo được là $I_E = 2.6\text{ mA}$. Tính $r_e, A_V, Z_i, Z_o, A_i$.

1. Tính $r_e$:

   $$r_e = \frac{26\text{ mV}}{2.6\text{ mA}} = 10\ \Omega$$

2. Tính độ lợi điện thế $A_V$:

   $$A_V \approx \frac{R_E}{r_e + R_E} = \frac{1000}{10 + 1000} \approx 0.99$$

3. Tính tổng trở vào $Z_i$:

   $$Z_b \approx \beta(r_e + R_E) = 100 \times 1010 = 101\text{ k}\Omega$$

   $$Z_i = R_B \parallel Z_b = 100\text{ k}\Omega \parallel 101\text{ k}\Omega \approx 50.25\text{ k}\Omega$$

4. Tính tổng trở ra $Z_o$:

   $$Z_o = R_E \parallel r_e = 1000 \parallel 10 \approx 9.9\ \Omega$$

5. Tính độ lợi dòng điện $A_i$:

   $$A_i = A_V \cdot \frac{Z_i}{R_E} \approx 0.99 \times \frac{50250}{1000} \approx 49.75$$

## 4. Ứng dụng thực tế và so sánh 3 cấu hình BJT

### 4.1. Tại sao dùng mạch CC khi nó không khuếch đại điện áp

Nếu nối trực tiếp một tầng khuếch đại EC (có tổng trở ra $Z_o = R_C$ lớn, vài $\text{k}\Omega$) vào một tải nhỏ $R_L$ (như loa $8\ \Omega$), phần lớn điện áp tín hiệu sẽ bị sụt trên $R_C$ khiến tải nhận được rất ít tín hiệu. Mạch **CC** được đặt ở giữa làm **tầng đệm (Buffer)** để giải quyết vấn đề này:

- **Nhờ $Z_i$ rất lớn**: Nó hút rất ít dòng từ tầng trước, giữ nguyên biên độ điện áp tín hiệu.
- **Nhờ $Z_o$ rất nhỏ và $A_i$ lớn**: Nó cung cấp dòng điện lớn cho tải nặng ở phía sau mà không làm sụt áp ngõ ra.

### 4.2. Bảng đối chiếu nhanh 3 cấu hình khuếch đại BJT

| Đặc tính | Chung Emitter (EC / CE) | Chung Base (CB / BC) | Chung Collector (CC) |
| --- | --- | --- | --- |
| Độ lợi điện thế ($A_V$) | Lớn ($\lvert A_V \rvert \gg 1$), **đảo pha** | Lớn ($A_V \gg 1$), **cùng pha** | Nhỏ hơn 1 ($A_V \approx 1$), **cùng pha** |
| Độ lợi dòng điện ($A_i$) | Lớn ($A_i \gg 1$) | Xấp xỉ 1 ($A_i \approx \alpha < 1$) | Rất lớn ($A_i \gg 1$) |
| Tổng trở vào ($Z_i$) | Trung bình (vài $\text{k}\Omega$) | Rất nhỏ ($r_e \parallel R_E$, vài chục $\Omega$) | Rất lớn (vài chục đến vài trăm $\text{k}\Omega$) |
| Tổng trở ra ($Z_o$) | Trung bình đến lớn ($R_C$) | Lớn ($R_C$) | Rất nhỏ ($r_e \parallel R_E$, vài $\Omega$ đến vài chục $\Omega$) |
| Ứng dụng tiêu biểu | Tầng khuếch đại áp chính | Mạch cao tần (RF), tầng đệm dòng | Tầng đệm áp, phối hợp trở kháng |
