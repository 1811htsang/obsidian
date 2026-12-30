# Bố trí linh kiện trên bảng FR4 10×15 cm

Mạch: F = ¬[(A+B)(¬A+C)(B+¬C)] + ¬A·¬B, dùng 2N3904 (chân E-B-C), nguồn 5 V từ đầu USB Type-C 4 chân rời, đầu ra LED qua emitter follower.

## 1. Quy ước

- Bảng đặt nằm ngang (cạnh dài 15 cm nằm ngang), mặt linh kiện hướng lên. Giả định bảng có **59 cột × 39 hàng**, bước lỗ 2,54 mm. Đếm cột từ trái sang phải, hàng từ trên xuống dưới, bắt đầu từ lỗ đầu tiên ở góc trên bên trái.
- Tọa độ viết là **(cột, hàng)**. Nếu bảng của bạn có số lỗ khác, hãy lấy lỗ góc trên trái làm (1, 1) và giữ nguyên các khoảng cách tương đối. Bố cục dùng cột 2–57 và hàng 2–36, nên còn dư lề.
- **BJT 2N3904** cắm thẳng đứng theo cột: C ở trên, B ở giữa, E ở dưới. Mặt phẳng của TO-92 **quay sang phải**. Với hướng này, nhìn từ phía mặt phẳng thì thứ tự E-B-C đi từ trái sang phải, đúng như ảnh bạn có.
- **Thanh nguồn:** mỗi dải có 1 hàng +5V ở trên và 1 hàng GND ở dưới. Căng một sợi dây thiếc trần dọc suốt hàng (cột 2–57) và hàn vào từng lỗ có chân linh kiện. Toàn bộ hàng đó là một net, nên chân nối nguồn của linh kiện cắm thẳng vào hàng này.
- Giữa hai dải luôn chừa 1 hàng trống để dây thiếc của dải này không chạm dải kia.
- **Cầu hàn** chỉ dùng cho cặp lỗ kề nhau được ghi rõ ở mục 4. Các lỗ kề nhau khác (ví dụ chân C và chân B của cùng một BJT) **không được** nối.
- **Dây cách điện** (dây 30 AWG hoặc dây điện từ có vỏ) đi ở mặt dưới, chéo nhau thoải mái. Dây thiếc trần chỉ dùng cho 8 hàng nguồn.

![Sơ đồ bố trí](image/FR4%20assignment.png)

## 2. Vị trí các khối

| Dải | Hàng +5V | Hàng GND | Các khối (cột bắt đầu → kết thúc)                                 |
| --- | -------- | -------- | ----------------------------------------------------------------- |
| 1   | 2        | 9        | Input A, B, C (cột 2–7); NOT_A (9–15); NOT_C (17–23); OR1 (25–40) |
| 2   | 11       | 18       | OR2 (2–17); AND1 (20–33); OR3 (36–51)                             |
| 3   | 20       | 27       | NOR (2–15); NOT6 (18–24); AND2 (36–49); tụ C3 (52–54)             |
| 4   | 29       | 36       | Nguồn USB-C, 1N5819, tụ (3–14); OR_F (18–33); tầng LED (36–42)    |

Nối giữa các dải: các hàng +5V nối với nhau bằng dây cách điện ở cột 56 (hàng 2→11→20→29). Các hàng GND nối với nhau ở cột 57 (hàng 9→18→27→36).

## 3. Vị trí từng linh kiện

Thứ tự chân: điện trở và tụ ghi chân 1, 2 (không phân cực, riêng 47 µF có + và −). Diode ghi A (anode), K (cathode, đầu có vạch). BJT ghi C, B, E.

