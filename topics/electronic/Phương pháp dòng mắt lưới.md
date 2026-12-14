---
tags:
  - electronic
  - method
---

# Phương pháp Dòng Mắt Lưới (Mesh Current Method)

> Thuộc: [[Phân tích Mạch điện - Tổng quan]] · Liên quan: [[Kirchhoff]] · [[Phương pháp thế nút]] · [[So sánh dòng mắt lưới và thế nút]]

## Nguyên lý cơ bản của phương pháp dòng mắt lưới

- **Cơ sở lý thuyết**: Kết hợp **định luật Kirchhoff 2 (KVL)** và **định luật Ohm**.
- **Điều kiện áp dụng**: Chỉ áp dụng cho **mạch phẳng** (mạch có thể vẽ trên một mặt phẳng mà không có dây dẫn nào cắt chéo nhau).
- **Mắt lưới (Mesh)**: Vòng kín nhỏ nhất không chứa bất kỳ vòng kín nào khác bên trong nó.
- **Biến số cần tìm**: Các dòng điện vòng giả sử chạy dọc theo chu vi mỗi mắt lưới ($I_1, I_2, \dots, I_M$).
- **Số phương trình tối thiểu**: $M = B - N + 1$ phương trình (với $B$ là số nhánh và $N$ là số nút).

## Quy trình giải mạch theo dòng mắt lưới

1. Xác định $M$ mắt lưới và đặt ẩn dòng mắt lưới cho từng ô theo một chiều thống nhất (thường chọn **cùng chiều kim đồng hồ**).
2. Viết phương trình KVL cho từng mắt lưới theo chiều dòng mắt lưới đã chọn:
   - Tổng độ sụt áp trên các điện trở trong mắt lưới bằng tổng đại số suất điện động của các nguồn áp trong mắt lưới đó.
   - Với điện trở $R_{\text{chung}}$ nằm giữa mắt lưới $k$ và mắt lưới $j$, độ sụt áp khi đi theo mắt lưới $k$ là $R_{\text{chung}} \cdot (I_k - I_j)$.
3. Xử lý các nhánh chứa nguồn dòng lý tưởng:
   - Nếu nguồn dòng $I_s$ nằm ở nhánh biên (chỉ thuộc một mắt lưới $k$): Biết ngay $I_k = \pm I_s$, giảm được một ẩn.
   - Nếu nguồn dòng $I_s$ nằm ở nhánh chung giữa hai mắt lưới $k$ và $j$ (**Siêu mắt lưới - Supermesh**): Tạm bỏ nhánh chứa nguồn dòng để gộp hai mắt lưới thành một vòng lớn, viết 1 phương trình KVL cho vòng lớn đó và bổ sung phương trình ràng buộc $I_k - I_j = \pm I_s$.
4. Giải hệ phương trình tìm dòng mắt lưới, từ đó suy ra dòng điện thực tế trên từng nhánh (nhánh chung bằng hiệu hai dòng mắt lưới, nhánh biên bằng chính dòng mắt lưới).

## Ví dụ minh họa phương pháp dòng mắt lưới

Cho mạch phẳng gồm 2 mắt lưới kề nhau (đặt dòng $I_1$ cho mắt lưới trái và $I_2$ cho mắt lưới phải cùng theo chiều kim đồng hồ):

- Mắt lưới 1 (trái): Nguồn áp $E_1 = 14\text{ V}$ (cực `+` ở trên), nối tiếp điện trở $R_1 = 2\ \Omega$ và nhánh chung có điện trở $R_3 = 4\ \Omega$.
- Mắt lưới 2 (phải): Nhánh chung có điện trở $R_3 = 4\ \Omega$, nối tiếp điện trở $R_2 = 2\ \Omega$ và nguồn áp $E_2 = 6\text{ V}$ (cực `+` ở trên).

**Lời giải**:

1. Viết KVL cho mắt lưới 1 (cùng chiều kim đồng hồ):

   $$+14 - 2I_1 - 4(I_1 - I_2) = 0 \implies 6I_1 - 4I_2 = 14 \implies 3I_1 - 2I_2 = 7 \quad (1)$$

2. Viết KVL cho mắt lưới 2 (cùng chiều kim đồng hồ, đi qua $E_2$ từ `+` sang `-` nên mang dấu `-6`):

   $$-4(I_2 - I_1) - 2I_2 - 6 = 0 \implies -4I_1 + 6I_2 = -6 \implies -2I_1 + 3I_2 = -3 \quad (2)$$

3. Giải hệ phương trình $(1)$ và $(2)$:
   - Nhân $(1)$ với $3$ và $(2)$ với $2$ rồi cộng lại: $5I_1 = 15 \implies I_1 = 3\text{ A}$.
   - Thay vào $(2)$: $-2(3) + 3I_2 = -3 \implies I_2 = 1\text{ A}$.
4. Dòng điện thực tế chảy từ trên xuống qua điện trở chung $R_3$ là: $I_{R3} = I_1 - I_2 = 3 - 1 = 2\text{ A}$.