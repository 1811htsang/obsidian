---
tags:
  - electronic
  - rule
  - method
---

# Định lý Tương đương Thevenin và Norton

> Thuộc: [[Phân tích Mạch điện - Tổng quan]] · Liên quan: [[Kirchhoff]] · [[Phương pháp thế nút]] · [[Phương pháp dòng mắt lưới]] · [[Quy tắc chia dòng áp]]

Định lý Thevenin và định lý Norton là hai công cụ cực kỳ mạnh mẽ giúp đơn giản hóa một mạch điện tuyến tính phức tạp (chỉ xét tại hai đầu cực $A, B$) thành một mạch tương đương chỉ gồm **1 nguồn** và **1 điện trở**. Điều này đặc biệt hữu ích khi cần khảo sát sự thay đổi của tải $R_L$ hoặc phân cực cho linh kiện bán dẫn (Diode, BJT, FET).

## 1. Định lý Thevenin

### 1.1. Phát biểu và mô hình Thevenin

- **Phát biểu**: Bất kỳ mạch điện tuyến tính một cửa (có hai đầu cực $A$ và $B$) nào cũng có thể được thay thế bằng một **nguồn áp lý tưởng $V_{\text{th}}$** mắc **nối tiếp** với một **điện trở tương đương $R_{\text{th}}$**.
- **Thông số mô hình**:
  - $V_{\text{th}}$ (hoặc $E_{\text{th}}$): Điện áp hở mạch đo tại hai đầu $A, B$ khi đã tháo bỏ tải ($V_{\text{th}} = V_{AB,\text{hở}}$).
  - $R_{\text{th}}$: Điện trở tương đương nhìn từ hai đầu $A, B$ sau khi đã triệt tiêu toàn bộ các nguồn độc lập trong mạch.

### 1.2. Quy trình tìm mạch tương đương Thevenin

1. **Bước 1 - Tách tải**: Tháo bỏ nhánh tải (nếu có) ra khỏi hai cực $A$ và $B$ để mạch ở trạng thái hở mạch tại $A, B$.
2. **Bước 2 - Tính điện áp Thevenin ($V_{\text{th}}$)**: Sử dụng các phương pháp phân tích mạch (chia thế, KCL/KVL, thế nút, dòng mắt lưới) để tính hiệu điện thế hở mạch $U_{AB} = V_A - V_B$.
3. **Bước 3 - Tính điện trở Thevenin ($R_{\text{th}}$)**: Tùy vào loại nguồn có trong mạch mà áp dụng một trong các cách sau:
   - **Mạch chỉ chứa nguồn độc lập**: Triệt tiêu các nguồn độc lập bằng cách **nối tắt (ngắn mạch) nguồn áp** và **cắt bỏ (hở mạch) nguồn dòng**, sau đó tính điện trở tương đương $R_{AB}$.
   - **Mạch có cả nguồn độc lập và nguồn phụ thuộc**: Không được triệt tiêu nguồn phụ thuộc. Tính thêm dòng ngắn mạch $I_{\text{sc}}$ khi nối tắt $A, B$ rồi suy ra $R_{\text{th}} = \frac{V_{\text{th}}}{I_{\text{sc}}}$; hoặc triệt tiêu nguồn độc lập rồi đặt một nguồn thử ($U_{\text{thử}} = 1\text{ V}$ hoặc $I_{\text{thử}} = 1\text{ A}$) vào hai đầu $A, B$ để tính $R_{\text{th}} = \frac{U_{\text{thử}}}{I_{\text{thử}}}$.
   - **Mạch chỉ có nguồn phụ thuộc (không có nguồn độc lập)**: Khi đó $V_{\text{th}} = 0\text{ V}$, bắt buộc dùng nguồn thử đặt vào $A, B$ để xác định $R_{\text{th}}$.

## 2. Định lý Norton

### 2.1. Phát biểu và mô hình Norton

