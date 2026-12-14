---
tags:
  - electronic
  - transistor
  - rule
---

# Quy tắc xác định cực chung, ngõ vào và ngõ ra của BJT

> Thuộc: [[ce124/note/C3-N]] · Liên quan: [[topics/electronic/Khuếch đại đảo trong mạch Cực phát chung]] · [[topics/electronic/Khuếch đại cùng pha trong mạch Cực nền chung]] · [[topics/electronic/Phân cực DC và tín hiệu AC trong mạch Cực nền chung]] · [[topics/electronic/Khuếch đại cực thu chung (CC)]]

Khi gặp một mạch BJT, cách nhanh nhất để xác định kiểu mắc là tìm **cực chung** trước. Hai cực còn lại sẽ là ngõ vào và ngõ ra, và hai quy tắc về cực C, cực B giúp xác định chính xác chân nào làm vào, chân nào làm ra.

## 1. Ý nghĩa của "chung" (Common)

- Cực chung là điểm tham chiếu có điện thế AC bằng $0\text{ V}$, dùng chung cho cả cổng vào và cổng ra.
- Cực chung được ghim cố định về mặt xoay chiều bằng một trong ba cách:
  - Nối thẳng xuống mass (ví dụ cực E trong mạch EC).
  - Nối xuống mass qua tụ thoát (ví dụ $C_E$ hoặc $C_B$).
  - Nối thẳng vào nguồn $+V_{CC}$: nguồn DC lý tưởng có điện thế không đổi nên biến thiên AC bằng $0$, giống như mass AC. Đây là trường hợp cực C là cực chung.
- **Cực chung không nhận $V_{\text{in}}$ và cũng không xuất $V_{\text{out}}$.**

## 2. Bảng vị trí ngõ vào, ngõ ra và cực chung

| Dạng mạch | Cực chung (cố định AC) | Cực nhận $V_{\text{in}}$ | Cực lấy $V_{\text{out}}$ | Vai trò của $+V_{CC}$ (BJT NPN) |
| --- | --- | --- | --- | --- |
| Chung E (EC) | E (mass hoặc qua tụ $C_E$) | B | C | Cấp áp tĩnh cho cả 3 cực qua $R_1, R_2, R_C, R_E$ |
| Chung B (CB) | B (mass qua tụ $C_B$) | E | C | Cấp áp tĩnh cho cả 3 cực qua $R_1, R_2, R_C, R_E$ |
| Chung C (CC) | C (nối thẳng $+V_{CC}$) | B | E | Nối thẳng vào C, cấp áp tĩnh cho B và E |

## 3. Quy tắc để không nhầm chân vào và ra

1. **Về nguồn $V_{CC}$ (mạch NPN)**: Cực C luôn hướng về phía $+V_{CC}$, nối thẳng ở mạch CC hoặc qua điện trở tải $R_C$ ở mạch EC và CB. Trong mạch thực tế dùng một nguồn, chính $+V_{CC}$ cùng các điện trở phân cực thiết lập **điểm tĩnh DC** cho tất cả các cực, không chỉ riêng một cực.
2. **Cực C không làm ngõ vào**: Mối nối B-C phân cực nghịch, C chỉ dùng để thu dòng và lấy áp ra ở mạch EC và CB.
3. **Cực B không làm ngõ ra**: B chỉ điều khiển dòng nhỏ, không khuếch đại công suất ra tải.
4. **Hệ quả**:
   - $V_{\text{in}}$ chỉ có thể vào **B** (mạch EC, CC) hoặc **E** (mạch CB).
   - $V_{\text{out}}$ chỉ có thể lấy ở **C** (mạch EC, CB) hoặc **E** (mạch CC).
