# Quy trình giải bài toán diode

1. **Đọc tham số và chuẩn hóa cực tính:** Bước 1.
Xác định nguồn DC/AC, chiều mũi tên diode, giá trị $V_D$ (hoặc $V_Z$), các điện trở và giới hạn công suất $P_{Z\max}$. Xác định node ngõ ra cần tìm.
*Verification:* Mọi nhánh đều có quy ước chiều dòng và cực tính điện áp nhất quán với mass.
2. **Giả sử trạng thái ban đầu (ưu tiên tháo/giả định hợp lý):** Bước 2.
Với mạch ổn áp Zener như câu trước, tháo diode để tính điện áp chia áp $V_{\text{th}}$; với mạch có nhiều diode, giả sử trạng thái dựa theo chiều nguồn (dễ dẫn nhất dẫn trước).
*Verification:* Mạch còn lại chỉ gồm nguồn và điện trở, giải được bằng định luật Ohm, chia áp hoặc Kirchhoff.
3. **Tính các đại lượng trong mạch giả định:** Bước 3.
Tính điện áp tại nút và dòng điện qua các nhánh. Nếu giả định diode dẫn ổn áp, ghim áp nút bằng $V_Z$ rồi tính $I_R$, $I_L$, và $I_Z = I_R - I_L$.
*Verification:* Có đủ giá trị để đối chiếu dấu dòng điện và sụt áp.
4. **Kiểm tra tính tự nhất quán (Consistency Check):** Bước 4.
Đối chiếu kết quả với điều kiện của trạng thái đã giả sử. Nếu trái dấu (ví dụ giả sử dẫn mà ra $I_D < 0$, hoặc giả sử hở mà áp ngược vượt ngưỡng), quay lại Bước 2 đổi giả định và giải lại.
*Verification:* Trạng thái giả định và kết quả tính toán không mâu thuẫn nhau.
5. **Kiểm tra vùng an toàn / giới hạn:** Bước 5.
Với Zener hoặc bài toán có tải biến thiên, kiểm tra $P_Z = V_Z \cdot I_Z \le P_{Z\max}$ và khoảng $R_L$ vẫn giữ được $V_Z$. Sau đó mới chốt đáp án.
*Verification:* Mọi điều kiện vật lý của đề đều thỏa mãn trước khi chọn phương án.

<!-- RMB
Trong trường hợp Diode Zener phân cực ngược mà mô hình ban đầu có áp vào Diode Zener vượt quá $$V_Z$$ thì sẽ ghim cả áp trên nhánh và nhánh song song nếu có. Điều này có nghĩa là Áp sẽ cố định nhưng Dòng thì chắc chắn thay đổi
-->