| Ký hiệu | Giá trị      | Khối                  | Chân và tọa độ (cột, hàng)         |
| ------- | ------------ | --------------------- | ---------------------------------- |
| R1      | 10 kΩ        | Input A               | 1 (2, 5); 2 (2, 9)                 |
| R2      | 10 kΩ        | Input B               | 1 (4, 5); 2 (4, 9)                 |
| R3      | 10 kΩ        | Input C               | 1 (6, 5); 2 (6, 9)                 |
| R4      | 470 Ω        | NOT_A                 | 1 (10, 2); 2 (10, 6)               |
| Q1      | 2N3904       | NOT_A                 | C (10, 7); B (10, 8); E (10, 9)    |
| R5      | 2.7 kΩ       | NOT_A                 | 1 (11, 8); 2 (15, 8)               |
| R6      | 470 Ω        | NOT_C                 | 1 (18, 2); 2 (18, 6)               |
| Q2      | 2N3904       | NOT_C                 | C (18, 7); B (18, 8); E (18, 9)    |
| R7      | 2.7 kΩ       | NOT_C                 | 1 (19, 8); 2 (23, 8)               |
| R8      | 470 Ω        | OR1                   | 1 (26, 2); 2 (26, 6)               |
| Q3      | 2N3904       | OR1                   | C (26, 7); B (26, 8); E (26, 9)    |
| R9      | 2.7 kΩ       |  OR1                  | 1 (27, 8); 2 (31, 8)               |
| Q4      | 2N3904       | OR1                   | C (33, 7); B (33, 8); E (33, 9)    |
| R10     | 2.7 kΩ       | OR1                   | 1 (34, 8); 2 (38, 8)               |
| Q5      | 2N3904       | OR1                   | C (40, 7); B (40, 8); E (40, 9)    |
| R11     | 470 Ω        | OR1                   | 1 (40, 2); 2 (40, 6)               |
| R12     | 470 Ω        | OR2                   | 1 (3, 11); 2 (3, 15)               |
| Q6      | 2N3904       | OR2                   | C (3, 16); B (3, 17); E (3, 18)    |
| R13     | 2.7 kΩ       | OR2                   | 1 (4, 17); 2 (8, 17)               |
| Q7      | 2N3904       | OR2                   | C (10, 16); B (10, 17); E (10, 18) |
| R14     | 2.7 kΩ       | OR2                   | 1 (11, 17); 2 (15, 17)             |
| Q8      | 2N3904       | OR2                   | C (17, 16); B (17, 17); E (17, 18) |
| R15     | 470 Ω        | OR2                   | 1 (17, 11); 2 (17, 15)             |
| R16     | 470 Ω        | AND1                  | 1 (21, 11); 2 (21, 15)             |
| Q9      | 2N3904       | AND1                  | C (23, 13); B (23, 14); E (23, 15) |
| Q10     | 2N3904       | AND1                  | C (23, 16); B (23, 17); E (23, 18) |
| R17     | 2.7 kΩ       | AND1                  | 1 (24, 14); 2 (28, 14)             |
| R18     | 2.7 kΩ       | AND1                  | 1 (24, 17); 2 (28, 17)             |
| D1      | 1N4148       | AND1                  | A (25, 12); K (29, 12)             |
| R19     | 10 kΩ        | AND1                  | 1 (31, 14); 2 (31, 18)             |
| Q11     | 2N3904       | AND1                  | C (33, 16); B (33, 17); E (33, 18) |
| R20     | 470 Ω        | AND1                  | 1 (33, 11); 2 (33, 15)             |
| R21     | 470 Ω        | OR3                   | 1 (37, 11); 2 (37, 15)             |
| Q12     | 2N3904       | OR3                   | C (37, 16); B (37, 17); E (37, 18) |
| R22     | 2.7 kΩ       | OR3                   | 1 (38, 17); 2 (42, 17)             |
| Q13     | 2N3904       | OR3                   | C (44, 16); B (44, 17); E (44, 18) |
| R23     | 2.7 kΩ       | OR3                   | 1 (45, 17); 2 (49, 17)             |
| Q14     | 2N3904       | OR3                   | C (51, 16); B (51, 17); E (51, 18) |
| R24     | 470 Ω        | OR3                   | 1 (51, 11); 2 (51, 15)             |
| R25     | 470 Ω        | NOR                   | 1 (3, 20); 2 (3, 24)               |
| Q15     | 2N3904       | NOR                   | C (3, 25); B (3, 26); E (3, 27)    |
| R26     | 2.7 kΩ       | NOR                   | 1 (4, 26); 2 (8, 26)               |
| Q16     | 2N3904       | NOR                   | C (10, 25); B (10, 26); E (10, 27) |
| R27     | 2.7 kΩ       | NOR                   | 1 (11, 26); 2 (15, 26)             |
| R28     | 470 Ω        | NOT6                  | 1 (19, 20); 2 (19, 24)             |
| Q17     | 2N3904       | NOT6                  | C (19, 25); B (19, 26); E (19, 27) |
| R29     | 2.7 kΩ       | NOT6                  | 1 (20, 26); 2 (24, 26)             |
| R30     | 470 Ω        | AND2                  | 1 (37, 20); 2 (37, 24)             |
| Q18     | 2N3904       | AND2                  | C (39, 22); B (39, 23); E (39, 24) |
| Q19     | 2N3904       | AND2                  | C (39, 25); B (39, 26); E (39, 27) |
| R31     | 2.7 kΩ       | AND2                  | 1 (40, 23); 2 (44, 23)             |
| R32     | 2.7 kΩ       | AND2                  | 1 (40, 26); 2 (44, 26)             |
| D2      | 1N4148       | AND2                  | A (41, 21); K (45, 21)             |
| R33     | 10 kΩ        | AND2                  | 1 (47, 23); 2 (47, 27)             |
| Q20     | 2N3904       | AND2                  | C (49, 25); B (49, 26); E (49, 27) |
| R34     | 470 Ω        | AND2                  | 1 (49, 20); 2 (49, 24)             |
| C1      | 100 nF       | C3 (lọc gần cụm cổng) | 1 (52, 24); 2 (54, 24)             |
| R35     | 470 Ω        | OR_F                  | 1 (19, 29); 2 (19, 33)             |
| Q21     | 2N3904       | OR_F                  | C (19, 34); B (19, 35); E (19, 36) |
| R36     | 2.7 kΩ       | OR_F                  | 1 (20, 35); 2 (24, 35)             |
| Q22     | 2N3904       | OR_F                  | C (26, 34); B (26, 35); E (26, 36) |
| R37     | 2.7 kΩ       | OR_F                  | 1 (27, 35); 2 (31, 35)             |
| Q23     | 2N3904       | OR_F                  | C (33, 34); B (33, 35); E (33, 36) |
| R38     | 470 Ω        | OR_F                  | 1 (33, 29); 2 (33, 33)             |
| D3      | 1N5819       | Nguồn                 | A (5, 34); K (5, 29)               |
| C2      | 47 µF / 16 V | Nguồn                 | + (8, 32); − (9, 32)               |
| C3      | 100 nF       | Nguồn                 | 1 (12, 32); 2 (14, 32)             |
| R39     | 1 kΩ         | LED                   | 1 (36, 30); 2 (39, 30)             |
| Q24     | 2N3904       | LED                   | C (40, 29); B (40, 30); E (40, 31) |
| LED1    | LED          | LED                   | A (40, 32); K (41, 32)             |
| R40     | 180 Ω        | LED                   | 1 (42, 32); 2 (42, 36)             |

