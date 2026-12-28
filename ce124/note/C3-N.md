---
tags:
- ce124
- ghi-chu-mon-hoc
cap-nhat: 2026-12-28
---

# Chương 3 - Linh kiện bán dẫn 2 (Transistor BJT)

> Trước: [[ce124/note/C2-N]] · Tiếp theo: Chương 04 Transistor tt (chưa có note) · PDF: [Chương 03 - Transistor](<../pdf/[DOCS] - Chương 03 - Transistor.pdf>)
> Liên quan: [[ce124/note/C2-N]] (mối nối P-N của Diode là nền cho mối nối B-E và B-C của BJT) · [[ce124/note/C1-N]] (phân tích DC và định lý Thevenin) · [[ce124/note/C4-N]] (áp dụng BJT vào mạch khuếch đại) · [[topics/electronic/Khuếch đại đảo trong mạch Cực phát chung]] (giải thích chi tiết cơ chế đảo pha của mạch CE) · [[topics/electronic/Khuếch đại cùng pha trong mạch Cực nền chung]] (cơ chế cùng pha của mạch CB) · [[topics/electronic/Phân cực DC và tín hiệu AC trong mạch Cực nền chung]] (vai trò phân cực DC và tụ liên lạc của mạch CB) · [[topics/electronic/Quy tắc xác định cực chung, vào và ra của BJT]] (cực chung, vị trí vào/ra của 3 kiểu mắc BJT) · [[topics/electronic/Khuếch đại cực thu chung (CC)]] (mạch CC / Emitter Follower, tầng đệm)

Tổng hợp đầy đủ kiến thức cốt lõi của Chương 3 về cấu tạo, nguyên lý hoạt động, các vùng trạng thái, đường thẳng lấy điện, 4 kiểu phân cực DC, chuyển mạch và phân tích tín hiệu nhỏ (AC) cho mạch khuếch đại dùng Transistor lưỡng cực (BJT).

## 1. Cấu tạo và Nguyên lý hoạt động của BJT

### 1.1. Sự ra đời và cấu tạo của Transistor BJT

- **Ý tưởng hình thành (Transformative Resistor)**: Khi thay đổi điện áp phân cực cho mối nối bán dẫn, điện trở của linh kiện có thể điều chỉnh từ rất lớn ($\infty$) về rất nhỏ ($\approx 0\ \Omega$) thông qua tín hiệu điều khiển.
- **Cấu tạo BJT (Bipolar Junction Transistor)**: Gồm 3 miền bán dẫn pha tạp xen kẽ tạo thành 2 mối nối P-N, có 3 cực là **Emitter (E - cực phát)**, **Base (B - cực nền)** và **Collector (C - cực thu)**.
- **Hai loại BJT**: **NPN** và **PNP**.
  - Tên gọi **"lưỡng cực"** xuất phát từ việc có cả **2 loại dòng hạt tải** tham gia dẫn điện: dòng **electron** và dòng **lỗ trống (holes)**.
  - Transistor PNP hoạt động tương tự NPN nhưng vai trò hạt tải, cực tính điện áp phân cực và chiều dòng điện ngược lại.
- **Đặc điểm pha tạp (với BJT NPN)**:
  - Miền **Emitter (E)**: Pha tạp rất mạnh (`N+`), nguồn cung cấp hạt tải chính.
  - Miền **Base (B)**: Thiết kế **rất mỏng** và pha tạp rất ít (`P-`).
  - Miền **Collector (C)**: Miền thu nhận hạt tải (`N`).

### 1.2. Nguyên lý hoạt động qua hai giai đoạn phân cực

Để BJT hoạt động trong chế độ khuếch đại (tuyến tính), mối nối **Base-Emitter (B-E) phải phân cực thuận** và mối nối **Base-Collector (B-C) phải phân cực nghịch**:

1. **Giai đoạn 1 (Hình thành dòng $I_B$)**:
   - Mối nối B-E phân cực thuận làm các electron tự do từ Emitter tràn sang Base.
   - Do Base rất mỏng và có ít lỗ trống, chỉ một phần nhỏ electron tái hợp với lỗ trống tại Base và dịch chuyển ra ngoài qua tiếp điểm kim loại cực Base, tạo nên dòng **$I_B$ rất nhỏ**.
