---
tags:
  - electronic
---

# So sánh và Kinh nghiệm lựa chọn phương pháp

## Bảng so sánh hai phương pháp

| Tiêu chí | Phương pháp Thế nút | Phương pháp Dòng mắt lưới |
| --- | --- | --- |
| Định luật nền tảng | KCL (Kirchhoff 1) và Ohm | KVL (Kirchhoff 2) và Ohm |
| Biến số ẩn | Điện thế tại các nút ($V_k$) | Dòng điện trong các mắt lưới ($I_k$) |
| Số phương trình | $N - 1$ (với $N$ là số nút) | $M = B - N + 1$ (với $M$ là số mắt lưới) |
| Trường hợp đặc biệt | Siêu nút (khi có nguồn áp nối 2 nút) | Siêu mắt lưới (khi có nguồn dòng nhánh chung) |
| Phạm vi áp dụng | Mọi loại mạch điện (phẳng và không phẳng) | Chỉ áp dụng cho mạch phẳng |

## Nguyên tắc chọn nhanh phương pháp khi làm bài

- **So sánh số phương trình**: Tính nhanh $N - 1$ và $M = B - N + 1$, ưu tiên chọn phương pháp cho ít ẩn hơn.
- **Theo loại nguồn trong mạch**:
    - Mạch có nhiều **nguồn dòng** hoặc nhiều nhánh mắc **song song**: Dùng **Thế nút** sẽ nhanh hơn vì nguồn dòng đi thẳng vào vế phải của phương trình KCL.
    - Mạch có nhiều **nguồn áp** hoặc nhiều phần tử mắc **nối tiếp**: Dùng **Dòng mắt lưới** sẽ thuận tiện hơn.
- **Khi mạch không phẳng** (có các dây dẫn vắt chéo nhau không thể gỡ phẳng): Bắt buộc sử dụng **Phương pháp thế nút**.

## Mở rộng cho mạch xoay chiều (AC)

Cả hai phương pháp hoàn toàn áp dụng được cho mạch xoay chiều hình sin xác lập bằng phương pháp số phức:

- Thay điện trở $R$ bằng trở kháng phức $Z$ (trong đó $Z_R = R$, $Z_L = j\omega L$, $Z_C = \frac{-j}{\omega C}$).
- Trong phương pháp thế nút, có thể viết theo dẫn nạp phức $Y = \frac{1}{Z}$ để biểu thức gọn hơn.
- Các nguồn áp, nguồn dòng và các biến số ẩn được viết dưới dạng phức ($\dot{E}, \dot{J}, \dot{V}, \dot{I}$).

## Liên kết

- Phương pháp so sánh: [[Phương pháp thế nút]] · [[Phương pháp dòng mắt lưới]]
- Nền tảng định luật: [[Kirchhoff]]
- Tổng quan: [[Phân tích Mạch điện - Tổng quan]]
