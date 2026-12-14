---
tags:
  - electronic
  - transistor
---

# Giải thích cơ chế Khuếch đại đảo trong mạch Phát chung (EC)

> Thuộc: [[ce124/note/C3-N]] · Liên quan: [[topics/electronic/Kirchhoff]] · [[topics/electronic/Khuếch đại cùng pha trong mạch Cực nền chung]] · [[topics/electronic/Quy tắc xác định cực chung, vào và ra của BJT]] · [[topics/electronic/Khuếch đại cực thu chung (CC)]]

Nhiều người học dễ cảm thấy mâu thuẫn khi mới tiếp cận mạch khuếch đại cực phát chung (Common-Emitter - EC): trong BJT loại NPN, cực E là nơi phát electron cung cấp cho cực B để tràn sang cực C, đồng thời dòng điện quay về cực E khép kín mạch. Vậy tại sao khi tín hiệu vào tăng lên (cực E phát nhiều electron hơn) thì điện áp đầu ra lại **giảm xuống** (hiệu quả **khuếch đại đảo pha**)?

## 1. Gỡ rối nhận định về dòng electron và hồi tiếp

### 1.1. Bản chất dòng chảy của electron từ E sang C

- Nhận định về mặt hạt tải là **hoàn toàn chính xác**: trong BJT loại NPN, cực E pha tạp rất mạnh ($N^+$) nên đóng vai trò nguồn phát **electron** đi qua lớp Base mỏng sang Collector, rồi đi qua điện trở tải $R_C$, qua nguồn $V_{CC}$ và quay trở về cực E để khép kín vòng dòng điện.
- Tuy nhiên, cần phân biệt rõ giữa **chiều dòng hạt electron** (từ E sang C) và **chiều dòng điện quy ước** $I_C$ (đi từ cực dương nguồn $+V_{CC}$ qua điện trở $R_C$, đi vào cực C và chảy xuống cực E).
- Khi ta tăng điện áp ngõ vào ở chân B ($V_{\text{in}} \uparrow$), "cổng van" B-E mở rộng hơn, cực E bơm nhiều electron sang C hơn, đồng nghĩa với việc **cường độ dòng điện $I_C$ tăng lên**.

### 1.2. Ngõ vào và ngõ ra đo bằng Điện áp, không phải chỉ nhìn Dòng điện

- Điểm mấu chốt gây hiểu nhầm nằm ở chỗ: mạch EC là một mạch khuếch đại điện áp ($A_V = \frac{v_o}{v_i}$).
- Tín hiệu ngõ vào $v_i$ đặt tại **cực Base (B)**, còn tín hiệu ngõ ra $v_o$ **không** lấy bằng dòng điện $I_C$, mà được lấy bằng **điện thế tại cực Collector (C)** so với điểm chung (mass / cực E).
- Vì thế, **dòng điện $I_C$ tăng cùng pha với $V_{\text{in}}$**, nhưng **điện áp tại cực C ($V_C$)** lại biến thiên **ngược chiều** với $I_C$.

## 2. Nguyên nhân trực tiếp gây ra hiệu ứng khuếch đại đảo

### 2.1. Phân tích bằng Định luật Kirchhoff 2 (KVL) tại ngõ ra

Xét nhánh ngõ ra từ nguồn cố định $+V_{CC}$, đi qua điện trở tải $R_C$, tới chân Collector (nơi lấy điện áp ra $V_{\text{out}} = V_C$) rồi qua transistor xuống đất:

$$V_{\text{out}} = V_C = V_{CC} - I_C \cdot R_C$$

Trong biểu thức trên, giá trị nguồn $V_{CC}$ và điện trở $R_C$ là các hằng số cố định:

1. **Khi tín hiệu vào tăng ($v_{\text{in}} \uparrow$, bán kì dương)**:
   - Độ mở B-E tăng $\implies$ dòng điện $I_C$ **tăng** ($\Delta I_C > 0$).
   - Sụt áp trên điện trở tải $R_C$ là $I_C \cdot R_C$ **tăng lên**.
   - Do tổng điện áp từ $+V_{CC}$ xuống đất không đổi, phần sụt áp trên $R_C$ lấy đi nhiều hơn thì điện áp còn lại tại cực C bắt buộc phải **giảm xuống** ($V_C \downarrow$).
2. **Khi tín hiệu vào giảm ($v_{\text{in}} \downarrow$, bán kì âm)**:
   - Độ mở B-E thu hẹp $\implies$ dòng điện $I_C$ **giảm** ($\Delta I_C < 0$).
   - Sụt áp $I_C \cdot R_C$ **giảm xuống**.
   - Điện áp tại cực C tiến gần về $+V_{CC}$ hơn, tức là **tăng lên** ($V_C \uparrow$).

