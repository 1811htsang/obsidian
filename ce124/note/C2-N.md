---
tags:
- ce124
- ghi-chu-mon-hoc
cap-nhat: 2026-12-28
---

# Chương 2 - Linh kiện bán dẫn 1 (Diode)

Tổng hợp các kiến thức cốt lõi về vật liệu bán dẫn, chuyển tiếp P-N, cấu tạo, đặc tuyến, mô hình, các mạch ứng dụng của Diode thường / Diode Zener và hệ thống câu hỏi, bài tập ôn tập cuối chương.

## 1. Vật liệu bán dẫn

### 1.1. Phân loại vật liệu theo tính chất điện

| Loại vật liệu                    | Số electron hóa trị       | Đặc điểm vùng năng lượng (Band gap)          | Khả năng dẫn điện                         |
| -------------------------------- | ------------------------- | -------------------------------------------- | ----------------------------------------- |
| Vật liệu dẫn điện (Conductor)    | 1 đến 3 electron          | Vùng hóa trị và vùng dẫn chồng lấp (Overlap) | Rất tốt                                   |
| Vật liệu bán dẫn (Semiconductor) | 4 electron                | Vùng cấm hẹp                                 | Dẫn điện có điều kiện (nhiệt độ, pha tạp) |
| Vật liệu cách điện (Insulator)   | Lớp hóa trị bão hòa (đầy) | Vùng cấm rất rộng                            | Không dẫn điện                            |

### 1.2. So sánh Silicon với Đồng và Germanium

- **Silicon (Si) vs Đồng (Cu)**:
  - Lực hút của lõi nguyên tử: lõi `+4` (Si) lớn hơn lõi `+1` (Cu).
  - Năng lượng của $e^-$ ở lớp vỏ ngoài cùng: lớp vỏ thứ 3 (Si) có năng lượng thấp và liên kết chặt hơn lớp vỏ thứ 4 (Cu).
  - Kết luận: **Đồng dẫn điện tốt hơn Silicon**.
- **Silicon (Si) vs Germanium (Ge)**:
  - Cùng có lõi `+4` (4 electron hóa trị).
  - Electron hóa trị của Si nằm ở lớp vỏ thứ 3 (gần nhân hơn) so với lớp vỏ thứ 4 của Ge.
  - Kết luận: **Silicon hoạt động ổn định hơn Germanium** (ít bị ảnh hưởng bởi kích thích nhiệt tạo dòng rò).

### 1.3. Cơ chế dẫn điện và hai loại dòng điện

- **Cơ chế dẫn điện**: Khi cung cấp năng lượng (nhiệt độ), $e^-$ tại vùng hóa trị (valence band) nhận đủ năng lượng để "nhảy" lên vùng dẫn (conduction band), tạo thành cặp **electron tự do - lỗ trống (electron-hole pair)** giúp vật liệu bán dẫn dẫn điện.
- **Dòng electron (Electron current)**: Khi đặt điện trường ngoài vào hai đầu vật liệu bán dẫn, các $e^-$ tự do ở vùng dẫn dịch chuyển từ cực âm (`-`) sang cực dương (`+`).
- **Dòng lỗ trống (Hole current)**: Chỉ xuất hiện tại **vùng vỏ hóa trị (valence shell)** do sự kết hợp lại (lấp chỗ) của các $e^-$ lân cận vào các vị trí lỗ trống mới hình thành.

## 2. Chuyển tiếp P-N

### 2.1. Pha tạp bán dẫn loại N và loại P

Để tăng khả năng dẫn điện, người ta pha tạp thêm nguyên tố khác vào bán dẫn tinh khiết. Lưu ý rằng cả bán dẫn loại N và loại P đều **trung hòa về điện**.

- **Bán dẫn loại N (N-type)**: Pha tạp các nguyên tố **nhóm V** (như Sb). Dùng 4 electron tạo liên kết cộng hóa trị với Si, còn dư 1 electron lớp ngoài liên kết lỏng lẻo $\rightarrow$ dẫn điện chủ yếu bằng **electron** (hạt tải đa số).
- **Bán dẫn loại P (P-type)**: Pha tạp các nguyên tố **nhóm III** (như B). Dùng 3 electron tạo liên kết với Si, liên kết thứ 4 bị thiếu 1 electron tạo thành 1 **lỗ trống** $\rightarrow$ dẫn điện chủ yếu bằng **lỗ trống** (hạt tải đa số).

