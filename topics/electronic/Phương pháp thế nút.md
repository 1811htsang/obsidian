---
tags:
  - electronic
  - method
---

# Phương pháp Thế Nút (Node Voltage Method)

> Thuộc: [[Phân tích Mạch điện - Tổng quan]] · Liên quan: [[Kirchhoff]] · [[Phương pháp dòng mắt lưới]] · [[So sánh dòng mắt lưới và thế nút]] · [[Định lý tương đương]]

## Nguyên lý cơ bản của phương pháp thế nút

- **Cơ sở lý thuyết**: Kết hợp **định luật Kirchhoff 1 (KCL)** và **định luật Ohm**.
- **Nút chuẩn (Reference Node / GND)**: Chọn một nút trong mạch làm gốc có điện thế quy ước bằng $0\text{ V}$ (thường chọn nút nối với nhiều nhánh nhất hoặc nối với cực âm của nguồn áp).
- **Biến số cần tìm**: Điện thế tại $N - 1$ nút còn lại ($V_1, V_2, \dots, V_{N-1}$) đo so với nút chuẩn.
- **Số phương trình tối thiểu**: $N - 1$ phương trình (với $N$ là tổng số nút của mạch).

## Quy trình giải mạch theo thế nút

1. Xác định tất cả $N$ nút trong mạch và chọn 1 nút làm nút chuẩn ($0\text{ V}$).
2. Đặt ẩn điện thế cho $N - 1$ nút còn lại.
3. Tại mỗi nút, viết phương trình KCL theo quy ước tổng dòng điện đi ra khỏi nút bằng $0$ (dòng điện qua điện trở $R$ nối từ nút $A$ sang nút $B$ được biểu diễn là $\frac{V_A - V_B}{R}$).
4. Xử lý các nhánh chứa nguồn áp lý tưởng:
   - Nếu nguồn áp $E$ nối giữa một nút $A$ và nút chuẩn: Biết ngay $V_A = +E$ (nếu cực dương nối vào $A$) hoặc $V_A = -E$, giảm được một ẩn.
   - Nếu nguồn áp $E$ nối giữa hai nút $A$ và $B$ đều khác nút chuẩn (**Siêu nút - Supernode**): Gộp hai nút $A, B$ thành một siêu nút để viết chung 1 phương trình KCL, đồng thời bổ sung phương trình ràng buộc $V_A - V_B = \pm E$.
5. Giải hệ phương trình để tìm điện thế tại các nút, từ đó tính dòng điện và điện áp trên mọi nhánh.

## Ví dụ minh họa phương pháp thế nút

Cho mạch điện có nút đáy làm nút chuẩn ($0\text{ V}$) và hai nút phía trên là nút $1$ (điện thế $V_1$) và nút $2$ (điện thế $V_2$):

- Nhánh nối vào nút $1$: Nguồn dòng $6\text{ A}$ đi từ đất lên nút $1$; điện trở $R_1 = 2\ \Omega$ nối từ nút $1$ xuống đất.
- Nhánh giữa hai nút: Điện trở $R_2 = 4\ \Omega$ nối giữa nút $1$ và nút $2$.
- Nhánh nối vào nút $2$: Điện trở $R_3 = 3\ \Omega$ nối từ nút $2$ xuống đất; nguồn dòng $1\text{ A}$ đi từ đất lên nút $2$.

**Lời giải**:

1. Viết KCL tại nút $1$ (tổng dòng đi ra bằng tổng dòng đi vào):

   $$\frac{V_1}{2} + \frac{V_1 - V_2}{4} = 6 \implies 3V_1 - V_2 = 24 \quad (1)$$

2. Viết KCL tại nút $2$:

   $$\frac{V_2 - V_1}{4} + \frac{V_2}{3} = 1 \implies -3V_1 + 7V_2 = 12 \quad (2)$$

3. Cộng vế theo vế phương trình $(1)$ và $(2)$:

   $$6V_2 = 36 \implies V_2 = 6\text{ V}$$

4. Thay $V_2 = 6\text{ V}$ vào $(1)$:

   $$3V_1 - 6 = 24 \implies V_1 = 10\text{ V}$$

5. Suy ra dòng điện qua điện trở $R_2$ (từ nút $1$ sang nút $2$): $I_{R2} = \frac{10 - 6}{4} = 1\text{ A}$.