2. **Giai đoạn 2 (Hình thành dòng $I_C$)**:
   - Phần lớn electron tự do từ Emitter tràn sang Base không bị tái hợp sẽ khuếch tán tới mối nối B-C (đang phân cực nghịch).
   - Dưới lực hút của cực dương nguồn $V_{CC}$ đặt tại Collector, toàn bộ lượng electron tự do này bị kéo vượt qua vùng B-C sang Collector, tạo nên dòng **$I_C$ rất lớn**.

### 1.3. Quan hệ dòng điện và các thông số cơ bản

- **Quan hệ dòng điện**: $I_C \gg I_B$ và $I_E = I_B + I_C$ (xấp xỉ $I_E \cong I_C$).
- **Hệ số khuếch đại dòng $\beta_{\text{DC}}$**: Tỉ số giữa dòng Collector và dòng Base (thường dao động từ $20$ đến $200$):

  $$\beta_{\text{DC}} = \frac{I_C}{I_B}$$

- **Hệ số truyền đạt dòng $\alpha_{\text{DC}}$**: Tỉ số giữa dòng Collector và dòng Emitter (thường dao động từ $0.95$ đến $0.99$):

  $$\alpha_{\text{DC}} = \frac{I_C}{I_E}$$

- **Liên hệ giữa $\alpha$ và $\beta$ (khi xét dòng rò $I_{CB0}$)**:

  $$I_C = \alpha I_E + I_{CB0} \implies I_C = \frac{\alpha}{1 - \alpha} I_B + \frac{1}{1 - \alpha} I_{CB0} = \beta I_B + (\beta + 1) I_{CB0}$$

  *(Lưu ý: $\beta = \frac{\alpha}{1 - \alpha}$, slide trang 20 in nhầm dấu chia thành $\alpha(1-\alpha)$)*.

## 2. Các dạng mắc BJT và Đường đặc tuyến

### 2.1. Ba cấu hình mắc BJT cơ bản

- **Mạch cực phát chung (EC / CE - Common Emitter)**: Tín hiệu vào ở cực Base ($U_{\text{in}}$), lấy ra ở cực Collector ($U_{\text{out}}$), cực Emitter nối chung. Dùng để khuếch đại điện áp (đảo pha ngõ ra). Đặc tuyến vào là $I_B = f(U_{BE})$ với $U_{CE} = \text{const}$.
- **Mạch cực nền chung (BC / CB - Common Base)**: Tín hiệu vào ở cực Emitter, lấy ra ở cực Collector, cực Base nối chung. Đặc tuyến vào là $I_E = f(U_{EB})$ với $U_{CB} = \text{const}$.
- **Mạch cực thu chung (CC - Common Collector)**: Tín hiệu vào ở cực Base, lấy ra ở cực Emitter, cực Collector nối chung. Đặc tuyến vào là $I_B = f(V_{BC})$ với $U_{EC} = \text{const}$; đặc tuyến ra là $I_E = f(U_{EC})$ theo tham số $I_B$.

<!-- RMB
Trong BC và CC chung, thì nên để ý $$V_BE$$ và tỉ số Alpha / Beta.

$$V_BE = V_B - V_E$$ ảnh hưởng đến $$I_B$$ và $$I_E$$.
-->

### 2.2. Ba vùng hoạt động của BJT

| Vùng hoạt động | Điều kiện điện áp (Si) | Trạng thái mối nối B-E | Trạng thái mối nối B-C | Đặc điểm dòng điện |
| --- | --- | --- | --- | --- |
| Ngưng (Cut-off) | $V_{BE} < 0.7\text{ V}$ | Phân cực nghịch | Phân cực nghịch | $I_B = I_C = I_E = 0\text{ A}$ |
| Tác động / Tuyến tính (Linear) | $V_{BE} > 0.7\text{ V}$ và $V_{CE} > V_{CE(\text{sat})}$ | Phân cực thuận | Phân cực nghịch | $I_C = \beta_{\text{DC}} I_B$, $I_E = I_B + I_C$ |
| Bão hòa (Saturation) | $V_{BE} > 0.7\text{ V}$ và $V_{CE} < V_{CE(\text{sat})}$ | Phân cực thuận | Phân cực thuận | $I_C$ đạt cực đại $I_{C\text{sat}}$, không phụ thuộc $I_B$ |

## 3. Phân tích tín hiệu lớn, Đường tải DC và Điểm tĩnh Q

### 3.1. Phân tích tín hiệu lớn và đường thẳng lấy điện