### 2.2. Quá trình hình thành vùng hiếm

- Khi ghép vùng bán dẫn loại P và loại N lại tạo thành chuyển tiếp P-N, electron từ vùng N khuếch tán sang vùng P và lỗ trống từ vùng P khuếch tán sang vùng N.
- Tại mặt tiếp xúc hình thành **vùng hiếm / vùng nghèo (Depletion region)** chứa các ion cố định trái dấu (ion âm bên P, ion dương bên N).
- Vùng hiếm tạo ra một điện trường nội tại và **hiệu điện thế rào cản (Barrier potential)** ngăn cản quá trình khuếch tán tiếp tục cho đến khi đạt trạng thái cân bằng.

## 3. Cấu tạo, Nguyên tắc hoạt động và Đặc tính Diode

### 3.1. Cấu tạo và ký hiệu Diode

- Diode gồm 2 miền bán dẫn ghép nối: phần bán dẫn loại **P** là **Anode (A, `+`)**, phần bán dẫn loại **N** là **Cathode (K, `-`)**.
- Nguyên lý tổng quát: Dẫn điện theo chiều thuận (từ A sang K) và khóa (điện trở vô cùng lớn theo mô hình lý tưởng) theo chiều ngược lại.
- Các kiểu đóng gói phổ biến: Xuyên lỗ (`DO-14`, `DO-21`, `TO-220A`...) và dán bề mặt (`SOD-123`, `SOD-323`, `SOT-23`...).

### 3.2. Phân cực thuận và phân cực nghịch

- **Phân cực thuận (Forward bias - điều kiện để diode dẫn điện)**:
  - Nối cực dương (`+`) của nguồn một chiều với **Anode (P)**, cực âm (`-`) với **Cathode (N)**.
  - Điện trường ngoài ngược chiều với điện trường nội tại $\rightarrow$ làm **thu hẹp độ rộng vùng hiếm**.
  - Điều kiện dẫn: Điện áp nguồn đặt vào phải lớn hơn **hiệu điện thế ngưỡng** (điểm gối Knee $\approx 0.7\text{ V}$ đối với Silicon).
- **Phân cực nghịch (Reverse bias - điều kiện để diode không dẫn điện)**:
  - Nối cực âm (`-`) của nguồn với **Anode (P)**, cực dương (`+`) với **Cathode (N)**.
  - Điện trường ngoài làm **mở rộng độ rộng vùng hiếm** $\rightarrow$ diode khóa.
  - Khi điện áp nghịch vượt quá **điện áp đánh thủng ($V_{\text{BR}}$)**, xảy ra hiệu ứng thác lũ (**avalanche effect**) làm dòng nghịch tăng vọt rất nhanh.

<!-- RMB
Phân cực ở Diode tập trung vào khả năng cho phép dòng điện đi qua nó.

Khi làm bài, cần nhớ trừ đi điện áp ngưỡng $V_B$ (0.7 V với Si) để tính dòng điện thực tế đi qua diode.
-->

### 3.3. Đặc tính V-I và ảnh hưởng của nhiệt độ

- **Vùng phân cực thuận ($V_F, I_F$)**:
  - Khi $V_F = 0\text{ V} \Rightarrow I_F = 0\text{ A}$.
  - Khi $V_F$ tăng đến ngưỡng ($0.7\text{ V}$): $I_F$ tăng nhẹ. Khi $V_F > 0.7\text{ V}$: $I_F$ tăng rất nhanh.
  - Bắt buộc dùng **điện trở giới hạn dòng** ($R_{\text{LIMIT}}$) nối tiếp với diode để tránh dòng thuận quá lớn gây cháy linh kiện.
  - Do điện áp và dòng điện thay đổi phi tuyến, diode có thể được xem như một **biến trở** có giá trị thay đổi phụ thuộc vào điện áp đặt vào hai đầu của nó.
