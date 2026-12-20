---
tags:
  - electronic
  - rule
---

# Quy tắc Chia Thế và Quy tắc Chia Dòng

> Thuộc: [[Phân tích Mạch điện - Tổng quan]] · Liên quan: [[Kirchhoff]] (suy ra từ định luật Ohm và Kirchhoff) · [[Định lý tương đương]]

Quy tắc chia thế và chia dòng là hai công cụ tính nhanh được suy ra trực tiếp từ định luật Ohm và định luật Kirchhoff. Chúng giúp xác định nhanh điện áp trên các phần tử mắc nối tiếp và dòng điện qua các nhánh mắc song song.

## 1. Quy tắc chia thế (Voltage Divider Rule)

### 1.1. Điều kiện áp dụng và công thức chia thế

- **Điều kiện áp dụng**: Các điện trở mắc **nối tiếp** với nhau (không có nhánh rẽ ở giữa, tức có cùng một cường độ dòng điện $I$ chạy qua).
- **Công thức tổng quát** cho $n$ điện trở $R_1, R_2, \dots, R_n$ mắc nối tiếp dưới tổng hiệu điện thế $U$:

  $$U_k = U \cdot \frac{R_k}{R_{\text{tđ}}} = U \cdot \frac{R_k}{R_1 + R_2 + \dots + R_n}$$

- **Trường hợp 2 điện trở** $R_1$ và $R_2$ mắc nối tiếp:

  $$U_1 = U \cdot \frac{R_1}{R_1 + R_2}, \qquad U_2 = U \cdot \frac{R_2}{R_1 + R_2}$$

- **Nguyên tắc ghi nhớ**: Sụt áp trên mỗi điện trở **tỉ lệ thuận** với giá trị điện trở đó (điện trở càng lớn thì điện áp rơi càng lớn).

<!-- RMB
Tính U trên trở nào thì tử số là trị số trở đó.

Tính trên nút nào thì phải tính U theo trở nằm phía sau nút đó.
-->

### 1.2. Ví dụ minh họa quy tắc chia thế

Cho mạch gồm 3 điện trở $R_1 = 2\ \Omega$, $R_2 = 4\ \Omega$ và $R_3 = 6\ \Omega$ mắc nối tiếp vào nguồn điện áp $U = 12\text{ V}$. Tính điện áp rơi trên từng điện trở.

1. Tính tổng trở tương đương:

   $$R_{\text{tđ}} = R_1 + R_2 + R_3 = 2 + 4 + 6 = 12\ \Omega$$

2. Áp dụng quy tắc chia thế:
   - $U_1 = 12 \cdot \frac{2}{12} = 2\text{ V}$
   - $U_2 = 12 \cdot \frac{4}{12} = 4\text{ V}$
   - $U_3 = 12 \cdot \frac{6}{12} = 6\text{ V}$

3. Kiểm tra lại theo KVL: $U_1 + U_2 + U_3 = 2 + 4 + 6 = 12\text{ V}$ (đúng).

### 1.3. Ứng dụng thực tế trong mạch điện tử

Trong các mạch cảm biến (như mạch điều khiển LED dùng quang điện trở LDR), cầu phân áp nối tiếp được dùng để chuyển đổi sự thay đổi điện trở của cảm biến thành sự thay đổi điện áp nhằm kích hoạt chân Base của transistor.

### 1.4. Lấy điện áp ra so với GND

Khi $R_1$ nối với nguồn và $R_2$ nối xuống GND, ngõ ra lấy tại nút giữa so với GND:

$$U_{\text{ra}} = U_{\text{vào}} \cdot \frac{R_2}{R_1 + R_2}$$

- Tử số là $R_2$ (điện trở nối GND), nên tăng $R_2$ làm $U_{\text{ra}}$ tăng. Nếu đảo vị trí để $R_1$ nối GND và lấy áp trên $R_1$, tử số sẽ là $R_1$.
- Cả hai điện trở đều ảnh hưởng đến $U_{\text{ra}}$: $R_1$ nằm ở mẫu số và quyết định dòng chạy qua toàn mạch.
- Nếu đo hiệu điện thế giữa hai đầu một điện trở bất kỳ (thay vì so với GND chung), ta vẫn thu được sụt áp trên chính điện trở đó, dù nó có nối GND hay không.

## 2. Quy tắc chia dòng (Current Divider Rule)

### 2.1. Điều kiện áp dụng và công thức chia dòng