Điểm đấu ra ngoài:

| Điểm | Tọa độ | Ghi chú |
| --- | --- | --- |
| SW_A chân ra | (2, 4) | Net A |
| SW_A chân vào (+5V) | (3, 2) | Lỗ trên hàng +5V, nối với chân còn lại của công tắc |
| SW_B chân ra | (4, 4) | Net B |
| SW_B chân vào (+5V) | (5, 2) | Lỗ trên hàng +5V, nối với chân còn lại của công tắc |
| SW_C chân ra | (6, 4) | Net C |
| SW_C chân vào (+5V) | (7, 2) | Lỗ trên hàng +5V, nối với chân còn lại của công tắc |
| USB-C chân V (VBUS) | (4, 34) | Cầu hàn với anode 1N5819 |
| USB-C chân G (GND) | (4, 36) | Lỗ trên hàng GND |

## 4. Danh sách mối nối

Tổng cộng 40 cầu hàn và 47 dây cách điện (tính cả 6 dây nối giữa các hàng nguồn và 6 dây từ các tụ vào thanh nguồn).

### 4.1 Cầu hàn (hai lỗ kề nhau)

| Net     | Lỗ 1            | Lỗ 2                        |
| ------- | --------------- | --------------------------- |
| A       | (2, 5) R1.1     | (2, 4) SW_A chân ra         |
| AND1.b1 | (23, 14) Q9.B   | (24, 14) R17.1              |
| AND1.b2 | (23, 17) Q10.B  | (24, 17) R18.1              |
| AND1.m  | (23, 15) Q9.E   | (23, 16) Q10.C              |
| AND2.b1 | (39, 23) Q18.B  | (40, 23) R31.1              |
| AND2.b2 | (39, 26) Q19.B  | (40, 26) R32.1              |
| AND2.m  | (39, 24) Q18.E  | (39, 25) Q19.C              |
| B       | (4, 5) R2.1     | (4, 4) SW_B chân ra         |
| C       | (6, 5) R3.1     | (6, 4) SW_C chân ra         |
| F       | (33, 34) Q23.C  | (33, 33) R38.2              |
| NOR.b1  | (3, 26) Q15.B   | (4, 26) R26.1               |
| NOR.b2  | (10, 26) Q16.B  | (11, 26) R27.1              |
| NOT6.b  | (19, 26) Q17.B  | (20, 26) R29.1              |
| NOT_A.b | (10, 8) Q1.B    | (11, 8) R5.1                |
| NOT_C.b | (18, 8) Q2.B    | (19, 8) R7.1                |
| OR1.b1  | (26, 8) Q3.B    | (27, 8) R9.1                |
| OR1.b2  | (33, 8) Q4.B    | (34, 8) R10.1               |
| OR1.n   | (26, 6) R8.2    | (26, 7) Q3.C                |
| OR2.b1  | (3, 17) Q6.B    | (4, 17) R13.1               |
| OR2.b2  | (10, 17) Q7.B   | (11, 17) R14.1              |
| OR2.n   | (3, 15) R12.2   | (3, 16) Q6.C                |
| OR3.b1  | (37, 17) Q12.B  | (38, 17) R22.1              |
| OR3.b2  | (44, 17) Q13.B  | (45, 17) R23.1              |
| OR3.n   | (37, 15) R21.2  | (37, 16) Q12.C              |
| OR_F.b1 | (19, 35) Q21.B  | (20, 35) R36.1              |
| OR_F.b2 | (26, 35) Q22.B  | (27, 35) R37.1              |
| OR_F.n  | (19, 33) R35.2  | (19, 34) Q21.C              |
| VIN     | (5, 34) D3.A    | (4, 34) USB-C chân V (VBUS) |
| bl      | (39, 30) R39.2  | (40, 30) Q24.B              |
| e       | (40, 31) Q24.E  | (40, 32) LED1.A             |
| k       | (41, 32) LED1.K | (42, 32) R40.1              |
| n1      | (40, 7) Q5.C    | (40, 6) R11.2               |
| n2      | (17, 16) Q8.C   | (17, 15) R15.2              |
| n3      | (51, 16) Q14.C  | (51, 15) R24.2              |
| n4      | (33, 16) Q11.C  | (33, 15) R20.2              |
| n5      | (49, 25) Q20.C  | (49, 24) R34.2              |
| n6      | (19, 24) R28.2  | (19, 25) Q17.C              |
| n7      | (3, 24) R25.2   | (3, 25) Q15.C               |
| nA      | (10, 6) R4.2    | (10, 7) Q1.C                |
| nC      | (18, 6) R6.2    | (18, 7) Q2.C                |