- **Vùng phân cực nghịch ($V_R, I_R$)**:
  - Khi $0 < V_{\text{Bias}} < V_{\text{BR}}$, chỉ có dòng rò vô cùng bé (cỡ $\mu\text{A}$, thường xem như $I = 0\text{ A}$).
  - Giá trị $V_{\text{BR}}$ phụ thuộc vào mức độ pha tạp và được nhà sản xuất quy định. Diode thường không hoạt động bình thường ở vùng này (trừ Diode Zener) và dễ cháy nếu không có điện trở hạn dòng.
- **Ảnh hưởng của nhiệt độ**: Khi nhiệt độ môi trường tăng ($25^\circ\text{C} + \Delta T$), hiệu điện thế ngưỡng thuận giảm xuống ($0.7\text{ V} - \Delta V$) và dòng rò nghịch tăng lên.

## 4. Các mô hình của Diode

### 4.1. Bảng so sánh 3 mô hình Diode

| Mô hình Diode | Hiệu điện thế ngưỡng ($V_B$) | Điện trở thuận ($r'_d$) | Điện trở nghịch ($r'_R$) | Mức độ chính xác |
| --- | --- | --- | --- | --- |
| Mô hình lý tưởng (Ideal) | Bỏ qua ($0\text{ V}$) | Bỏ qua ($0\ \Omega$) | Bỏ qua ($\infty\ \Omega$) | Ít chính xác nhất |
| Mô hình thực (Practical) | Có xét ($0.7\text{ V}$ với Si) | Bỏ qua ($0\ \Omega$) | Bỏ qua ($\infty\ \Omega$) | Trung bình, hay dùng |
| Mô hình hoàn chỉnh (Complete) | Có xét ($0.7\text{ V}$ với Si) | Có xét ($r'_d$ nhỏ) | Có xét ($r'_R$ rất lớn) | Chính xác cao nhất |

### 4.2. Chi tiết điều kiện dẫn và đồ thị mô hình

- **Mô hình lý tưởng**: Biểu diễn như một công tắc đóng khi phân cực thuận ($V > 0$) và mở khi phân cực nghịch ($V < 0$). Dòng thuận trong mạch có điện trở hạn dòng là $I_F = \frac{V_{\text{BIAS}}}{R_{\text{LIMIT}}}$.
- **Mô hình thực**: Biểu diễn bằng công tắc nối tiếp nguồn áp ngưỡng $0.7\text{ V}$ khi phân cực thuận:
  - Nếu $V_{\text{Bias}} < 0.7\text{ V} \Rightarrow V_F = V_{\text{Bias}}$ và $I_F = 0\text{ A}$ (diode khóa).
  - Nếu $V_{\text{Bias}} \ge 0.7\text{ V} \Rightarrow V_F = 0.7\text{ V}$ và $I_F = \frac{V_{\text{Bias}} - 0.7}{R_{\text{LIMIT}}}$ (diode dẫn).
- **Mô hình hoàn chỉnh**:
  - Khi phân cực thuận: Công tắc đóng nối tiếp với nguồn $V_B = 0.7\text{ V}$ và điện trở thuận $r'_d$ (làm nhánh thuận trên đồ thị $I_F - V_F$ có độ dốc).
  - Khi phân cực nghịch: Công tắc mở mắc song song với điện trở nghịch $r'_R$ lớn (tạo dòng rò nhỏ $I_R$ tăng tuyến tính nhẹ theo $V_R$).

## 5. Các ứng dụng của Diode

Một **bộ cấp nguồn một chiều cơ bản** (chuyển đổi AC sang DC) gồm 4 khối nối tiếp: **Biến áp (Transformer) $\rightarrow$ Mạch chỉnh lưu (Rectifier) $\rightarrow$ Mạch lọc nguồn (Filter) $\rightarrow$ Mạch ổn áp (Regulator)**.

### 5.1. Biến áp trong bộ cấp nguồn một chiều