- **Điều kiện áp dụng**: Các điện trở mắc **song song** với nhau (cùng chung hai nút, tức có cùng một hiệu điện thế $U$ đặt lên hai đầu).
- **Công thức tổng quát** cho $n$ điện trở mắc song song với tổng dòng đi vào nút là $I$:

  $$I_k = I \cdot \frac{R_{\text{tđ}}}{R_k}$$

  Trong đó điện trở tương đương được tính bởi:

  $$\frac{1}{R_{\text{tđ}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}$$

- **Trường hợp 2 điện trở** $R_1 \parallel R_2$ (rất thường gặp):

  $$I_1 = I \cdot \frac{R_2}{R_1 + R_2}, \qquad I_2 = I \cdot \frac{R_1}{R_1 + R_2}$$

- **Nguyên tắc ghi nhớ**: Dòng điện qua mỗi nhánh **tỉ lệ nghịch** với điện trở nhánh đó (điện trở càng nhỏ thì dòng chạy qua càng lớn). Với công thức 2 nhánh, tử số luôn là **điện trở của nhánh còn lại**.

### 2.2. Ví dụ minh họa quy tắc chia dòng

- **Ví dụ 1 (Mạch 2 nhánh song song)**: Tổng dòng $I = 12\text{ A}$ đi vào hai điện trở mắc song song $R_1 = 4\ \Omega$ và $R_2 = 8\ \Omega$.
  - $I_1 = 12 \cdot \frac{8}{4 + 8} = 8\text{ A}$
  - $I_2 = 12 \cdot \frac{4}{4 + 8} = 4\text{ A}$
  - Kiểm tra theo KCL: $I_1 + I_2 = 8 + 4 = 12\text{ A}$ (đúng).

- **Ví dụ 2 (Mạch 3 nhánh song song)**: Tổng dòng $I = 12\text{ A}$ đi vào ba điện trở song song $R_1 = 2\ \Omega$, $R_2 = 3\ \Omega$, $R_3 = 6\ \Omega$.
  1. Tính $R_{\text{tđ}}$:

     $$\frac{1}{R_{\text{tđ}}} = \frac{1}{2} + \frac{1}{3} + \frac{1}{6} = 1 \implies R_{\text{tđ}} = 1\ \Omega$$

  2. Áp dụng công thức tổng quát $I_k = I \cdot \frac{R_{\text{tđ}}}{R_k}$:
     - $I_1 = 12 \cdot \frac{1}{2} = 6\text{ A}$
     - $I_2 = 12 \cdot \frac{1}{3} = 4\text{ A}$
     - $I_3 = 12 \cdot \frac{1}{6} = 2\text{ A}$

## 3. Mở rộng cho mạch xoay chiều (AC)

Trong mạch xoay chiều hình sin xác lập, quy tắc chia thế và chia dòng vẫn giữ nguyên cấu trúc công thức bằng cách thay điện trở $R$ bằng trở kháng phức $Z$ (với $Z_R = R$, $Z_L = j\omega L$, $Z_C = -j/(\omega C)$):

- **Chia thế AC** (nối tiếp):

  $$\dot{U}_k = \dot{U} \cdot \frac{Z_k}{Z_1 + Z_2 + \dots + Z_n}$$

- **Chia dòng AC** (2 nhánh song song $Z_1 \parallel Z_2$):

  $$\dot{I}_1 = \dot{I} \cdot \frac{Z_2}{Z_1 + Z_2}, \qquad \dot{I}_2 = \dot{I} \cdot \frac{Z_1}{Z_1 + Z_2}$$

## 4. So sánh nhanh và Lưu ý tránh sai sót

### 4.1. Bảng so sánh hai quy tắc

| Tiêu chí | Quy tắc chia thế | Quy tắc chia dòng |
| --- | --- | --- |
| Cấu trúc mạch | Mắc nối tiếp (cùng dòng $I$) | Mắc song song (cùng áp $U$) |
| Công thức (n=2) | $U_1 = U R_1/(R_1+R_2)$ | $I_1 = I R_2/(R_1+R_2)$ |
| Tử số (n=2) | Điện trở nhánh đang xét | Điện trở nhánh còn lại |
| Tính chất tỉ lệ | Tỉ lệ thuận với $R$ | Tỉ lệ nghịch với $R$ |

### 4.2. Các lỗi thường gặp cần tránh

- **Nhầm tử số khi chia dòng 2 nhánh**: Nhiều bạn lấy $R_1$ ở tử số để tính $I_1$. Luôn nhớ nhánh có trở nhỏ hơn sẽ nhận dòng lớn hơn, nên tử số phải là điện trở của nhánh còn lại ($R_2$).
- **Áp dụng công thức 2 nhánh cho 3 nhánh trở lên**: Với từ 3 nhánh song song trở lên, bắt buộc phải tính $R_{\text{tđ}}$ rồi dùng công thức tổng quát $I_k = I \cdot (R_{\text{tđ}} / R_k)$ hoặc gộp các nhánh còn lại thành một điện trở tương đương trước.
- **Quên kiểm tra điều kiện nối tiếp hoặc song song**: Nếu giữa hai điện trở có thêm nhánh rẽ nối tải khác (như ở đầu ra cầu phân áp khi có tải mắc song song với $R_2$), phải tính trở tương đương của cụm song song đó trước khi áp dụng quy tắc chia thế.