- **Phân tích tín hiệu lớn (DC Analysis)**: Phân tích với nguồn một chiều (từ vài V đến vài chục V) khi transistor mang tính **phi tuyến** nhằm tìm **điểm hoạt động tĩnh $Q(V_{CEQ}, I_{CQ})$**.
- **Phương trình đường thẳng lấy điện (DC Load Line)** cho mạch EC cơ bản:

  $$V_{CC} = I_C R_C + V_{CE} \iff I_C = -\frac{1}{R_C} V_{CE} + \frac{V_{CC}}{R_C}$$

- **Hai điểm xác định đường tải**:
  - **Điểm ngưng ($M$)**: Cho $I_C = 0 \implies V_{CE} = V_{CC}$.
  - **Điểm bão hòa ($N$)**: Cho $V_{CE} = 0 \implies I_C = \frac{V_{CC}}{R_C}$ (thực tế $V_{CE(\text{sat})} \approx 0.2\text{ V}$).
- **Vai trò của đường thẳng lấy điện**:
  - Xác định điểm tĩnh điều hành $Q$ (giao điểm của đường tải với đường đặc tuyến ứng với dòng $I_{BQ}$).
  - Xác định vùng trạng thái làm việc của BJT (tác động, bão hòa, ngưng) và đánh giá tính tuyến tính của mạch khuếch đại.
  - Thiết kế mạch theo điểm $Q$ mong muốn (lưu ý: khi $R_C$ tăng thì điểm $N$ hạ thấp, đường tải thoải hơn; khi $V_{CC}$ giảm thì đường tải tịnh tiến song song vào trong).

Mẹo ghi nhớ cách phân tích đồ thị:

- Trục tung là dòng ngõ ra.
- Trục hoành là điện áp ngõ ra.
- Họ đường cong là dòng ngõ vào.
- Đường tải DC là hàm số tương quan giữa trục tung và trục hoành.

> Trong đề thi, nếu gặp các câu hỏi về giá trị Rc hay bất kỳ thành phần nào trong mạch nhưng không nói rõ context thì nên ưu tiên xác định giá trị tại điểm tĩnh Q.

Set thông tin về điểm tĩnh Q được xác định bởi các thông số: $V_{CEQ}, I_{CQ}, I_{BQ}, I_{EQ}$.

### 3.2. Ảnh hưởng của vị trí điểm Q và hiện tượng méo tín hiệu

Để mạch khuếch đại hoạt động tuyến tính (tín hiệu ra cùng dạng hình sin, chỉ đảo pha so với ngõ vào), BJT phải làm việc hoàn toàn trong vùng **Linear**:

- **Nếu $Q$ quá gần vùng Saturation**: Nửa chu kì dương của dòng $I_C$ (tương ứng nửa chu kì âm của $V_{ce}$) bị cắt xén phẳng (méo bão hòa).
- **Nếu $Q$ quá gần vùng Cut-off**: Nửa chu kì âm của dòng $I_C$ (tương ứng nửa chu kì dương của $V_{ce}$) bị cắt xén phẳng (méo ngưng).
- **Nếu biên độ tín hiệu AC vào quá lớn**: Tín hiệu ra bị cắt xén ở cả hai đầu Saturation và Cut-off.
- **Nguyên tắc thiết kế**: Phải lựa chọn đồng thời **điện áp phân cực DC (điểm $Q$) hợp lý** (thường gần giữa đường tải) và **biên độ tín hiệu AC hợp lý**.

## 4. Các phương pháp phân cực DC cho BJT

### 4.1. Quy trình chung 3 bước giải mạch phân cực

1. **Bước 1**: Dùng mạch điện ngõ vào (Base-Emitter) để xác định dòng điện ngõ vào ($I_B$ hoặc $I_E$).
2. **Bước 2**: Suy ra dòng điện ngõ ra từ các liên hệ $I_C = \beta I_B$ hoặc $I_C = \alpha I_E$.
3. **Bước 3**: Dùng mạch điện ngõ ra (Collector-Emitter) để tìm các thông số còn lại ($V_{CE}, V_C, V_B, V_E$).

### 4.2. Tổng hợp công thức 4 mạch phân cực BJT

*(Với $V_{BE} = 0.7\text{ V}$ đối với BJT Silicon và $0.3\text{ V}$ đối với Germanium)*