- Hoạt động dựa trên cảm ứng điện từ: $V_{\text{sec}} = \frac{N_{\text{sec}}}{N_{\text{pri}}} V_{\text{pri}}$.
- **Hai ưu điểm chính**:
  1. Hạ (hoặc thay đổi) điện áp xoay chiều xuống mức giá trị phù hợp cho mạch chỉnh lưu.
  2. Cách ly về mặt vật lý giữa nguồn điện lưới xoay chiều và các phần tử phía sau để tránh nguy cơ "sốc điện".

### 5.2. Mạch chỉnh lưu bán chu kì và toàn chu kì

- **Mạch chỉnh lưu bán chu kì (Half-wave rectifier)**: Dùng 1 diode mắc nối tiếp với tải $R_L$. Chỉ dẫn ở bán chu kì dương, khóa ở bán chu kì âm.
- **Mạch chỉnh lưu toàn chu kì (Full-wave rectifier)**: Cho dòng điện chạy qua tải $R_L$ theo cùng một chiều ở cả hai bán chu kì:
  - Dạng biến áp có điểm giữa (Center-tapped): Dùng 2 diode ($D_1, D_2$).
  - Dạng mạch cầu (Bridge rectifier): Dùng 4 diode ($D_1, D_2, D_3, D_4$), mỗi bán chu kì có 2 diode dẫn nối tiếp với tải.

### 5.3. Các thông số cần chú ý của mạch chỉnh lưu

- **Hiệu điện thế trung bình ($V_{\text{AVG}}$)** theo điện áp đỉnh $V_p$:
  - Chỉnh lưu bán chu kì: $V_{\text{AVG}} = \frac{V_p}{\pi}$
  - Chỉnh lưu toàn chu kì: $V_{\text{AVG}} = \frac{2 V_p}{\pi}$
- **Ảnh hưởng của hiệu điện thế ngưỡng ($0.7\text{ V}$)**:
  - Chỉnh lưu bán chu kì: $V_{p(\text{out})} = V_{p(\text{in})} - 0.7\text{ V}$
  - Chỉnh lưu toàn chu kì dùng biến áp điểm giữa (2 diode): $V_{p(\text{out})} = \frac{V_{p(\text{sec})}}{2} - 0.7\text{ V}$
  - Chỉnh lưu toàn chu kì dùng mạch cầu (qua 2 diode mỗi bán kì): $V_{p(\text{out})} = V_{p(\text{sec})} - 1.4\text{ V}$
  - Công thức tính sai số tương đối: $\text{Err} = \frac{V_{\text{in}} - V_{\text{out}}}{V_{\text{in}}} \times 100\%$. Khi điện áp đầu vào lớn, ảnh hưởng của điện áp ngưỡng có thể bỏ qua.
- **Điện thế nghịch đảo cực đại (PIV - Peak Inverse Voltage)**:
  - Là điện áp cực đại đặt lên diode khi diode bị phân cực nghịch trong mạch chỉnh lưu.
  - Quy tắc thiết kế an toàn: Chọn diode có điện áp đánh thủng $V_{\text{BR}}$ **lớn hơn ít nhất 20% PIV**.

### 5.4. Mạch lọc nguồn một chiều và hệ số nhấp nhô

- **Nguyên lý hoạt động (lọc dùng tụ điện $C$ mắc song song $R_L$)**:
  - Khi $V_{\text{in}}$ tăng đến đỉnh $V_p$, diode dẫn, nạp tụ đến giá trị $V_p - 0.7\text{ V}$ (hoặc $V_{p(\text{sec})} - 1.4\text{ V}$ với cầu diode).
  - Khi $V_{\text{in}}$ giảm xuống dưới mức điện áp trên tụ, diode khóa; tụ điện xả năng lượng nuôi tải $R_L$, giúp $V_{\text{out}}$ giảm chậm và giữ mức DC cao hơn.
  - Ở chu kì kế tiếp, khi $V_{\text{in}} > V_{\text{out}} + 0.7\text{ V}$, diode dẫn lại để nạp bù cho tụ.
