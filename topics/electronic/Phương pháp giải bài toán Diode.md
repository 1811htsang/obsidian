---
tags:
  - electronic
  - diode
  - method
---

# Phương pháp giải bài toán Diode

> Thuộc: [[ce124/note/C2-N]]

Quy trình 5 bước để giải mạch có diode thường và diode Zener, kiểm tra tính nhất quán của giả định trước khi chốt đáp án.

## 1. Đọc tham số và chuẩn hóa cực tính

Xác định nguồn DC/AC, chiều mũi tên diode, giá trị $V_D$ (hoặc $V_Z$), các điện trở và giới hạn công suất $P_{Z\max}$. Xác định node ngõ ra cần tìm.

*Kiểm tra:* mọi nhánh đều có quy ước chiều dòng và cực tính điện áp nhất quán với mass.

## 2. Giả sử trạng thái ban đầu

Ưu tiên tháo diode và giả định trạng thái hợp lý. Với mạch ổn áp Zener, tháo diode để tính điện áp chia áp $V_{\text{th}}$. Với mạch có nhiều diode, giả sử trạng thái theo chiều nguồn (diode dễ dẫn nhất được giả định dẫn trước).

*Kiểm tra:* mạch còn lại chỉ gồm nguồn và điện trở, giải được bằng định luật Ohm, chia áp hoặc Kirchhoff.

## 3. Tính các đại lượng trong mạch giả định

Tính điện áp tại nút và dòng điện qua các nhánh. Nếu giả định diode dẫn ổn áp, ghim áp nút bằng $V_Z$ rồi tính $I_R$, $I_L$, và $I_Z = I_R - I_L$.

*Kiểm tra:* có đủ giá trị để đối chiếu dấu dòng điện và sụt áp.

## 4. Kiểm tra tính tự nhất quán (Consistency Check)

Đối chiếu kết quả với điều kiện của trạng thái đã giả sử. Nếu trái dấu (ví dụ giả sử dẫn mà ra $I_D < 0$, hoặc giả sử hở mà áp ngược vượt ngưỡng), quay lại mục 2, đổi giả định và giải lại.

*Kiểm tra:* trạng thái giả định và kết quả tính toán không mâu thuẫn nhau.

## 5. Kiểm tra vùng an toàn và giới hạn

Với Zener hoặc bài toán có tải biến thiên, kiểm tra $P_Z = V_Z \cdot I_Z \le P_{Z\max}$ và khoảng $R_L$ vẫn giữ được $V_Z$. Sau đó mới chốt đáp án.

*Kiểm tra:* mọi điều kiện vật lý của đề đều thỏa mãn trước khi chọn phương án.

<!-- RMB
Trong trường hợp Diode Zener phân cực ngược mà mô hình ban đầu có áp vào Diode Zener vượt quá $V_Z$ thì sẽ ghim cả áp trên nhánh và nhánh song song nếu có. Điều này có nghĩa là áp sẽ cố định nhưng dòng thì chắc chắn thay đổi.
-->

## Liên kết

- Bảng tóm tắt trạng thái diode: [[Bảng trường hợp Diode]]
- Nền tảng định luật: [[Kirchhoff]]
- Tính $V_{\text{th}}$ và tương đương: [[Định lý tương đương]] · [[Quy tắc chia dòng áp]]