| Kiểu phân cực | Công thức dòng ngõ vào ($I_B$) | Phương trình mạch ra ($V_{CE}$) | Dòng bão hòa ($I_{C\text{sat}}$) |
| --- | --- | --- | --- |
| Cố định (Fixed-Bias) | $I_B = \frac{V_{CC} - V_{BE}}{R_B}$ | $V_{CE} = V_{CC} - R_C I_C$ | $I_{C\text{sat}} = \frac{V_{CC}}{R_C}$ |
| Ổn định cực phát (Emitter-Bias) | $I_B = \frac{V_{CC} - V_{BE}}{R_B + (1+\beta)R_E}$ | $V_{CE} = V_{CC} - (R_C + R_E) I_C$ | $I_{C\text{sat}} = \frac{V_{CC}}{R_C + R_E}$ |
| Cầu chia điện thế (Voltage-Divider) | $I_B = \frac{V_{\text{TH}} - V_{BE}}{R_{\text{TH}} + (1+\beta)R_E}$ | $V_{CE} = V_{CC} - (R_C + R_E) I_C$ | $I_{C\text{sat}} = \frac{V_{CC}}{R_C + R_E}$ |
| Hồi tiếp điện thế (Collector-Feedback) | $I_B = \frac{V_{CC} - V_{BE}}{R_B + \beta(R_C + R_E)}$ | $V_{CE} = V_{CC} - (R_C + R_E) I_C$ | $I_{C\text{sat}} = \frac{V_{CC}}{R_C + R_E}$ |

- **Điều kiện tránh bão hòa ở mạch phân cực cố định**: Cần $V_C > V_B \implies I_C < \frac{V_{CC} - 0.7}{R_C}$.
- **Nhận xét mạch ổn định cực phát**: Việc thêm $R_E$ làm giảm $I_{C\text{sat}}$ so với phân cực cố định, nhưng giúp ổn định điểm làm việc $Q$ trước sự thay đổi của $\beta$.

### 4.3. Chi tiết mạch phân cực cầu phân áp

Đây là mạch phân cực **dùng duy nhất 1 nguồn $V_{CC}$** và phổ biến nhất trong thực tế:

- **Trường hợp lý tưởng (cầu phân áp cứng - khi $I_B \ll I_2$)**: Có thể bỏ qua ảnh hưởng của dòng $I_B$, tính nhanh điện thế cực Base bằng quy tắc chia thế:

  $$V_B \cong \left(\frac{R_2}{R_1 + R_2}\right) V_{CC}, \qquad V_E = V_B - V_{BE}, \qquad I_C \cong I_E = \frac{V_E}{R_E}$$

- **Trường hợp tổng quát (dùng định lý Thevenin tại cực Base)**:

  $$V_{\text{TH}} = V_{BB} = V_{CC} \frac{R_2}{R_1 + R_2}, \qquad R_{\text{TH}} = R_{BB} = \frac{R_1 R_2}{R_1 + R_2}$$

  $$I_E = \frac{V_{\text{TH}} - V_{BE}}{R_E + R_{\text{TH}} / \beta_{\text{DC}}}, \qquad V_{CE} = V_{CC} - I_E (R_C + R_E)$$

## 5. Ứng dụng BJT làm chuyển mạch và Khuếch đại tín hiệu nhỏ

### 5.1. BJT hoạt động như một chuyển mạch

- **Trạng thái ngắt (OFF - vùng Cut-off)**: Khi $V_{\text{in}} = 0\text{ V}$, $I_B = 0 \implies I_C = 0$, BJT tương đương khóa mở ($R_{CE} = \infty$), $V_{\text{out}} = V_{CE} = V_{CC}$.
- **Trạng thái dẫn (ON - vùng Saturation)**: Khi $V_{\text{in}}$ ở mức cao (ví dụ $5\text{ V}$), BJT dẫn bão hòa, tương đương khóa đóng xuống mass, dòng tải đi qua BJT.
- **Bảo vệ tải cảm tính (Relay)**: Khi điều khiển cuộn dây relay bằng BJT (NPN hoặc PNP), cần mắc thêm **diode bảo vệ (Protection diode)** song song ngược chiều với cuộn dây để triệt tiêu xung điện áp cảm ứng ngược khi BJT ngắt đột ngột.

### 5.2. Nguyên lý khuếch đại và ý nghĩa các tụ liên lạc