Khi lấy biến thiên xoay chiều (loại bỏ thành phần DC không đổi $V_{CC}$), ta thu được:

$$\Delta V_{\text{out}} = -\Delta I_C \cdot R_C$$

**Dấu trừ (`-`)** này chính là nguồn gốc trực tiếp tạo nên hiệu ứng **khuếch đại đảo pha $180^\circ$**.

### 2.2. Mô hình cầu chia áp với điện trở biến đổi

Ta có thể hình dung nhánh ngõ ra gồm điện trở cố định $R_C$ ở phía trên và BJT ở phía dưới như một **cầu phân áp**, trong đó BJT đóng vai trò như một **điện trở biến đổi ($R_{CE}$)** điều khiển bởi tín hiệu ngõ vào (đúng với tên gọi gốc *Transformative Resistor*):

$$V_{\text{out}} = V_{CC} \cdot \frac{R_{CE}}{R_C + R_{CE}}$$

- Khi $V_{\text{in}}$ tăng, BJT dẫn mạnh hơn $\implies$ nội trở $R_{CE}$ **giảm xuống** (kéo chân C sát về phía mass) $\implies V_{\text{out}}$ **giảm**.
- Khi $V_{\text{in}}$ giảm, BJT dẫn yếu đi $\implies$ nội trở $R_{CE}$ **tăng lên** (nhả chân C lên gần phía $+V_{CC}$) $\implies V_{\text{out}}$ **tăng**.

### 2.3. Biến thiên tín hiệu xoay chiều quanh điểm tĩnh Q

Vì $R_C$ lớn hơn nhiều so với điện trở nội $r_e$ của tiếp giáp B-E, một sự thay đổi điện áp rất nhỏ $\Delta V_{\text{in}}$ ở chân B (cỡ $\text{mV}$) tạo ra một độ biến thiên dòng $\Delta I_C$ đáng kể, nhân với $R_C$ (cỡ $\text{k}\Omega$) sẽ tạo ra độ sụt áp $\Delta V_{\text{out}}$ lớn hơn hàng chục đến hàng trăm lần (cỡ $\text{V}$), nhưng luôn **ngược dấu** với $\Delta V_{\text{in}}$:

$$A_V = \frac{v_o}{v_i} = -\frac{R_C}{r_e}$$

## 3. Vai trò của hồi tiếp tại cực E và cực C

Trong mạch EC thực tế, có hai cơ chế thường được nhắc đến liên quan đến "hồi đáp / feedback" từ C và E, nhưng cả hai đều **không làm mất tính chất đảo pha**:

### 3.1. Hồi tiếp âm qua điện trở cực phát ($R_E$)

Khi có thêm điện trở $R_E$ nối giữa chân E và mass, dòng $I_C$ từ Collector và $I_B$ từ Base gộp lại thành dòng $I_E = I_B + I_C \approx I_C$ chạy qua $R_E$:

- Khi $V_B$ tăng $\implies I_C$ tăng $\implies I_E$ tăng $\implies$ điện áp tại cực E là $V_E = I_E R_E$ **tăng lên**.
- Vì điện áp điều khiển thực sự trên tiếp giáp là $V_{BE} = V_B - V_E$, việc $V_E$ tăng lên sẽ kìm hãm bớt mức tăng của $V_{BE}$, giúp mạch ổn định và tuyến tính hơn. Đây là **hồi tiếp âm dòng điện**.
- **Lưu ý quan trọng**: Cơ chế hồi tiếp này chỉ **giảm bớt biên độ tăng** của $I_C$ (làm độ lợi giảm từ $-\frac{R_C}{r_e}$ xuống $-\frac{R_C}{r_e + R_E}$), chứ **không đảo ngược chiều tăng** của $I_C$. Vì $I_C$ vẫn tăng khi $V_B$ tăng, điện áp ngõ ra $V_C = V_{CC} - I_C (R_C + R_E)$ (hoặc $V_C = V_{CC} - I_C R_C$ đo so với mass) vẫn giảm $\rightarrow$ mạch **vẫn khuếch đại đảo**.

### 3.2. Hồi tiếp điện thế từ Collector về Base ($R_B$)

Ở mạch phân cực hồi tiếp điện thế (nối $R_B$ từ cực C về cực B), sự sụt giảm của $V_C$ khi $I_C$ tăng sẽ phản hồi ngược về cực B để giảm bớt dòng $I_B$, giúp giữ điểm tĩnh $Q$ ổn định hơn. Về bản chất xoay chiều, mạch vẫn khuếch đại đảo pha ($A_V = -\frac{R_C}{r_e + R_E}$) và hiệu ứng đảo pha ở cực C còn làm xuất hiện **hiệu ứng Miller**, khiến tổng trở vào $Z_i$ giảm đi tỉ lệ với $|A_V|$.

