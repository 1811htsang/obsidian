---
tags:
- ce124
- ghi-chu-mon-hoc
cap-nhat: 2026-12-28
---

# Các Thiết Bị và Mạch Điện Tử - Chương 1

Tổng hợp nội dung trọng tâm của môn học **Các thiết bị và mạch điện tử** (UIT-HCM) và các kiến thức nền tảng cần thiết để ôn tập.

## Tổng quan về môn học

### Tín hiệu tương tự và Tín hiệu điện tử

- **Tín hiệu tương tự (Analog signals)**: Tín hiệu biến thiên liên tục theo thời gian, có khả năng lan truyền trong không khí (ví dụ: sự biến thiên nhiệt độ trong ngày, sóng âm thanh khi nói).
- **Tín hiệu điện tử**: Các tín hiệu tự nhiên (ánh sáng, âm thanh, nhiệt độ, nồng độ hóa chất) được chuyển đổi sang tín hiệu điện tử thông qua **đầu dò** hoặc **cảm biến** (quang điện trở LDR, module cảm biến âm thanh, đầu dò nhiệt độ, đầu dò pH).
- **Điện tử tương tự**: Công việc liên quan đến chuyển đổi và xử lý các tín hiệu điện tử tương tự.

### Thiết kế mạch và Sơ đồ khối hệ thống điện tử

- **Nguyên lý xử lý tín hiệu**:
  - Tín hiệu thu từ cảm biến thường rất yếu và dễ bị nhiễu.
  - Mạch điện tử thực hiện loại bỏ nhiễu và khuếch đại tín hiệu để dễ đọc, xử lý và đưa ra lệnh điều khiển (hiển thị, báo động, đóng/mở module).
  - Ví dụ minh họa: Mạch điều khiển LED sử dụng cảm biến quang điện trở (LDR), transistor `BC547`, nguồn `9V` và các điện trở `10k`, `1k`.
- **Sơ đồ khối điển hình của hệ thống điện tử**:
  1. **Thông tin phi điện (Non-electrical information)**: Tín hiệu tự nhiên.
  2. **Đầu dò vào (Input Transducer) / Cảm biến**: Chuyển đổi tín hiệu tự nhiên thành tín hiệu điện tử.
  3. **Giao tiếp (Interface)** và **Bộ chuyển đổi A/D, D/A**: Chuyển đổi giữa tín hiệu tương tự và tín hiệu số để xử lý hoặc hiển thị.
  4. **Bộ xử lý / Bộ lọc (Processor / Filter)**: Lọc bỏ nhiễu cho tín hiệu.
  5. **Bộ khuếch đại (Op-Amps)**: Khuếch đại và lọc tín hiệu (ví dụ: IC 741).
  6. **Đầu ra (Display / Digital End / Actuator)**: Hiển thị hoặc chấp hành.

## Kiến thức cơ bản cần ôn tập

### Bảng tóm tắt đại lượng và linh kiện thụ động

| Đại lượng | Kí hiệu | Đơn vị | Công thức cơ bản |
| --- | --- | --- | --- |
| Điện tích | $Q$ | Coulomb (C) | $Q = I \cdot t$ |
| Dòng điện | $I$ | Ampère (A) | $I_{\text{tb}} = \Delta Q / \Delta t$ |
| Hiệu điện thế | $U_{AB}$ | Volt (V) | $U_{AB} = V_A - V_B$ |
| Công suất | $P$ | Watt (W) | $P_{AB} = U_{AB} \cdot I$ |
| Điện trở | $R$ | Ohm ($\Omega$) | Phần tử thụ động |
| Tụ điện | $C$ | Farad (F) | Phần tử thụ động |
| Cuộn cảm | $L$ | Henry (H) | Phần tử thụ động |

### Chi tiết các khái niệm cốt lõi

- **Điện tích**: Tính chất cơ bản, không đổi của một số hạt hạ nguyên tử, đặc trưng cho tương tác điện từ (tạo ra và chịu ảnh hưởng bởi trường điện từ).
  - Ví dụ: Dòng điện $I = 8\text{ A}$ chạy qua trong $t = 3\text{ phút}$
    cho lượng điện tích $Q = 8 \times 180 = 1440\text{ C}$.
- **Dòng điện một chiều**: Dòng chuyển dời có hướng của các hạt mang điện trong môi trường dẫn điện. Theo quy ước, chiều dòng điện ngược với chiều dịch chuyển của dòng electron (đi từ cực dương sang cực âm ở mạch ngoài).
- **Điện thế và Hiệu điện thế**:
  - Điện thế ($V$): Mức độ sức ép tác động lên vật dẫn để tạo ra dòng điện.
  - Hiệu điện thế ($U_{AB}$): Độ chênh lệch điện thế giữa hai điểm $A$ và $B$.
- **Công suất**: Công của dòng điện sinh ra trong 1 giây.
  - Ví dụ: Đoạn mạch có $U_{AB} = 5\text{ V}$, $I_{AB} = 10\text{ mA}$ có công suất $P = 5 \times 0.01 = 0.05\text{ W}$.

### Kiến thức phân tích mạch điện (DC và AC)