- **Phát biểu**: Bất kỳ mạch điện tuyến tính một cửa nào tại hai đầu cực $A, B$ cũng có thể được thay thế bằng một **nguồn dòng lý tưởng $I_{\text{N}}$** mắc **song song** với một **điện trở tương đương $R_{\text{N}}$**.
- **Thông số mô hình**:
  - $I_{\text{N}}$: Dòng điện ngắn mạch chạy từ cực $A$ sang cực $B$ khi nối tắt trực tiếp hai cực $A, B$ ($I_{\text{N}} = I_{\text{sc}}$).
  - $R_{\text{N}}$: Điện trở tương đương nhìn từ hai đầu $A, B$ khi triệt tiêu các nguồn độc lập (giá trị bằng đúng $R_{\text{th}}$).

### 2.2. Quy trình tìm mạch tương đương Norton

1. **Bước 1 - Tách tải**: Tháo bỏ nhánh tải ra khỏi hai cực $A$ và $B$.
2. **Bước 2 - Tính dòng điện Norton ($I_{\text{N}}$)**: Nối tắt hai cực $A$ và $B$ bằng một dây dẫn lý tưởng ($R_{\text{dây}} = 0$), sau đó tính dòng điện $I_{\text{sc}}$ chạy qua dây nối tắt theo chiều từ $A$ sang $B$.
3. **Bước 3 - Tính điện trở Norton ($R_{\text{N}}$)**: Thực hiện giống hệt Bước 3 của định lý Thevenin ($R_{\text{N}} = R_{\text{th}}$).

## 3. Chuyển đổi qua lại giữa Thevenin và Norton

Do mô tả cùng một mạch điện tuyến tính nhìn từ hai đầu $A, B$, hai mô hình Thevenin và Norton có thể biến đổi trực tiếp cho nhau theo phép biến đổi nguồn tương đương:

- **Quan hệ điện trở**: $R_{\text{th}} = R_{\text{N}}$
- **Từ Norton sang Thevenin**: $V_{\text{th}} = I_{\text{N}} \cdot R_{\text{N}}$
- **Từ Thevenin sang Norton**: $I_{\text{N}} = \frac{V_{\text{th}}}{R_{\text{th}}}$
- **Quy ước chiều nguồn**: Mũi tên của nguồn dòng $I_{\text{N}}$ luôn hướng về cực dương (`+`) của nguồn áp $V_{\text{th}}$ (tức hướng về đầu $A$ nếu $V_A - V_B > 0$).

## 4. Ví dụ minh họa (Bài tập trang 37 trong slide)

Tìm mạch tương đương Thevenin và Norton tại hai đầu $A, B$ của mạch điện sau:

- Phía bên trái nút $A$: Nguồn dòng $18\text{ A}$ (hướng lên) mắc song song với điện trở $2\ \Omega$, nối tiếp với điện trở $1\ \Omega$ đi vào nút $A$.
- Phía bên phải nút $A$: Điện trở $6\ \Omega$ nối từ nút $A$ sang một nhánh gồm điện trở $12\ \Omega$ mắc song song với nguồn áp $18\text{ V}$ (cực `+` ở trên, `-` ở dưới).
- Dây dẫn chung phía dưới là nút $B$.

### 4.1. Cách 1 - Tìm trực tiếp mạch Thevenin

1. **Tính $R_{\text{th}}$**:
   - Triệt tiêu nguồn độc lập: Cắt bỏ (hở mạch) nguồn dòng $18\text{ A}$; nối tắt (ngắn mạch) nguồn áp $18\text{ V}$.
   - Nhánh trái từ $A$ xuống $B$: Gồm $1\ \Omega$ nối tiếp $2\ \Omega$, tổng trở là $R_{\text{trái}} = 1 + 2 = 3\ \Omega$.
   - Nhánh phải từ $A$ xuống $B$: Nguồn $18\text{ V}$ bị nối tắt làm điện trở $12\ \Omega$ song song với nó bị ngắn mạch (bỏ qua), chỉ còn điện trở $R_{\text{phải}} = 6\ \Omega$ nối giữa $A$ và $B$.
   - Hai nhánh mắc song song nhau giữa $A$ và $B$:

     $$R_{\text{th}} = R_{\text{trái}} \parallel R_{\text{phải}} = \frac{3 \times 6}{3 + 6} = 2\ \Omega$$