## 4. So sánh với mạch CC và CB để thấy rõ sự khác biệt về pha

Sự đảo pha không phải do bản thân con BJT "thích đảo", mà là hệ quả trực tiếp của **vị trí đặt cực lấy tín hiệu ra** và **vị trí đặt điện trở tải**:

### 4.1. Bảng đối chiếu quan hệ pha của 3 kiểu mắc BJT

| Kiểu mạch | Ngõ vào | Ngõ ra | Chuỗi tác động khi $V_{\text{in}}$ tăng | Pha ngõ ra so với ngõ vào |
| --- | --- | --- | --- | --- |
| Chung Emitter (EC) | Cực B | Cực C | $V_B \uparrow \implies V_{BE} \uparrow \implies I_C \uparrow \implies V_C = V_{CC} - I_C R_C \downarrow$ | **Ngược pha** ($A_V < 0$) |
| Chung Collector (CC) | Cực B | Cực E | $V_B \uparrow \implies V_{BE} \uparrow \implies I_E \uparrow \implies V_E = I_E R_E \uparrow$ | **Cùng pha** ($A_V \approx +1$) |
| Chung Base (CB) | Cực E | Cực C | $V_E \uparrow \implies V_{BE} = V_B - V_E \downarrow \implies I_C \downarrow \implies V_C = V_{CC} - I_C R_C \uparrow$ | **Cùng pha** ($A_V > 0$) |

### 4.2. Kết luận ngắn gọn để ghi nhớ

- Trong mạch EC, cực E cung cấp electron làm dòng $I_C$ **tăng cùng pha** với tín hiệu vào $V_{\text{in}}$.
- Nhưng vì điện áp ngõ ra $V_{\text{out}}$ được đo tại cực C (nằm giữa $R_C$ và đất), nên khi dòng $I_C$ tăng, độ sụt áp trên $R_C$ tăng lên và **kéo điện thế cực C tụt xuống** theo công thức $V_C = V_{CC} - I_C R_C$. Đó là lý do mạch EC luôn cho hiệu quả **khuếch đại đảo pha**.

## 5. Phân biệt Dòng điện và Điện áp tại từng cực

Điều cần tách bạch là chữ **"tăng"** ở đây đang nói về **Dòng điện ($I$)** hay **Điện áp ($V$)** để không bị nhầm ở cực C và cực E.

### 5.1. Nếu nói về DÒNG ĐIỆN ($I_B, I_E, I_C$) $\rightarrow$ chuỗi nhân quả đúng như suy luận

- **Khi $U_{\text{in}}$ tăng**:
  $$U_{\text{in}} \uparrow \implies V_B \uparrow \implies I_B \uparrow \text{ và } I_E \uparrow \implies I_C \uparrow \implies U_{R_C} = I_C R_C \uparrow \implies V_{\text{out}} = V_C = V_{CC} - I_C R_C \downarrow$$
  $\rightarrow$ Ngõ vào tăng, ngõ ra **giảm** (**đảo pha**).

- **Ngược lại, khi $U_{\text{in}}$ giảm**:
  $$U_{\text{in}} \downarrow \implies V_B \downarrow \implies I_B \downarrow \text{ và } I_E \downarrow \implies I_C \downarrow \implies U_{R_C} = I_C R_C \downarrow \implies V_{\text{out}} = V_C = V_{CC} - I_C R_C \uparrow$$
  $\rightarrow$ Ngõ vào giảm, ngõ ra **tăng** (**đảo pha**).

### 5.2. Hai điểm cần phân biệt kỹ về ĐIỆN ÁP ($V_E$ và $V_C$)

1. **Ở cực E**:
   - **Dòng điện $I_E$** chắc chắn tăng theo $U_{\text{in}}$ (vì E là nguồn phát hạt tải).
   - Còn **điện áp $V_E$**:
     - Nếu mạch có $R_E$ (không có tụ $C_E$): $V_E = I_E R_E$ **có tăng** theo $U_{\text{in}}$.
     - Nếu chân E nối thẳng xuống mass (hoặc có tụ thoát $C_E$ nối tắt AC): $V_E$ luôn cố định ở $0\text{ V}$ (không tăng về mặt xoay chiều), chỉ có **dòng $I_E$ tăng**.

2. **Ở cực C**:
   - Cái tăng lên là **dòng điện $I_C$** (và độ sụt áp trên $R_C$), còn **điện thế tại cực C ($V_C$)** thì lại **giảm xuống** ngay khi $I_C$ tăng.

**Tóm lại một câu:**
> $U_{\text{in}} \uparrow \implies$ **dòng** ở B, E, C cùng tăng $\implies$ sụt áp trên $R_C$ tăng $\implies$ **điện áp** ngõ ra $V_C$ tụt xuống $\implies$ **Khuếch đại đảo** (và ngược lại).