- **Tác dụng của tụ liên lạc ($C_1, C_2$)**: Được chọn có dung kháng rất nhỏ tại tần số tín hiệu để xem như nối tắt với tín hiệu xoay chiều (AC) và hở mạch với dòng một chiều (DC) $\rightarrow$ **cho thành phần AC đi qua và ngăn thành phần phân cực DC** không làm sai lệch điểm $Q$.
- **Tụ thoát cực phát ($C_E$)**: Mắc song song với $R_E$ để nối tắt $R_E$ xuống mass ở chế độ AC, giúp tăng mạnh độ lợi điện áp $A_V$.
- **Cơ chế khuếch đại đảo pha (mạch CE)**: Khi $V_{\text{in}}(t)$ tăng $\rightarrow V_B(t) = V_B + V_{\text{in}}(t)$ tăng $\rightarrow I_B$ tăng $\rightarrow I_C$ tăng $\rightarrow V_C(t) = V_{CC} - R_C i_C(t)$ giảm. Do đó, **$V_{\text{out}}(t)$ ngược pha với $V_{\text{in}}(t)$**. Xem chi tiết tại [[topics/electronic/Khuếch đại đảo trong mạch Cực phát chung]]; so sánh với mạch CB (cùng pha) tại [[topics/electronic/Khuếch đại cùng pha trong mạch Cực nền chung]].

### 5.3. Mô hình tương đương tín hiệu nhỏ và thông số h

- **Phân tích tín hiệu nhỏ (AC Analysis)**: Tín hiệu AC rất nhỏ trộn trên nền DC nên BJT được tuyến tính hóa quanh điểm $Q$. Mục tiêu là tìm 4 thông số: độ lợi điện áp $A_V = \frac{v_o}{v_i}$, độ lợi dòng $A_i = \frac{i_o}{i_i}$, tổng trở vào $Z_i = \frac{v_i}{i_i}$, tổng trở ra $Z_o = \frac{v_o}{i_o}$ (tính $Z_o$ bằng cách nối tắt nguồn vào $v_i = 0$).
- **Điện trở nội cực phát ($r_e$)**: Tính từ dòng DC tại điểm làm việc $Q$:

  $$r_e = \frac{26\text{ mV}}{I_C} = \frac{26\text{ mV}}{I_E}$$

- **Thông số $h$ (Hybrid parameters)**:
  - $h_i$: Trở kháng ngõ vào.
  - $h_r$: Độ khuếch đại điện áp ngược.
  - $h_f$: Hệ số khuếch đại dòng thuận.
  - $h_o$: Độ hỗ dẫn ngõ ra khi đầu vào ngắn mạch ($r_o = 1/h_{oe}$ hoặc $1/h_{ob}$).
- **Quy đổi giữa mô hình $r_e$ và mô hình thông số $h$**:

  $$\beta r_e = h_{ie}, \qquad \beta = h_{fe}, \qquad r_e = h_{ib}, \qquad h_{fb} = -\alpha \approx -1$$

  $$\beta i_b = g_m v_{be} \quad \left(\text{với } g_m = \frac{1}{r_e}\right)$$

### 5.4. Bảng công thức mạch khuếch đại cực phát chung

| Cấu hình mạch khuếch đại CE | Độ lợi điện áp ($A_V$) | Tổng trở vào ($Z_i$) | Tổng trở ra ($Z_o$) | Độ lợi dòng ($A_i$) |
| --- | --- | --- | --- | --- |
| Phân cực cố định có $R_E$ (không có $C_E$) | $A_V = -\frac{R_C}{r_e + R_E} \approx -\frac{R_C}{R_E}$ | $Z_i = R_B \parallel Z_b$ với $Z_b = \beta(r_e + R_E) \approx \beta R_E$ | $Z_o = R_C$ | $A_i = -A_V \frac{Z_i}{R_C}$ |
| Phân cực cố định có $C_E$ (hoặc nối mass E) | $A_V = -\frac{R_C}{r_e}$ | $Z_i = R_B \parallel \beta r_e$ | $Z_o = R_C$ | $A_i = -A_V \frac{Z_i}{R_C}$ |
| Cầu phân áp có $R_E$ (không có $C_E$) | $A_V = -\frac{R_C}{r_e + R_E} \approx -\frac{R_C}{R_E}$ | $Z_i = R_1 \parallel R_2 \parallel Z_b$ với $Z_b \approx \beta R_E$ | $Z_o = R_C$ | $A_i = -A_V \frac{Z_i}{R_C}$ |
| Cầu phân áp có $C_E$ (hoặc nối mass E) | $A_V = -\frac{R_C}{r_e}$ | $Z_i = R_1 \parallel R_2 \parallel \beta r_e$ | $Z_o = R_C$ | $A_i = -A_V \frac{Z_i}{R_C}$ |
| Hồi tiếp điện thế có $R_E$ | $A_V = -\frac{R_C}{r_e + R_E} \approx -\frac{R_C}{R_E}$ | $Z_i = \frac{\beta R_E R_B}{R_B + \beta R_E \|A_V\|}$ | $Z_o = R_C \parallel R_B$ | $A_i = -A_V \frac{Z_i}{R_C}$ |