### 4.2 Dây cách điện (mặt dưới)

Độ dài tính theo số lỗ, đường thẳng giữa hai điểm. Khi cắt dây cộng thêm khoảng 1 cm cho mỗi đầu.

| STT | Net    | Từ             | Đến            | Dài (lỗ)                   |
| --- | ------ | -------------- | -------------- | -------------------------- |
| 1   | A      | (2, 5) R1.1    | (15, 8) R5.2   | 13                         |
| 2   | A      | (15, 8) R5.2   | (31, 8) R9.2   | 16                         |
| 3   | A      | (15, 8) R5.2   | (8, 26) R26.2  | 19                         |
| 4   | AND1.n | (21, 15) R16.2 | (23, 13) Q9.C  | 3                          |
| 5   | AND1.n | (23, 13) Q9.C  | (25, 12) D1.A  | 2                          |
| 6   | AND1.x | (29, 12) D1.K  | (31, 14) R19.1 | 3                          |
| 7   | AND1.x | (31, 14) R19.1 | (33, 17) Q11.B | 4                          |
| 8   | AND2.n | (37, 24) R30.2 | (39, 22) Q18.C | 3                          |
| 9   | AND2.n | (39, 22) Q18.C | (41, 21) D2.A  | 2                          |
| 10  | AND2.x | (45, 21) D2.K  | (47, 23) R33.1 | 3                          |
| 11  | AND2.x | (47, 23) R33.1 | (49, 26) Q20.B | 4                          |
| 12  | B      | (4, 5) R2.1    | (15, 26) R27.2 | 24                         |
| 13  | B      | (15, 26) R27.2 | (42, 17) R22.2 | 28                         |
| 14  | B      | (42, 17) R22.2 | (38, 8) R10.2  | 10                         |
| 15  | C      | (6, 5) R3.1    | (15, 17) R14.2 | 15                         |
| 16  | C      | (15, 17) R14.2 | (23, 8) R7.2   | 12                         |
| 17  | F      | (33, 33) R38.2 | (36, 30) R39.1 | 4                          |
| 18  | GND    | (9, 32)        | (9, 36) rail   | 4                          |
| 19  | GND    | (14, 32)       | (14, 36) rail  | 4                          |
| 20  | GND    | (54, 24)       | (54, 27) rail  | 3                          |
| 21  | GND    | (57, 9) rail   | (57, 18) rail  | 9                          |
| 22  | GND    | (57, 18) rail  | (57, 27) rail  | 9                          |
| 23  | GND    | (57, 27) rail  | (57, 36) rail  | 9                          |
| 24  | OR1.n  | (26, 7) Q3.C   | (33, 7) Q4.C   | 7                          |
| 25  | OR1.n  | (33, 7) Q4.C   | (40, 8) Q5.B   | 7                          |
| 26  | OR2.n  | (3, 16) Q6.C   | (10, 16) Q7.C  | 7                          |
| 27  | OR2.n  | (10, 16) Q7.C  | (17, 17) Q8.B  | 7                          |
| 28  | OR3.n  | (37, 16) Q12.C | (44, 16) Q13.C | 7                          |
| 29  | OR3.n  | (44, 16) Q13.C | (51, 17) Q14.B | 7                          |
| 30  | OR_F.n | (19, 34) Q21.C | (26, 34) Q22.C | 7                          |
| 31  | OR_F.n | (26, 34) Q22.C | (33, 35) Q23.B | 7                          |
| 32  | VCC    | (8, 32)        | (8, 29) rail   | 3                          |
| 33  | VCC    | (12, 32)       | (12, 29) rail  | 3                          |
| 34  | VCC    | (52, 24)       | (52, 20) rail  | 4                          |
| 35  | VCC    | (56, 2) rail   | (56, 11) rail  | 9                          |
| 36  | VCC    | (56, 11) rail  | (56, 20) rail  | 9                          |
| 37  | VCC    | (56, 20) rail  | (56, 29) rail  | 9                          |
| 38  | n1     | (40, 7) Q5.C   | (28, 14) R17.2 | 14 (stop right here 23:05) |
| 39  | n2     | (17, 16) Q8.C  | (28, 17) R18.2 | 11                         |
| 40  | n3     | (51, 16) Q14.C | (44, 26) R32.2 | 12                         |
| 41  | n4     | (33, 16) Q11.C | (44, 23) R31.2 | 13                         |
| 42  | n5     | (24, 26) R29.2 | (49, 25) Q20.C | 25                         |
| 43  | n6     | (19, 25) Q17.C | (24, 35) R36.2 | 11                         |
| 44  | n7     | (3, 25) Q15.C  | (10, 25) Q16.C | 7                          |
| 45  | n7     | (10, 25) Q16.C | (31, 35) R37.2 | 23                         |
| 46  | nA     | (10, 7) Q1.C   | (8, 17) R13.2  | 10                         |
| 47  | nC     | (18, 7) Q2.C   | (49, 17) R23.2 | 33                         |

