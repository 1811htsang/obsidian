---
tags:
  - electronic
  - transistor
---

# Khuếch đại cùng pha trong mạch Cực nền chung (CB)

> Thuộc: [[ce124/note/C3-N]] · Liên quan: [[topics/electronic/Khuếch đại đảo trong mạch Cực phát chung]] · [[topics/electronic/Phân cực DC và tín hiệu AC trong mạch Cực nền chung]] · [[topics/electronic/Quy tắc xác định cực chung, vào và ra của BJT]] · [[topics/electronic/Khuếch đại cực thu chung (CC)]]

Mạch cực nền chung (Common-Base - CB) có tín hiệu vào ở cực **Emitter**, tín hiệu ra ở cực **Collector** và cực **Base** nối chung. Kết quả là ngõ ra **cùng pha** với ngõ vào, khác với mạch EC (ngược pha). Để hiểu đúng, cần nắm hai điểm về mối quan hệ giữa các dòng điện và chiều tác động của $U_{\text{in}}$.

## 1. Hai điểm cần lưu ý về dòng điện

1. **Ba dòng $I_E$, $I_B$, $I_C$ luôn tăng giảm cùng chiều**:
   - Trong vùng khuếch đại: $I_C = \alpha I_E$ (với $\alpha \approx 0.99$) và $I_B = \frac{I_E}{\beta + 1}$.
   - Vì vậy không thể có trường hợp $I_E$ tăng mà $I_C$ giảm (hoặc $I_B$ đứng yên). Nếu $I_E$ giảm thì $I_C$ và $I_B$ cùng giảm; nếu $I_E$ tăng thì $I_C$ và $I_B$ cùng tăng.

2. **Khi $U_{\text{in}}$ đặt vào chân E tăng lên, dòng $I_E$ GIẢM**:
   - Trong mạch CB dùng BJT **NPN**:
     - Cực **B** (loại P) được giữ cố định về mặt xoay chiều ($V_B = \text{const}$).
     - Ngõ vào $U_{\text{in}}$ đặt vào cực **E** (loại N).
   - Điện áp phân cực thuận của tiếp giáp B-E là $V_{BE} = V_B - V_E$.
   - Khi $U_{\text{in}}$ (tức $V_E$) tăng lên, chênh lệch $V_{BE} = V_B - V_E$ **giảm**, dòng $I_E$ giảm theo (tham khảo đặc tuyến $I_E = f(U_{EB})$ trong slide Chương 3, trang 23: khi $U_{EB}$ đi từ $-1\text{ V} \to -0.5\text{ V} \to 0\text{ V}$ thì $I_E$ giảm dần về $0$).

## 2. Chuỗi nhân quả của mạch CB

- **Khi $U_{\text{in}}$ (tại chân E) tăng**:
  $$V_E \uparrow \implies V_{BE} = V_B - V_E \downarrow \implies I_E \downarrow \implies I_C = \alpha I_E \downarrow \implies U_{R_C} = I_C R_C \downarrow \implies V_{\text{out}} = V_C = V_{CC} - I_C R_C \uparrow$$
  $\rightarrow$ Ngõ vào tăng thì ngõ ra **tăng** (**cùng pha**, độ lợi dương $A_V = +\frac{R_C}{r_e} > 0$).

<!-- RMB
Ở cực C nên chú ý tới trở hạn dòng và tỉ số Alpha / Beta khi suy luận.
-->

- **Ngược lại, khi $U_{\text{in}}$ (tại chân E) giảm** (âm hơn so với B, làm tiếp giáp B-E phân cực thuận mạnh hơn):
  $$V_E \downarrow \implies V_{BE} = V_B - V_E \uparrow \implies I_E \uparrow \implies I_C = \alpha I_E \uparrow \implies U_{R_C} = I_C R_C \uparrow \implies V_{\text{out}} = V_C = V_{CC} - I_C R_C \downarrow$$
  $\rightarrow$ Ngõ vào giảm thì ngõ ra **giảm** (**cùng pha**).

## 3. So sánh nhanh EC và CB

- **Mạch EC**: tín hiệu vào chân **B**. $V_{\text{in}} \uparrow \implies V_{BE} \uparrow \implies I_C \uparrow \implies V_C \downarrow$ (**đảo pha**).
- **Mạch CB**: tín hiệu vào chân **E**. $V_{\text{in}} \uparrow \implies V_{BE} \downarrow \implies I_C \downarrow \implies V_C \uparrow$ (**cùng pha**).

Sự khác nhau về pha đến từ vị trí đặt tín hiệu vào: ở EC tín hiệu điều khiển trực tiếp tiếp giáp B-E theo chiều làm tăng $I_C$, còn ở CB tín hiệu đặt ở E làm $V_{BE}$ thay đổi ngược chiều so với $V_{\text{in}}$.
