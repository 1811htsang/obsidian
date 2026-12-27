---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: T1 - Automotive Basics (T1_Automotive_Basics.pdf)

> Tiếp theo: [[bea/note/T2-N]] · PDF: [T1_Automotive_Basics.pdf](../pdf/T1_Automotive_Basics.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức / mẫu · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Tổng quan Bosch và phân loại xe (slide 5–7) → Hệ truyền động: động cơ, ly hợp, hộp số, vi sai (8–21) → Lái, treo, khung và thân (22–28) → Hệ phanh (29–33) → ECU và an toàn chủ động (35–41) → An toàn thụ động và ADAS (42–49) → Xe hai bánh và powersports (50–55)
- Điểm quan trọng nhất: xe là tổ hợp hệ thống cơ khí và điện tử; hệ thống điện tử (ECU, ESP, ADAS) ngày càng quyết định an toàn và lái, và các mức tự động hóa theo SAE từ 0 đến 5 xác định trách nhiệm của người lái (slide 35–44)

---

## 1. Tổng quan: Bosch và phân loại xe (slide/trang 5–7)

- Khái niệm phân loại xe: xe con (PC), xe thương mại (CV), xe địa hình và công trình (OHW) (slide 6) | CRITICAL | > cấu trúc xe gồm khung và thân, hệ truyền động, hệ thống gầm, hệ điện điện tử và giải trí (slide 7)
- Phân loại / Thành phần:
  - Cấu trúc Bosch: Mobility Solutions (BBM), Industrial Technology (BBI), Consumer Goods (BBG), Energy and Building Technology (BBE) (slide 5)
  - Xe con: sedan, limousine, coupe, SUV (slide 6)
  - Xe thương mại: xe tải, xe buýt, xe chuyên dụng (slide 6)
  - Xe địa hình: máy xúc, máy kéo, xe ben (slide 6)
- So sánh: xe con dùng cho chở người; xe thương mại chở hàng hoặc khách; xe địa hình làm việc ở địa hình khó (slide 6)
- | FORMULAR | > Hệ thống xe = khung & thân + hệ truyền động + hệ gầm + hệ điện tử + giải trí (slide 7)

```ascii
Xe = [Khung & thân] + [Hệ truyền động = động cơ + hệ truyền lực] + [Gầm: lái, treo, phanh] + [Điện tử & giải trí]
```

<!-- RMB
Bosch là công ty đa ngành; các slide sau tập trung vào Mobility Solutions, mảng ô tô.
-->

---

## 2. Hệ truyền động: động cơ (slide/trang 8–15)

- Khái niệm hệ truyền động (power train): động cơ + hệ truyền lực (slide 8–9) | CRITICAL | > động cơ đốt trong biến nhiên liệu thành mô-men xoắn để kéo xe
- Phân loại / Thành phần:
  - Động cơ đốt trong: nguyên lý kỳ (2 kỳ, 4 kỳ), loại (thẳng hàng, chữ V, đối đỉnh, hình tròn) (slide 10–11)
  - Nhiên liệu: xăng, diesel, LPG, hybrid (slide 10)
  - Phun nhiên liệu: gián tiếp (PFI) và trực tiếp (slide 10, 14–15)
  - Thành phần chính: piston, trục khuỷu, xi-lanh, trục cam, bugi (xăng), kim phun (diesel) (slide 12)
- So sánh: xăng dùng bugi đánh lửa; diesel tự cháy do nén; phun trực tiếp đốt hiệu quả hơn phun gián tiếp (slide 12, 14–15)
- | FORMULAR | > Chu trình 4 kỳ: nạp → nén → nổ (cháy sinh công) → xả (slide 13)
- | FORMULAR | > Chu trình 2 kỳ: nạp và xả chồng nhau, cổng nạp, cổng xả và cổng truyền (slide 13)

```ascii
4 kỳ: [Nạp] -> [Nén] -> [Cháy/Công] -> [Xả]
2 kỳ: [Nén + nạp | Cháy + xả] trong một vòng quay
```

Tham khảo thêm: sơ đồ phun trực tiếp xăng và diesel (slide 14), phun gián tiếp (slide 15)

<!-- RMB
Xăng: bugi; diesel: nén và kim phun. Phun trực tiếp: đầu phun đưa nhiên liệu vào buồng đốt.
-->

---

## 3. Ly hợp, biến mô, hộp số và vi sai (slide/trang 16–21)

- Khái niệm ly hợp: nối hoặc ngắt mô-men từ động cơ sang hộp số (slide 16) | CRITICAL | > ly hợp đóng để truyền công suất, mở để đổi số trong hộp số sàn
- Phân loại / Thành phần:
  - Biến mô (torque converter): truyền mô-men bằng dòng dầu, không có ly hợp cơ khí; nguyên lý như quạt hai cánh (slide 17)
  - Hộp số sàn (MT): có cơ cấu đồng tốc, trục vào, trục ra, trục trung gian (slide 19)
  - Hộp số tự động (AT): biến mô và bánh răng hành tinh (slide 19–20)
  - Hộp số vô cấp (CVT): tỷ số truyền liên tục (slide 19)
  - Hộp số tự động hóa (AMT): cơ khí điều khiển bằng điện tử (slide 20)
  - Vi sai (differential): cho phép hai bánh sau quay với tốc độ khác nhau khi vào cua (slide 21)
- So sánh: MT tiết kiệm và đơn giản, người lái tự đổi số; AT và CVT êm hơn và tự động; AMT là hộp số sàn có điều khiển điện tử (slide 19–20)
- | FORMULAR | > Chức năng vi sai: hai bánh cùng mô-men, khác tốc độ khi vào cua (slide 21)

```ascii
Động cơ -> [Ly hợp / Biến mô] -> [Hộp số: MT | AT | CVT | AMT] -> [Vi sai] -> [Bánh xe]
```

Tham khảo thêm: sơ đồ hộp số sàn và cơ cấu sang số (slide 19), các loại cần số (slide 20)

<!-- RMB
Biến mô không có ly hợp cơ khí, dùng dầu để truyền mô-men: tương tự hai quạt đối diện.
-->

---

## 4. Lái, treo, khung và thân (slide/trang 22–28)

- Khái niệm hệ lái: chuyển động của vô lăng thành góc đánh lái cho bánh xe (slide 22) | CRITICAL | > hệ lái điện (EPS) có cảm biến mô-men và động cơ trợ lực, điều khiển bằng ECU
- Phân loại / Thành phần:
  - Lái cơ khí: thanh răng-pignon (slide 22)
  - Lái trợ lực thủy lực: dùng bơm dầu (slide 23)
  - Lái trợ lực điện (EPS): cảm biến mô-men, cảm biến tốc độ, motor, ECU (slide 24)
  - Treo: hệ lái và treo trước (slide 25, chỉ có hình); treo nhíp (leaf spring) phía sau trên xe tải (slide 26)
  - Khung và thân: khung gầm (body on frame) cho xe tải, thân liền khung (uni-body) cho xe con (slide 27–28)
- So sánh: body on frame chắc hơn cho xe tải; uni-body nhẹ hơn và cứng vững hơn cho xe con (slide 28)
- | FORMULAR | > Lái điện: cảm biến mô-men và tốc độ xe → ECU → motor trợ lực (slide 24)

```ascii
Vô lăng -> [Cảm biến mô-men] -> ECU -> [Motor trợ lực] -> [Thanh răng] -> Bánh xe
```

Tham khảo thêm: chức năng khung và thân (aerodynamics, bảo vệ người ngồi, lắp đặt hệ thống khác) (slide 27)

<!-- RMB
Lái cơ khí: người lái tự ra lực. Lái trợ lực: giảm lực đánh lái. Lái điện: ECU điều khiển lực trợ.
-->

---

## 5. Hệ phanh (slide/trang 29–33)

- Khái niệm hệ phanh: đưa áp suất thủy lực từ bàn đạp đến má phanh, tạo lực hãm bánh xe (slide 29) | CRITICAL | > lực phanh được khuếch đại qua trợ lực chân không hoặc iBooster trước khi đến xi-lanh chính
- Phân loại / Thành phần:
  - Phanh đĩa: má phanh ép vào đĩa gắn trên bánh xe (slide 31)
  - Phanh tang trống: guốc phanh ép vào trong tang trống (slide 31)
  - Trợ lực chân không (vacuum booster): dùng chênh áp chân không (slide 30)
  - iBooster: trợ lực điện cơ, hỗ trợ theo tình huống khi người lái đạp phanh (slide 30)
  - Phanh tay và phanh đỗ tự động (automatic parking brake) (slide 33)
- So sánh: phanh đĩa dùng ma sát má phanh với đĩa; phanh tang trống dùng guốc phanh ép vào trong tang trống (slide 31)
- | FORMULAR | > Chuỗi khuếch đại lực phanh: lực đạp 250 N × 4 → lực bàn đạp 1000 N; × 4,2 → lực trợ lực 4200 N; × 4,4 → lực phanh 18530 N (slide 32)

```ascii
Chân đạp (250 N) -> [Bàn đạp ×4] -> 1000 N -> [Trợ lực ×4,2] -> 4200 N -> [Xi-lanh chính] -> [Phanh ×4,4] -> 18530 N
```

Tham khảo thêm: vị trí ESP trong chuỗi phanh (slide 32)

<!-- RMB
Chuỗi tỷ lệ 4 × 4,2 × 4,4 ≈ 74 lần từ chân người lái tới má phanh.
-->

---

## 6. ECU và hệ an toàn chủ động (slide/trang 35–41)

- Khái niệm ECU (Electronic Control Unit): bộ điều khiển điện tử cho hệ thống động cơ và an toàn (slide 35) | CRITICAL | > hệ an toàn chủ động (ABS, TCS, ESP) can thiệp trước khi xảy ra tai nạn để giữ ổn định xe
- Phân loại / Thành phần:
  - Quản lý động cơ xăng: cảm biến lưu lượng khí, bướm ga điện tử (ETC), cảm biến oxy, cảm biến tốc độ, kim phun, cảm biến knock, cuộn đánh lửa (slide 35)
  - Quản lý động cơ diesel: bơm cao áp, ray nhiên liệu, cảm biến áp suất, bộ xử lý khí thải SCR và DPF (slide 36)
  - ABS: ngăn bánh bị khóa khi phanh gấp, nhả áp suất trên bánh đó (slide 38)
  - TCS: ngăn bánh trượt khi khởi hành hoặc tăng tốc (slide 39)
  - ESP: ổn định xe bằng phanh từng bánh và điều khiển động cơ, giảm trượt (slide 40–41)
- So sánh: ABS giữ khả năng lái khi phanh; TCS ngăn bánh quay trơn khi tăng tốc; ESP ổn định khi xe trượt ngang (slide 38–41)
- | FORMULAR | > Thiếu lái (understeer): xe quay ít hơn người lái điều khiển; vượt lái (oversteer): xe quay nhiều hơn (slide 41)

```ascii
ESP: [Cảm biến góc lái, tốc độ bánh, gia tốc ngang] -> ECU -> [Phanh từng bánh + điều tiết động cơ]
```

Tham khảo thêm: hình minh họa ABS, TCS, ESP trong hệ thống an toàn chủ động (slide 37)

<!-- RMB
ABS: không để bánh khóa. TCS: không để bánh quay trơn. ESP: không để xe trượt ngang.
-->

---

## 7. An toàn thụ động và ADAS (slide/trang 42–49)

- Khái niệm an toàn thụ động: túi khí, dây an toàn, các cảm biến va chạm để giảm chấn thương khi tai nạn (slide 42) | CRITICAL | > ADAS hỗ trợ người lái nhưng người lái vẫn chịu hoàn toàn trách nhiệm điều khiển xe
- Phân loại / Thành phần:
  - Túi khí: cảm biến va chạm → ASIC → bộ khởi động → túi khí bung bằng khí nitơ (slide 42)
  - ADAS: phanh khẩn cấp, giữ làn, né tránh, bảo vệ người đi bộ, hỗ trợ rẽ và băng ngang, hỗ trợ đi theo khoảng cách hoặc tốc độ, giám sát người lái, hỗ trợ đèn và tầm nhìn, đỗ xe (slide 43)
  - ACC (Adaptive Cruise Control): đo khoảng cách và điều chỉnh tốc độ, có Stop & Go từ 0 đến trên 200 km/h (slide 46)
  - LKS (Lane Keeping Support): theo dõi vị trí xe trong làn, can thiệp lái hoặc phanh (slide 47)
  - Traffic Jam Assist: lái hỗ trợ trong kẹt xe tốc độ 0–60 km/h (slide 48)
  - APA/RPA: tự động đỗ xe bằng 12 cảm biến siêu âm, người lái theo dõi và kích hoạt (slide 49)
- So sánh: ACC điều khiển tốc độ và khoảng cách; LKS điều khiển lái; APA điều khiển cả lái, ga và số (slide 46–49)
- | FORMULAR | > Mức SAE (0–5): Level 1 hỗ trợ một trục; Level 2 hỗ trợ hai trục, người lái giám sát; Level 3 tự lái có điều kiện; Level 4 tự lái trong khu vực; Level 5 không cần người lái (slide 44)

```ascii
Level 1 (một trục) -> Level 2 (hai trục) -> Level 3 (có điều kiện) -> Level 4 (khu vực) -> Level 5 (toàn phần)
```

Tham khảo thêm: sơ đồ thành phần cảm biến radar, lidar, camera, siêu âm (slide 45)

<!-- RMB
Level 2: người lái luôn là người chịu trách nhiệm. Level 3: người lái phải sẵn sàng tiếp quản trong khoảng 10 giây.
-->

---

## 8. Xe hai bánh và powersports (slide/trang 50–55)

- Khái niệm 2WP: đơn vị kinh doanh cho xe hai bánh, xe thể thao (powersports) và xe ba bánh (slide 50) | CRITICAL | > hệ thống 2WP gồm ABS, MSC, ARAS, hệ điều khiển động cơ và kết nối
- Phân loại / Thành phần:
  - Danh mục: ABS mô-tô, MSC, ARAS (hỗ trợ người lái nâng cao), Help Connect (cuộc gọi khẩn cấp qua điện thoại), đồng hồ và infotainment, điều khiển động cơ, điện khí hóa, ESP, giảm chấn bán chủ động (slide 51)
  - Cảm biến và ECU: IMU, cảm biến tốc độ bánh, radar, ESP unit, điều khiển động cơ và cảm biến oxy (slide 52)
  - Các chức năng hỗ trợ: ACC, cảnh báo va chạm phía trước, phát hiện điểm mù, kiểm soát đèo dốc, kiểm soát khởi hành, kiểm soát bánh sau trượt (slide 55)
- So sánh: MSC là chức năng ổn định cho xe mô-tô, khác ESP của ô tô con (slide 51, 55)
- | FORMULAR | > Danh mục hệ thống 2WP = ABS + MSC + ARAS + ESP + điện khí hóa + kết nối (slide 51)

```ascii
Xe hai bánh: [ABS mô-tô] + [MSC] + [ARAS] + [Kết nối khẩn cấp] + [Hệ điều khiển động cơ]
```

Tham khảo thêm: sơ đồ phân loại linh kiện cho xe thể thao và xe nhỏ (slide 53–54)

<!-- RMB
MSC: ổn định xe mô-tô khi phanh và nghiêng. ARAS: hỗ trợ người lái nâng cao.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Phân biệt hệ truyền động (power train) và hệ truyền lực (drive train) (slide 8–9)
- [ ] Phân biệt chu trình 2 kỳ và 4 kỳ (slide 13)
- [ ] Vì sao biến mô có thể thay ly hợp trong hộp số tự động? (slide 17)
- [ ] Phân biệt lái cơ khí, lái trợ lực thủy lực và lái điện (slide 22–24)
- [ ] Tính lực phanh cuối cùng trong ví dụ 250 N đạp (slide 32)
- [ ] Phân biệt ABS, TCS và ESP theo chức năng (slide 38–41)
- [ ] Liệt kê mức SAE 0 đến 5 và trách nhiệm người lái ở từng mức (slide 44)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 44: nhãn "Level 2 (2.5)" và "Level 4/5" không có trong bảng SAE chuẩn; cần xác nhận cách phân loại trong bài giảng
- [ ] Slide 46: ký hiệu "1R1V" và "MRR/LRR" là thuật ngữ cảm biến radar; cần giải thích đầy đủ
- [ ] Slide 42: sơ đồ túi khí có nhãn "ASICs" nhưng không rõ chức năng trong chuỗi cảm biến
- [ ] Slide 53–54: danh sách linh kiện đánh số nhưng không đối chiếu được chi tiết ở độ phân giải đã xem
- [ ] Slide 33: không rõ khác biệt giữa phanh tay cơ và phanh đỗ tự động điện trong ví dụ

## Ghi chú nguồn

- Slide 1, 4, 18, 34, 56 là trang tiêu đề, chia phần hoặc cảm ơn. Slide 5 có ảnh cấu trúc Bosch.
- Slide 14–16, 18, 21, 23, 25, 27, 34 có hình minh họa; mình **chưa xem chi tiết** một số hình này, phần chữ trong trang không có hoặc rất ít.
- Slide 29–33 và 42 có ít chữ, nội dung chính nằm trong hình; các hình này đã được đọc bằng ảnh trang.
- Slide 46–49 có văn bản đầy đủ dạng bảng, nội dung được đối chiếu với văn bản trích.
- Slide 53–54 chủ yếu là sơ đồ đánh số; danh sách trong văn bản được dùng làm chuẩn.