2. **Tính $V_{\text{th}} = V_{AB}$**:
   - Chọn nút đáy $B$ làm nút chuẩn ($V_B = 0\text{ V}$).
   - Ở phía trái, biến đổi nguồn dòng $18\text{ A}$ song song $2\ \Omega$ thành nguồn áp $18 \times 2 = 36\text{ V}$ nối tiếp $2\ \Omega$. Cộng thêm $1\ \Omega$ nối tiếp thành nhánh có nguồn $36\text{ V}$ nối tiếp $3\ \Omega$ đi vào nút $A$.
   - Ở phía phải, nút nối giữa $6\ \Omega$ và $12\ \Omega$ mắc song song với nguồn áp $18\text{ V}$ nên có điện thế cố định là $18\text{ V}$.
   - Viết phương trình KCL (thế nút) tại nút $A$:

     $$\frac{V_A - 36}{3} + \frac{V_A - 18}{6} = 0$$

   - Quy đồng mẫu số $6$:

     $$2(V_A - 36) + (V_A - 18) = 0 \implies 3V_A = 90 \implies V_A = 30\text{ V}$$

   - Vậy mạch tương đương Thevenin gồm nguồn áp $V_{\text{th}} = 30\text{ V}$ nối tiếp điện trở $R_{\text{th}} = 2\ \Omega$.

### 4.2. Cách 2 - Suy ra và kiểm tra bằng mạch Norton

- Từ kết quả Thevenin, suy ra mạch tương đương Norton gồm:
  - $R_{\text{N}} = R_{\text{th}} = 2\ \Omega$
  - $I_{\text{N}} = \frac{V_{\text{th}}}{R_{\text{th}}} = \frac{30}{2} = 15\text{ A}$ (hướng từ $B$ lên $A$).
- **Kiểm tra chéo bằng cách nối tắt $A$ xuống $B$**: Khi nối $A$ xuống đất $B$ ($V_A = 0\text{ V}$), dòng điện từ nhánh trái đổ về $A$ là $\frac{36}{3} = 12\text{ A}$, dòng từ nhánh phải đổ về $A$ là $\frac{18}{6} = 3\text{ A}$. Tổng dòng ngắn mạch chạy từ $A$ sang $B$ là $I_{\text{N}} = 12 + 3 = 15\text{ A}$ (khớp hoàn toàn).

## 5. Tổng hợp và Mở rộng kiến thức ôn tập

### 5.1. Bảng so sánh Thevenin và Norton

| Tiêu chí | Định lý Thevenin | Định lý Norton |
| --- | --- | --- |
| Cấu trúc mạch | Nguồn áp $V_{\text{th}}$ **nối tiếp** $R_{\text{th}}$ | Nguồn dòng $I_{\text{N}}$ **song song** $R_{\text{N}}$ |
| Giá trị nguồn | Điện áp hở mạch $V_{AB,\text{hở}}$ | Dòng điện ngắn mạch $I_{AB,\text{sc}}$ |
| Điện trở tương đương | $R_{\text{th}} = R_{AB}$ (khi triệt tiêu nguồn) | $R_{\text{N}} = R_{\text{th}}$ |
| Điều kiện truyền công suất cực đại | Tải $R_L = R_{\text{th}}$ | Tải $R_L = R_{\text{N}}$ |

### 5.2. Định lý truyền công suất cực đại và Mở rộng AC

- **Truyền công suất cực đại (Maximum Power Transfer)**: Khi gắn một điện trở tải $R_L$ vào hai đầu $A, B$ của mạch tương đương Thevenin, công suất tiêu tán trên tải đạt cực đại khi $R_L = R_{\text{th}}$. Giá trị công suất cực đại khi đó là:

  $$P_{\max} = \frac{V_{\text{th}}^2}{4 R_{\text{th}}}$$

- **Mở rộng cho mạch xoay chiều (AC)**: Thay các đại lượng thực bằng đại lượng phức: điện trở tương đương $R_{\text{th}}$ thành trở kháng phức $Z_{\text{th}} = R_{\text{th}} + jX_{\text{th}}$; nguồn $V_{\text{th}}, I_{\text{N}}$ thành $\dot{V}_{\text{th}}, \dot{I}_{\text{N}}$. Điều kiện phối hợp trở kháng để tải nhận công suất tác dụng cực đại trong mạch AC là $Z_L = Z_{\text{th}}^*$ (liên hợp phức của $Z_{\text{th}}$).