- **Mạch điện một chiều (DC)**: Quá trình tính toán tìm hiệu điện thế và cường độ dòng điện trên mọi linh kiện trong mạch.
- **Mạch điện xoay chiều (AC)**: Tương tự mạch DC, nhưng tụ điện ($C$) và cuộn cảm ($L$) có thêm đặc tính về pha và phụ thuộc vào tần số dòng điện (biểu diễn bằng trở kháng phức $j\omega L$ và $-j/(\omega C)$).
- **Các công cụ và phương pháp bắt buộc ghi nhớ**:
  - Định luật Ohm.
  - Công thức tương đương mạch nối tiếp và mạch song song.
  - Định luật Kirchhoff 1 (định luật nút - KCL) và Kirchhoff 2 (định luật
    vòng - KVL).
  - Quy tắc chia dòng, chia thế.
  - Phương pháp thế nút, dòng mắt lưới.
  - Định lý tương đương Thevenin và Norton.

## Hệ thống bài tập ôn tập

### Bài tập mạch điện một chiều (Trang 35)

1. **Câu a**: Từ A qua $R_1$, $R_2$ (dòng $I$), phân làm 2 nhánh song song ($R_3$ nối tiếp $R_4$, song song với $R_5$ nối tiếp $R_6$), rồi qua $R_7$ đến B.
   - Cho $R_1 = R_2 = R_3 = R_4 = 2\ \Omega$, $R_5 = R_7 = 1\ \Omega$, $R_6 = 3\ \Omega$, $U_{AB} = 10\text{ V}$.
   - Yêu cầu: Tính $R_{AB}$, $I$, $I_{R3}$, $U_{R6}$.
1. **Câu b**: Từ A qua $R_1$ (dòng $I$), phân làm 3 nhánh song song ($R_2$ nối tiếp $R_3$, nhánh giữa $R_4$, nhánh dưới $R_5$ nối tiếp $R_6$), rồi qua $R_7$ đến B.
   - Cho $R_1 = R_7 = 2\ \Omega$, $R_2 = R_3 = R_6 = 1\ \Omega$, $R_4 = R_5 = 3\ \Omega$, $U_{AB} = 12\text{ V}$.
   - Yêu cầu: Tính $R_{AB}$, $I$, $I_{R4}$, $U_{R3}$, $P$.

### Bài tập mạch điện xoay chiều (Trang 36)

1. **Bài 2a**: Nguồn áp $\dot{E} = 100\angle 0^\circ$ nối tiếp điện trở $10\ \Omega$ (dòng $\dot{I}$), sau đó phân làm 2 nhánh song song gồm cuộn cảm $j10\ \Omega$ (dòng $\dot{I}_2$) và điện trở $5\ \Omega$ (dòng $\dot{I}_1$).
   - Yêu cầu: Tìm các dòng phức $\dot{I}$, $\dot{I}_1$, $\dot{I}_2$.
1. **Bài 2b**: Nguồn áp hiệu dụng $\dot{E} = 50\angle 0^\circ$ nối tiếp điện trở $5\ \Omega$, sau đó phân làm 2 nhánh song song gồm cuộn cảm $j10\ \Omega$ và nhánh gồm điện trở $3\ \Omega$ nối tiếp tụ điện $-j4\ \Omega$.
   - Yêu cầu: Xác định công suất phát ra bởi nguồn và công suất tiêu tán trên điện trở.

### Bài tập tổng hợp DC và Định lý Thevenin (Trang 37)

1. **Bài 3a (Tìm dòng điện nhánh)**: Mạch gồm 4 nhánh nối chung vào nút trên và nút đáy gồm: nhánh nguồn áp $90\text{ V}$ nối tiếp $36\ \Omega$, nhánh nguồn áp $60\text{ V}$ nối tiếp $12\ \Omega$, nhánh nguồn dòng $2\text{ A}$ hướng lên, và nhánh tải $8\ \Omega$ bên phải.
   - Yêu cầu: Tìm cường độ dòng điện $I$ chạy qua điện trở $8\ \Omega$.
1. **Bài 3b (Mạch tương đương Thevenin)**: Nhánh trái gồm nguồn dòng $18\text{ A}$ hướng lên mắc song song $2\ \Omega$, qua $1\ \Omega$ nối đến nút A; nhánh phải nối từ nút A qua $6\ \Omega$ tới điện trở $12\ \Omega$ mắc song song nguồn áp $18\text{ V}$; điểm B nằm trên dây chung phía dưới.
   - Yêu cầu: Tìm mạch tương đương Thevenin tại hai đầu A, B.

## Liên kết

- Các công cụ và phương pháp: [[Kirchhoff]] · [[Quy tắc chia dòng áp]] · [[Phương pháp thế nút]] · [[Phương pháp dòng mắt lưới]] · [[Định lý tương đương]]
- PDF: [Chương 01 - Đại cương và các linh kiện điện tử cơ bản](<../pdf/[DOCS] - Chương 01 - Đại cương và các linh kiện điện tử cơ bản.pdf>)
- Tiếp theo: [[ce124/note/C2-N]]