- **Hệ số nhấp nhô (Ripple factor - $r$)**: Thông số đánh giá chất lượng mạch lọc ($r$ càng thấp thì điện áp DC càng phẳng, càng mượt):

  $$r = \frac{V_{r(pp)}}{V_{\text{DC}}}$$

  $$V_{r(pp)} \cong \left(\frac{1}{f R_L C}\right) V_{p(\text{rect})}, \qquad V_{\text{DC}} \cong \left(1 - \frac{1}{2 f R_L C}\right) V_{p(\text{rect})}$$

  Trong đó $V_{p(\text{rect})}$ là điện áp đỉnh sau chỉnh lưu, $V_{r(pp)}$ là điện áp nhấp nhô đỉnh-đỉnh sau lọc, $V_{\text{DC}}$ là điện áp trung bình sau lọc, $f$ là tần số tín hiệu sau chỉnh lưu ($f = f_{\text{vào}}$ với bán chu kì và $f = 2 f_{\text{vào}}$ với toàn chu kì).

### 5.5. Dòng điện tăng vọt khi khởi động

- Tại thời điểm vừa đóng công tắc cấp nguồn ($t_0$), tụ lọc $C$ đang hoàn toàn trống (xem như ngắn mạch), làm xuất hiện dòng nạp đột biến $I_{\text{surge(max)}}$ rất lớn đi qua diode chỉnh lưu.
- Hiện tượng này có thể gây hỏng linh kiện bán dẫn hoặc gây sụt áp làm reset mạch AC, do đó cần bố trí cầu chì (Fuse) bảo vệ phù hợp.

## 6. Diode Zener và Mạch ổn áp

### 6.1. Nguyên lý hoạt động và mô hình Zener

- Diode Zener được thiết kế chuyên biệt để hoạt động ở **vùng đánh thủng khi phân cực nghịch**.
- Khi bị đánh thủng tại điện áp $V_Z$, dù dòng điện trong mạch thay đổi trong khoảng cho phép, hiệu điện thế giữa hai đầu Diode Zener thay đổi rất nhỏ $\rightarrow$ được dùng làm phần tử **ổn áp** (giữ $V_{\text{OUT}} \approx V_Z$).
- **Mô hình tương đương khi phân cực nghịch**: Biểu diễn như một nguồn áp một chiều $V_Z$ (cực `+` nối về Cathode, cực `-` nối về Anode) mắc nối tiếp với trở kháng Zener $Z_Z = \frac{\Delta V_Z}{\Delta I_Z}$.
- Phải có trở hạn dòng nối tiếp

### 6.2. Các thông số quan trọng trên Datasheet Zener

- **$V_Z$**: Điện áp ổn áp danh định đo tại dòng thử $I_Z$.
- **$I_{ZK}$**: Cường độ dòng điện nhỏ nhất cần duy trì để Diode Zener hoạt động ổn định trong vùng đánh thủng.
- **$I_{ZM}$**: Cường độ dòng điện lớn nhất mà Diode Zener chịu được (liên quan trực tiếp đến công suất tiêu tán tối đa $P_D$, với $I_{ZM} \approx P_D / V_Z$).
- **$Z_Z$ và $Z_{ZK}$**: Trở kháng động của Diode Zener tại $I_Z$ và tại điểm gối $I_{ZK}$.
- **$I_R$**: Dòng rò ngược đo tại điện áp $V_R < V_Z$.

## 7. Câu hỏi thảo luận và Bài tập ôn tập

### 7.1. Câu hỏi kiểm tra lý thuyết và thảo luận

1. **Kiểm tra 15 phút (Trang 26)**: Vẽ đường đặc tuyến V-I của Diode và giải thích các giai đoạn hoạt động của Diode khi thay đổi $V_{\text{bias}}$ (từ phân cực nghịch đến phân cực thuận).
2. **Đồ thị mô hình Diode (Trang 21, 23, 25)**: Phân tích mạch và vẽ đồ thị $I_F$ phụ thuộc vào $V_F$ và phụ thuộc vào $V_{\text{BIAS}}$ cho 3 mô hình (lý tưởng, thực, hoàn chỉnh).
3. **Thảo luận cầu chì (Trang 43)**: Trong mạch nguồn có biến áp, chỉnh lưu cầu và tụ lọc, cầu chì (`Fuse`) nên đặt ở đâu (sơ cấp hay thứ cấp) và tại sao?
4. **Thảo luận Zener (Trang 47)**: Cho mạch ổn áp gồm nguồn $V_{\text{IN}}$ qua điện trở $R = 100\ \Omega$ nối vào Diode Zener `1N4733A` ($V_Z = 5.1\text{ V}$ theo datasheet dòng `1N47xxA`), tính $V_{\text{IN}}$ và $V_{\text{OUT}}$ khi mạch ổn áp hoạt động.

