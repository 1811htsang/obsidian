---
tags:
  - electronic
  - rule
---

# Định luật Kirchhoff 1 (KCL) và Kirchhoff 2 (KVL)

> Thuộc: [[Phân tích Mạch điện - Tổng quan]] · Liên quan: [[Phương pháp thế nút]] · [[Phương pháp dòng mắt lưới]] · [[Quy tắc chia dòng áp]] · [[Định lý tương đương]]

Hai định luật Kirchhoff là công cụ nền tảng trong phân tích mạch điện một chiều (DC) và xoay chiều (AC), giúp xác định dòng điện và điện áp trên mọi nhánh của mạch điện phức tạp.

## 1. Các khái niệm cơ bản trong mạch điện

- **Nhánh (Branch)**: Một đoạn mạch gồm một hoặc nhiều phần tử mắc nối tiếp, có cùng một dòng điện chạy qua.
- **Nút (Node)**: Điểm giao nhau của từ ba nhánh trở lên (một số tài liệu tính điểm nối của hai nhánh là nút đơn giản).
- **Vòng (Loop)**: Bất kỳ đường dẫn khép kín nào trong mạch điện đi qua các phần tử mà điểm đầu trùng với điểm cuối, không đi qua nút nào quá một lần.

## 2. Định luật Kirchhoff 1 - Định luật nút (KCL)

### 2.1. Bản chất và phát biểu KCL

- **Cơ sở vật lý**: Định luật bảo toàn điện tích (điện tích không tự sinh ra hay mất đi tại một nút).
- **Phát biểu**: Tại bất kỳ nút nào trong mạch điện, tổng cường độ dòng điện đi vào nút luôn bằng tổng cường độ dòng điện đi ra khỏi nút. Nói cách khác, tổng đại số các dòng điện tại một nút bằng không.

### 2.2. Biểu thức toán học KCL

- Dạng cân bằng vào - ra:

  $$\sum I_{\text{vào}} = \sum I_{\text{ra}}$$

- Dạng tổng đại số (quy ước dòng đi vào mang dấu dương `+`, dòng đi ra mang dấu âm `-`, hoặc ngược lại miễn nhất quán):

  $$\sum_{k=1}^{n} I_k = 0$$

### 2.3. Ví dụ áp dụng KCL

Xét nút $A$ có 4 nhánh nối vào: dòng $I_1 = 5\text{ A}$ đi vào nút, $I_2 = 3\text{ A}$ đi vào nút, $I_3 = 2\text{ A}$ đi ra khỏi nút và dòng $I_4$ đi ra khỏi nút. Hãy tính $I_4$.

- Áp dụng KCL tại nút $A$:

  $$I_1 + I_2 = I_3 + I_4$$

- Thay số:

  $$5 + 3 = 2 + I_4 \implies I_4 = 6\text{ A}$$

## 3. Định luật Kirchhoff 2 - Định luật vòng (KVL)

### 3.1. Bản chất và phát biểu KVL

- **Cơ sở vật lý**: Định luật bảo toàn năng lượng (công của lực điện khi dịch chuyển điện tích đi hết một vòng kín bằng không).
- **Phát biểu**: Dọc theo bất kỳ một vòng kín nào trong mạch điện, tổng đại số các độ giảm áp (hiệu điện thế) trên các phần tử luôn bằng không.Nói cách khác, tổng các suất điện động bằng tổng các độ sụt áp trên các điện trở trong vòng đó.

### 3.2. Biểu thức và quy ước dấu KVL

- Biểu thức tổng quát:

  $$\sum_{k=1}^{m} U_k = 0$$

- **Quy ước dấu khi đi dọc theo chiều vòng đã chọn**:
    - **Qua nguồn áp ($E$)**: Đi từ cực âm (`-`) sang cực dương (`+`) thì lấy dấu `+E` (tăng thế); đi từ `+` sang `-` lấy dấu `-E` (giảm thế).
    - **Qua điện trở ($R$)**: Đi cùng chiều dòng điện $I$ giả sử thì lấy dấu `-I \cdot R` (sụt áp); đi ngược chiều dòng $I$ lấy dấu `+I \cdot R`.

### 3.3. Ví dụ áp dụng KVL

Xét một vòng kín mắc nối tiếp gồm nguồn áp $E = 12\text{ V}$ và hai điện trở $R_1 = 2\ \Omega$, $R_2 = 4\ \Omega$. Chọn chiều vòng cùng chiều dòng điện $I$ đi ra từ cực dương của nguồn $E$.

