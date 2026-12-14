---
tags:
  - electronic
  - transistor
---

# Phân cực DC và tín hiệu AC trong mạch Cực nền chung (CB)

> Thuộc: [[ce124/note/C3-N]] · Liên quan: [[topics/electronic/Khuếch đại cùng pha trong mạch Cực nền chung]] · [[topics/electronic/Khuếch đại đảo trong mạch Cực phát chung]] · [[topics/electronic/Quy tắc xác định cực chung, vào và ra của BJT]]

Trong mạch CB, điện thế cực Base ($V_B$) không do tín hiệu vào quyết định. Nó được xác định và giữ cố định từ phía nguồn một chiều $V_{CC}$ (mạch phân cực DC). Tín hiệu $V_{\text{in}}$ chỉ làm dao động điện thế cực Emitter quanh điểm tĩnh đã được thiết lập.

## 1. Phía $V_{CC}$: Quyết định và giữ cố định $V_B$

### 1.1. Tạo điện thế tĩnh DC ($V_B$)

- Chân B được cấp áp từ nguồn $V_{CC}$ thông qua **cầu phân áp $R_1, R_2$** (giống cầu phân áp của mạch EC):

  $$V_B \cong V_{CC} \cdot \frac{R_2}{R_1 + R_2}$$

- Trong một số sơ đồ khảo sát lý tưởng trên slide, chân B nối thẳng xuống mass ($0\text{ V}$) và cực E được cấp nguồn âm $V_{EE}$ riêng.

### 1.2. Ghim cố định $V_B$ về mặt xoay chiều (AC)

Tại chân B người ta mắc thêm một **tụ thoát $C_B$** (bypass capacitor) nối xuống mass:

- **Với DC**: Tụ $C_B$ hở mạch, nên $V_B$ giữ nguyên mức áp một chiều từ $V_{CC}$.
- **Với AC**: Tụ $C_B$ xem như nối tắt xuống mass, nên thành phần xoay chiều tại B bằng $0$ ($v_b = 0\text{ V}$). Nhờ vậy $V_B$ đứng yên hoàn toàn khi $V_{\text{in}}$ dao động.

## 2. Phía $V_{\text{in}}$: Chỉ đưa tín hiệu xoay chiều vào cực E

- Nguồn tín hiệu $V_{\text{in}}$ được đưa vào cực **E** thông qua một **tụ liên lạc $C_1$**.
- Tụ $C_1$ ngăn điện áp DC của nguồn $V_{\text{in}}$ ảnh hưởng đến chế độ phân cực một chiều của transistor. Chỉ thành phần xoay chiều $v_{\text{in}}$ đi vào, làm điện thế $v_e$ dao động quanh điểm tĩnh $V_E = V_B - 0.7\text{ V}$.

## 3. Tóm tắt

- **Mức nền $V_B$ cố định** do $V_{CC}$ (qua cầu phân áp $R_1, R_2$) và tụ thoát $C_B$ nối mass quyết định.
- **$V_{\text{in}}$** chỉ làm điện áp tại cực E dao động lên xuống quanh giá trị $V_E$ cố định ban đầu.
