# Bảng tóm tắt các trạng thái thường gặp

| Loại diode            | Trạng thái              | Mô hình tương đương                                                      | Điều kiện kiểm tra                                                        |
| --------------------- | ----------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| **Diode thường (PN)** | Phân cực thuận (ON)     | Nguồn $V_D$ (thường $0.7\text{V}$ với Si, hoặc $0\text{V}$ nếu lý tưởng) | $I_D > 0$                                                                 |
| **Diode thường (PN)** | Phân cực ngược (OFF)    | Hở mạch                                                                  | $V_D < V_{\text{ngưỡng}}$ (hoặc $V_{\text{reverse}} < 0$)                 |
| **Diode Zener**       | Vùng đánh thủng / ổn áp | Nguồn $V_Z$ (chiều ngược với chiều dẫn thuận)                            | $I_Z \ge I_{Z\min}$ (nếu có) và $P_Z \le P_{Z\max}$                       |
| **Diode Zener**       | Hở mạch / không ổn áp   | Tháo ra để xét $V_{\text{th}}$                                           | $V_{\text{th}} < V_Z$ (nếu đảo ngược) hoặc xét như diode thường nếu thuận |
|                       |                         |                                                                          |                                                                           |

## Những bẫy hay gặp khi làm trắc nghiệm

- **Quên kiểm tra tải hở / $R_L$ thay đổi:** Khi $R_L$ tăng lớn, dòng tải giảm nên toàn bộ dòng dư dồn vào $I_Z$, dễ vượt $P_{Z\max}$ dù ở điểm làm việc ban đầu vẫn an toàn.
- **Nhầm chiều $I_Z$:** Trong mạch ổn áp song song, $I_Z$ lấy phần còn lại sau khi trừ $I_L$ ($I_R - I_L$), không phải luôn bằng $I_R$.
- **Chọn vội đáp án theo "tên mạch":** Thấy chữ "ổn áp Zener" nhưng nếu $V_i$ quá thấp hoặc $R$ quá lớn khiến áp hở mạch nhỏ hơn $V_Z$, diode vẫn không ghim được ở $V_Z$.