- Áp dụng KVL cho vòng kín:

  $$+E - I \cdot R_1 - I \cdot R_2 = 0$$

- Thay số:

  $$12 - 2I - 4I = 0 \implies 6I = 12 \implies I = 2\text{ A}$$

- Kiểm tra độ giảm áp: $U_1 = 4\text{ V}$, $U_2 = 8\text{ V}$, ta có $12 - 4 - 8 = 0$ (thỏa mãn).

## 4. So sánh nhanh KCL và KVL

| Tiêu chí | Định luật KCL (Kirchhoff 1) | Định luật KVL (Kirchhoff 2) |
| --- | --- | --- |
| Đối tượng áp dụng | Nút (Node) | Vòng kín (Loop) |
| Đại lượng xét | Dòng điện ($I$) | Điện áp / Nguồn áp ($U, E$) |
| Bản chất vật lý | Bảo toàn điện tích | Bảo toàn năng lượng |
| Biểu thức chuẩn | $\sum I_{\text{vào}} = \sum I_{\text{ra}}$ | $\sum U_k = 0$ |

## 5. Quy trình giải mạch kết hợp KCL và KVL

Để giải một mạch điện nhiều nhánh bằng định luật Kirchhoff, thực hiện theo 4 bước sau:

1. Xác định số nút ($N$) và chọn chiều dòng điện giả sử cho từng nhánh.
2. Viết $N - 1$ phương trình KCL độc lập tại các nút.
3. Chọn các vòng kín độc lập (lưới cơ sở) và viết các phương trình KVL cho đến khi đủ số phương trình bằng số ẩn dòng điện.
4. Giải hệ phương trình tuyến tính. Nếu kết quả dòng điện mang dấu âm (`-`), chiều thực tế của dòng điện ngược với chiều giả sử ban đầu.

### 5.1. Bài tập mẫu kết hợp KCL và KVL

Cho mạch gồm 3 nhánh nối chung giữa nút trên $A$ và nút đáy $B$:

- Nhánh trái: Nguồn áp $E_1 = 10\text{ V}$ (cực `+` ở trên) nối tiếp $R_1 = 2\ \Omega$, giả sử dòng $I_1$ đi vào nút $A$.
- Nhánh phải: Nguồn áp $E_2 = 4\text{ V}$ (cực `+` ở trên) nối tiếp $R_2 = 2\ \Omega$, giả sử dòng $I_2$ đi vào nút $A$.
- Nhánh giữa: Điện trở $R_3 = 4\ \Omega$, giả sử dòng $I_3$ đi xuống từ nút $A$ về nút $B$.

**Lời giải từng bước**:

1. Viết KCL tại nút $A$:

   $$I_1 + I_2 = I_3$$

2. Viết KVL cho vòng trái (đi lên qua nhánh trái, xuống qua nhánh giữa):

   $$10 - 2I_1 - 4I_3 = 0 \implies I_1 = 5 - 2I_3$$

3. Viết KVL cho vòng phải (đi lên qua nhánh phải, xuống qua nhánh giữa):

   $$4 - 2I_2 - 4I_3 = 0 \implies I_2 = 2 - 2I_3$$

4. Thay $I_1$ và $I_2$ vào phương trình KCL:

   $$(5 - 2I_3) + (2 - 2I_3) = I_3 \implies 5I_3 = 7 \implies I_3 = 1.4\text{ A}$$

5. Suy ra các dòng còn lại:
   - $I_1 = 5 - 2(1.4) = 2.2\text{ A}$.
   - $I_2 = 2 - 2(1.4) = -0.8\text{ A}$ (chiều thực tế của $I_2$ đi ra khỏi nút $A$).

## 6. Lưu ý quan trọng khi ôn tập

- **Với nguồn dòng lý tưởng**: Không thể viết trực tiếp điện áp rơi qua nguồn dòng khi áp dụng KVL. Khi gặp nhánh chứa nguồn dòng, hãy chọn vòng tránh đi qua nguồn dòng đó hoặc đặt ẩn điện áp $U_J$ cho nguồn dòng.
- **Số phương trình độc lập**: Với mạch có $N$ nút và $B$ nhánh (không kể nhánh phụ), chỉ có tối đa $N - 1$ phương trình KCL độc lập và $B - (N - 1)$ phương trình KVL độc lập.
- **Mạch xoay chiều (AC)**: Hai định luật KCL và KVL vẫn giữ nguyên dạng, chỉ thay giá trị thực bằng số phức ($\dot{I}$, $\dot{U}$, $Z$).