### 7.2. Bài tập tính toán mạch chỉnh lưu và lọc nguồn

1. **Sai số điện áp ngưỡng (Trang 34)**: Vẽ lại dạng sóng điện áp đầu ra $V_{\text{out}}$ và tính độ sai số $\text{Err}$ cho 2 mạch chỉnh lưu bán chu kì dùng tải $R_L = 1.0\text{ k}\Omega$ với:
   - Mạch (a): Nguồn hình sin biên độ đỉnh $\pm 5\text{ V}$, diode `1N4001`.
   - Mạch (b): Nguồn hình sin biên độ đỉnh $\pm 100\text{ V}$, diode `1N4003`.
2. **Tính PIV mạch cầu (Trang 36)**: Cho nguồn vào $120\text{ V}$ qua biến áp tỉ số $10:1$, chỉnh lưu cầu 4 diode $D_1$–$D_4$ cấp cho tải $R_L = 10\text{ k}\Omega$. Tính giá trị PIV của các diode trong mạch.
3. **Cải thiện độ nhấp nhô (Trang 40)**: Cần thay đổi các linh kiện trong mạch lọc ($C, R_L$) như thế nào để giảm độ gợn sóng đầu ra từ hình (a) sang hình (b)?
4. **Tính hệ số nhấp nhô (Trang 41)**: Cho mạch nguồn $120\text{ V rms}$ ($60\text{ Hz}$) qua biến áp $10:1$, chỉnh lưu cầu dùng 4 diode `1N4001` (điện thế ngưỡng $0.7\text{ V}$), tụ lọc $C = 1000\ \mu\text{F}$ và tải $R_L = 220\ \Omega$. Tính hệ số nhấp nhô $r$ của mạch.

### 7.3. Bài tập phân tích mạch Diode và Zener cuối chương

1. **Bài 1 - Phân tích mạch Diode DC và đường tải (Trang 48)**: Cho nhánh nối tiếp từ điểm `+10 V` qua điện trở $4.7\text{ k}\Omega$ (áp rơi $V_1$ có `+` bên trái), qua Diode `Si` (điện thế tại Cathode là $V_0$), qua điện trở $2.2\text{ k}\Omega$ (áp rơi $V_2$ có `+` ở trên) nối xuống điểm `-5 V`.
   - Yêu cầu: Tìm $V_1$, $V_2$ và $V_0$ trong mạch. Xác định điểm làm việc $Q$, viết phương trình và vẽ đường tải một chiều.
2. **Bài 2 - Mạch ổn áp Diode Zener (Trang 49)**: Cho mạch ổn áp song song gồm nguồn vào $V_i$ (lưu ý: cần bổ sung/kiểm tra lại giá trị $V_i$ cụ thể trên lớp vì hình slide bị khuyết số liệu $V_i$), điện trở hạn dòng $R_S = 100\ \Omega$, Diode Zener có $V_Z = 20\text{ V}$, $I_{Z\min} = 5\text{ mA}$, $I_{Z\max} = 200\text{ mA}$, mắc song song với tải $R_L = 400\ \Omega$.
   - Yêu cầu:
     - a. Tính điện thế ngõ ra tại $R_L$.
     - b. Tính trị số dòng $I_{RS}$, $I_Z$ và $I_{RL}$. Cho biết diode hoạt động có tốt hay không.
     - c. Khi hở tải $R_L$ thì diode còn hoạt động tốt không.
     - d. Tính công suất tiêu tán trên trở $R_S$ và chọn $R_S$ có công suất định mức bao nhiêu để diode không bị hư.

## Liên kết

- Trước: [[ce124/note/C1-N]] · Tiếp theo: [[ce124/note/C3-N]]
- PDF: [Chương 02 - Diode](<../pdf/[DOCS] - Chương 02 - Diode.pdf>)