*(Ghi chú: Ở slide trang 96 công thức $A_V$ cho mạch cầu phân áp có $C_E$ in nhầm thành $-\frac{R_C}{r_E}$, giá trị đúng là $-\frac{R_C}{r_e}$ như trang 94).*

## 6. Ví dụ mẫu và Câu hỏi ôn tập trong slide

### 6.1. Câu hỏi kiểm tra lý thuyết và thiết kế

1. **Kiểm tra 15 phút (Trang 1 - phần Diode)**: Thiết kế mạch chỉnh lưu toàn chu kỳ sử dụng mô hình thực của Diode; vẽ lại hình dáng hiệu điện thế đầu ra và xác định giá trị cực đại của hiệu điện thế.
2. **Kiểm tra 15 phút (Trang 54 - phần Transistor)**: Nêu các vùng hoạt động của transistor khi thay đổi $V_{BE}$ và $V_{CE}$.

### 6.2. Các ví dụ tính toán mạch phân cực BJT

1. **Ví dụ phân cực dùng 2 nguồn $V_{BB}, V_{CC}$ (Trang 32, 34, 35)**: Cho mạch BJT có $R_B = 22\text{ k}\Omega$, $R_C = 220\ \Omega$, $V_{CC} = 9\text{ V}$, $V_{BE} = 0.7\text{ V}$, $\beta_{\text{DC}} = 90$. Tính $I_B, I_C, I_E, V_{CE}, V_{CB}$ trong 3 trường hợp:
   - $V_{BB} = 6\text{ V}$ $\rightarrow$ ĐS: $0.24\text{ mA},\ 21.6\text{ mA},\ 21.84\text{ mA},\ 4.25\text{ V},\ 3.55\text{ V}$.
   - $V_{BB} = 9\text{ V}$ $\rightarrow$ ĐS: $0.38\text{ mA},\ 34\text{ mA},\ 34.37\text{ mA},\ 1.53\text{ V},\ 0.83\text{ V}$.
   - $V_{BB} = 10.7\text{ V}$ $\rightarrow$ ĐS: $0.45\text{ mA},\ 40.9\text{ mA},\ 41.35\text{ mA},\ 0\text{ V},\ -0.7\text{ V}$ (chạm vùng bão hòa).
2. **Ví dụ đường đặc tuyến tĩnh DC Load Line (Trang 44–47)**: Cho mạch có $V_{BB} = 0\text{ V} - 5\text{ V}$, $R_B = 10\text{ k}\Omega$, $\beta_{\text{DC}} = 100$, $R_C = 220\ \Omega$, $V_{CC} = 10\text{ V}$. Vẽ đường tải tĩnh trên họ đặc tuyến ra $I_C - V_{CE}$ và khảo sát sự thay đổi của đường tải khi $R_C$ tăng lên $330\ \Omega$ hoặc khi $V_{CC}$ giảm xuống $8\text{ V}$.
3. **Ví dụ mạch cầu phân áp (Trang 72–73)**: Cho mạch có $V_{CC} = +10\text{ V}$, $R_1 = 10\text{ k}\Omega$, $R_2 = 5.6\text{ k}\Omega$, $R_C = 1.0\text{ k}\Omega$, $R_E = 560\ \Omega$, $\beta_{\text{DC}} = 100$:
   - Trường hợp lý tưởng (xem $I_B \approx 0$): ĐS $I_C = 5.16\text{ mA}$, $V_{CE} = 1.95\text{ V}$.
   - Trường hợp thực tế (dùng định lý Thevenin tại B): ĐS $V_{\text{TH}} = 3.59\text{ V}$, $R_{\text{TH}} = 3.59\text{ k}\Omega$ *(slide ghi nhầm đơn vị là Ohm)*, $I_C = 4.85\text{ mA}$, $V_{CE} = 2.43\text{ V}$.