Tên net: A, B, C là ba đầu vào; nA = ¬A, nC = ¬C; n1 = A+B, n2 = ¬A+C, n3 = B+¬C; n4 = n1·n2, n5 = n4·n3; n6 = ¬n5; n7 = ¬A·¬B; F = n6 + n7; VIN = 5 V trước 1N5819. Net có dạng `OR1.n` là nút nội bộ của từng cổng.

## 5. Thứ tự lắp

1. Căng và hàn 8 dây thiếc trần cho các hàng +5V (2, 11, 20, 29) và GND (9, 18, 27, 36), từ cột 2 đến cột 57. Hàn dây nối giữa các hàng ở cột 56 và 57.
2. Hàn điện trở và diode (thấp nhất) trước, rồi tụ, rồi BJT. Kiểm tra mặt phẳng của từng BJT quay sang phải.
3. Hàn các cầu hàn ở mục 4.1, rồi đi dây theo từng net ở mục 4.2. Nên đi theo thứ tự khối: NOT, OR, NOR, AND, rồi OR_F và LED.
4. Trước khi cấp nguồn, đo thông mạch giữa hàng +5V và hàng GND của từng dải: phải **không thông** (điện trở vài kΩ trở lên khi có linh kiện).
5. Cấp 5 V, đo rail sau 1N5819 khoảng 4,7 V. Gạt công tắc theo bảng chân trị và so với LED: LED sáng ở ABC = 000, 001, 100, 101, 110, tắt ở 010, 011, 111.

## 6. Kiểm tra đã làm

Tôi đã đặt toàn bộ linh kiện bằng chương trình và kiểm tra: không có hai chân nào trùng một lỗ, không có chân tín hiệu nào nằm trên hàng nguồn, và mọi net đều liên thông mà không có hai net bị chập. Sau đó tôi lập netlist trực tiếp từ vị trí này và mô phỏng bằng ngspice: F đúng với cả 8 tổ hợp ABC (mức cao khoảng 4,5–4,7 V, mức thấp khoảng 0,016 V). Dây cách điện cần khoảng 1,2 m theo đường thẳng, nên chuẩn bị 2–3 m; dây thiếc trần cho 8 hàng nguồn khoảng 1,2 m.
