---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: P4 - Safety & Security (P4_Safety_Security.pdf)

> Trước: [[bea/note/P3-N]] · PDF: [P4_Safety_Security.pdf](../pdf/P4_Safety_Security.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức / mẫu · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Mở đầu và ví dụ thực tế (slide 6–8) → Functional safety và ISO 26262 (10–34) → Quy trình, nhóm làm việc và văn hóa an toàn (35–45) → Cyber security: giới thiệu, mật mã và TARA (47–68) → Tính năng bảo mật và lập trình an toàn (69–93)
- Điểm quan trọng nhất: safety bảo vệ con người khỏi rủi ro do lỗi ngẫu nhiên và hệ thống; security bảo vệ hệ thống khỏi kẻ tấn công cố ý; hai mặt có thể ảnh hưởng nhau (slide 14, 95)

---

## 1. Mở đầu: ví dụ thực tế và động lực (slide/trang 6–13)

- Khái niệm an toàn chức năng (functional safety): không có rủi ro không chấp nhận được do hành vi hỏng của hệ thống E/E (slide 15, định nghĩa ISO 26262-1) | CRITICAL | > an toàn chức năng không bao gồm hiệu năng (ví dụ tiếng ồn khi ESP hoạt động)
- Phân loại / Thành phần:
  - Ví dụ thực tế: Boeing 737 MAX (346 người chết trong hai vụ tai nạn), Tesla Model 3 đâm vào xe tải lật (slide 7–8)
  - Tác động của lỗi: an toàn người, thu hồi xe, chi phí, uy tín thương hiệu, trách nhiệm pháp lý (slide 11–12)
  - Luật: §1 trách nhiệm sản phẩm, nhà sản xuất phải bồi thường khi sản phẩm gây chết người hoặc thiệt hại (slide 13)
- So sánh: safety phòng tránh nguy hiểm do lỗi và tai nạn; security phòng tránh nguy hiểm do tấn công và kẻ gian (slide 14)
- | FORMULAR | > "Product safety là sự tự do khỏi rủi ro không thể chấp nhận được gây hại" (slide 14)

```ascii
Malfunction -> Hazard -> Accident -> Tác động (người, môi trường, chi phí, uy tín)
```

Tham khảo thêm: ví dụ "bad safety culture" với thông điệp thiếu CRC trong hệ thống liên quan an toàn (slide 43)

<!-- RMB
Safety: lỗi và tai nạn. Security: kẻ tấn công. Một giải pháp bảo mật có thể làm giảm an toàn, ví dụ kiểm tra RAM hoặc CRC so với CMAC (slide 95).
-->

---

## 2. ISO 26262: phạm vi, cấu trúc và định nghĩa (slide/trang 16–21)

- Khái niệm ISO 26262: tiêu chuẩn an toàn chức năng cho ô tô, dựa trên IEC 61508, phiên bản 2011 cho xe con và 2018 cho xe tải, xe buýt, mô tô (slide 16) | CRITICAL | > ISO 26262 không phải luật, nhưng giúp tránh rủi ro trách nhiệm sản phẩm
- Phân loại / Thành phần:
  - Phạm vi: quản lý an toàn, yêu cầu kỹ thuật ở mức hệ thống, phần cứng và phần mềm, và toàn bộ vòng đời: khái niệm, phát triển, sản xuất, vận hành, bảo trì, hủy bỏ (slide 17)
  - Cấu trúc: 12 phần, hơn 800 trang, hơn 600 yêu cầu (slide 18)
  - Định nghĩa: item, element, system, fault, error, hazard, risk, safety goal (slide 20)
- So sánh: fault là điều kiện bất thường có thể gây hỏng; error là sai lệch giữa giá trị tính được và giá trị đúng; failure là hỏng chức năng xảy ra (slide 20–21)
- | FORMULAR | > risk = xác suất xảy ra tác hại × mức nghiêm trọng của tác hại (slide 20)

```ascii
Fault (vd: pedal quá cao) -> Error (ECU tính sai torque) -> Failure (torque quá lớn) -> Hazard (gia tốc ngoài ý muốn) -> Accident
```

Tham khảo thêm: ví dụ bàn đạp ga trên slide 21, danh sách hazard của hệ thống xe (slide 22)

<!-- RMB
Fault nằm trong thiết bị, error nằm trong tính toán, failure nằm ở đầu ra, hazard là nguồn nguy hiểm cho người.
-->

---

## 3. Lỗi hệ thống và lỗi ngẫu nhiên (slide/trang 23)

- Khái niệm lỗi hệ thống (systematic failure): lỗi có nguyên nhân xác định, chỉ sửa được bằng thay đổi thiết kế hoặc quy trình (slide 23) | CRITICAL | > lỗi hệ thống sửa bằng quy trình phát triển; lỗi ngẫu nhiên sửa bằng cơ chế kiểm soát trong vận hành
- Phân loại / Thành phần:
  - Lỗi hệ thống: có thể ở phần cứng và phần mềm; ví dụ ECU gửi thông điệp CAN theo định dạng cũ (slide 23)
  - Lỗi ngẫu nhiên phần cứng: xảy ra ngẫu nhiên theo phân bố xác suất; ví dụ bit RAM bị kẹt ở 0 hoặc 1 (slide 23)
- So sánh: lỗi hệ thống không dự đoán được bằng xác suất; lỗi ngẫu nhiên phần cứng dự đoán được tương đối chính xác (slide 23)
- | FORMULAR | > Lỗi hệ thống: phòng bằng quy trình phát triển đúng cấp ASIL; lỗi ngẫu nhiên: phòng bằng tỷ lệ hỏng mục tiêu theo ASIL (slide 23)

```ascii
Lỗi hệ thống (thiết kế, quy trình) -> phòng bằng quy trình ISO 26262
Lỗi ngẫu nhiên (phần cứng)        -> phòng bằng cơ chế an toàn và tỷ lệ hỏng λ
```

Tham khảo thêm: bảng nguyên nhân lỗi (hệ thống, ngẫu nhiên) theo phần cứng và phần mềm (slide 23)

<!-- RMB
Phần mềm chỉ có lỗi hệ thống. Phần cứng có cả hai loại.
-->

---

## 4. Rủi ro, mức nguy hiểm và ASIL (slide/trang 24–34)

- Khái niệm ASIL (Automotive Safety Integrity Level): mức độ rủi ro tiềm ẩn của một chức năng khi hỏng, từ A (thấp) đến D (cao) (slide 26) | CRITICAL | > ASIL xác định mức quy trình và số liệu phải áp dụng; QM nghĩa là không liên quan an toàn theo ISO 26262
- Phân loại / Thành phần:
  - S (Severity): S0 không thương tích, S1 nhẹ đến vừa, S2 nặng đến đe dọa tính mạng, S3 nguy hiểm đến tính mạng hoặc tử vong (slide 28)
  - E (Exposure): E1 rất thấp, E2 thấp, E3 trung bình, E4 cao (slide 28)
  - C (Controllability): C1 dễ kiểm soát, C2 bình thường, C3 khó hoặc không kiểm soát được (slide 28)
  - Phương pháp xác định: HARA (Hazard Analysis and Risk Assessment) (slide 27, 30–31)
- So sánh: ASIL cao nghĩa là quy trình và số liệu nghiêm ngặt hơn; QM thì áp dụng quy trình chất lượng thông thường như ISO 9001 hoặc ISO/TS 16949 (slide 26)
- | FORMULAR | > risk = tần suất hỏng hệ thống gây thương tích × mức nghiêm trọng (trọng số) < rủi ro hợp lý cho phép (slide 24)
- | FORMULAR | > ASIL = f(S, E, C) (slide 24)

```ascii
S x E x C  ->  ASIL (QM, A, B, C, D)   (E·C là tích xác suất hỗ trợ bảng HARA)
```

Tham khảo thêm: bảng xác định ASIL theo S, E, C (slide 29), mối quan hệ tần suất – nghiêm trọng (slide 25, 31), bảng HARA với E·C (slide 32)

<!-- RMB
Càng nghiêm trọng (S), càng khó kiểm soát (C), càng thường gặp (E) thì ASIL càng cao.
Ví dụ: S3, E4, C3 cho ASIL D.
-->

---

## 5. Ví dụ phân tích: giữ xe trên dốc (slide/trang 33–34)

- Khái niệm HARA trong ví dụ giữ xe: xác định tình huống lái, lỗi ở mức xe, lỗi ở mức ESP, rồi tính ASIL (slide 33) | CRITICAL | > cùng một lỗi cho ASIL khác nhau tùy tình huống: tài xế trong xe thì QM, không có tài xế thì ASIL C
- Phân loại / Thành phần:
  - Xe đậu trên dốc, tài xế ra ngoài: S3, E3, C3, ASIL C, trạng thái an toàn là xe đứng yên (slide 33)
  - Xe giữ trên dốc, tài xế trong xe: S2, E3, C1, QM, trạng thái an toàn là xe đứng yên (slide 34)
- So sánh: khi tài xế điều khiển được xe (C1) và tốc độ tăng chậm, ASIL giảm xuống QM (slide 33–34)
- | FORMULAR | > Ví dụ: S3 · E3 · C3 → ASIL C; S2 · E3 · C1 → QM (slide 33–34)

```ascii
Lỗi: lực giữ bánh xe quá thấp -> ESP không tạo đủ áp suất phanh -> xe trôi
```

Tham khảo thêm: quy trình từ phân tích rủi ro đến yêu cầu an toàn, khái niệm an toàn hệ thống, phần cứng và phần mềm (slide 35)

<!-- RMB
Tài xế điều khiển được thì C thấp, ASIL giảm. Không có tài xế thì C = C3, ASIL tăng.
-->

---

## 6. Quy trình yêu cầu an toàn và bài nhóm AEB (slide/trang 35–38)

- Khái niệm luồng yêu cầu an toàn: HA&RA (OEM, mức xe) → mục tiêu an toàn → khái niệm an toàn chức năng → khái niệm an toàn kỹ thuật (mức hệ thống) → yêu cầu phần cứng và phần mềm (slide 35) | CRITICAL | > mục tiêu an toàn ở mức xe, yêu cầu an toàn chức năng và kỹ thuật ở các mức sau; mỗi cấp truy vết được về cấp trên
- Phân loại / Thành phần:
  - OEM chịu trách nhiệm mức xe; nhà cung cấp (ví dụ RB) chịu trách nhiệm mức hệ thống (slide 35)
  - Bài nhóm AEB: phanh tự động khi phát hiện tình huống khẩn cấp, DAS gửi yêu cầu giảm tốc đến ESP (slide 36)
  - Yêu cầu an toàn của AEB: ở mức xe và ở mức hệ thống (DAS và ESP) (slide 36, 38)
- So sánh: mỗi chức năng con có ASIL riêng; ví dụ tránh phanh quá thấp có ASIL D, tránh áp lực phanh không mong muốn có ASIL A (slide 38)
- | FORMULAR | > Tên yêu cầu an toàn: "Avoid [lỗi] ..." kèm ASIL (ví dụ: "Avoid too low brake torque" là ASIL D) (slide 38)

```ascii
Mục tiêu an toàn (xe) -> Khái niệm an toàn chức năng -> Khái niệm an toàn kỹ thuật -> Phần cứng / Phần mềm
```

Tham khảo thêm: phân loại yêu cầu theo hàm xe (slide 38)

<!-- RMB
Mục tiêu an toàn là câu "tránh X", yêu cầu là câu "phải làm Y", và mỗi yêu cầu có ASIL riêng.
-->

---

## 7. Nguyên tắc và yêu cầu theo ASIL (slide/trang 39–40)

- Khái niệm nguyên tắc: tổ hợp xác suất và mức nghiêm trọng của lỗi nguy hiểm không được vượt rủi ro hợp lý cho phép (slide 39) | CRITICAL | > bảo vệ khỏi lỗi hệ thống bằng quy trình (robust process); bảo vệ khỏi lỗi ngẫu nhiên phần cứng bằng thiết kế (robust design)
- Phân loại / Thành phần:
  - Lỗi hệ thống: biện pháp phân tích, công cụ, review, checklist, kiểm thử (slide 39)
  - Lỗi ngẫu nhiên: biện pháp kỹ thuật như giám sát, quản lý lỗi, dự phòng (slide 39)
  - Từ QM đến ASIL D: yêu cầu quy trình tăng dần; ASIL D có đánh giá, kiểm chứng và chẩn đoán toàn diện nhất (slide 40)
- So sánh: ASIL cao giảm rủi ro tồn dư nhưng tăng công sức phát triển (slide 40, mũi tên bên phải)
- | FORMULAR | > Mức rủi ro: QM ~ ISO/TS 16949 · ASIL A–B: quy trình ISO 26262 · ASIL C: đánh giá, yêu cầu nghiêm hơn · ASIL D: đầy đủ nhất (slide 40)

```ascii
QM -> A -> B -> C -> D : công sức tăng, rủi ro tồn dư giảm
```

Tham khảo thêm: chi tiết yêu cầu theo ASIL trên slide 40

<!-- RMB
Lỗi hệ thống dùng quy trình để tránh; lỗi ngẫu nhiên dùng thiết kế và cơ chế bảo vệ để kiểm soát.
-->

---

## 8. Văn hóa an toàn (slide/trang 42–45)

- Khái niệm văn hóa an toàn: thái độ của cả tổ chức coi an toàn là trách nhiệm chung, không chỉ của một người (slide 44) | CRITICAL | > "an toàn do một người lo" là tư duy sai; an toàn phải được tích hợp vào quy trình phát triển thường ngày
- Phân loại / Thành phần:
  - Hệ thống phức tạp: công nghệ mới, đặc biệt phần mềm, tạo ra nguyên nhân tai nạn mới (slide 42)
  - Nguyên nhân con người: khoảng trống trong quy trình, che giấu sự thật, thiếu nhận thức về lỗi chưa được tiêu chuẩn bao phủ (slide 44)
  - Cam kết theo ba cấp: lãnh đạo cao nhất, quản lý dự án, kỹ sư phát triển (slide 45)
- So sánh: lãnh đạo cam kết về nguồn lực và chính sách; quản lý dự án chịu trách nhiệm tài nguyên và chuyên gia; kỹ sư giữ thái độ nghi ngờ và báo cáo mọi khoảng trống (slide 45)
- | FORMULAR | > Kỹ sư mới: chịu trách nhiệm không chỉ cho chức năng mà cả hỏng hóc, báo cáo mọi khoảng trống kể cả ngoài phạm vi của mình (slide 45)

```ascii
Lãnh đạo (chính sách, nguồn lực) -> Quản lý dự án (chuyên gia, phạm vi) -> Kỹ sư (nghi ngờ, báo cáo)
```

Tham khảo thêm: ví dụ văn hóa an toàn kém (slide 43)

<!-- RMB
Đặt câu hỏi, không chỉ làm theo. Báo cáo cả khoảng trống nằm ngoài phần việc của mình.
-->

---

## 9. Cyber security: mở đầu và vì sao cần ngày nay (slide/trang 47–56)

- Khái niệm an ninh mạng: công nghệ, quy trình và thực hành bảo vệ mạng, thiết bị, chương trình và dữ liệu khỏi tấn công, hư hại hoặc truy cập trái phép (slide 51) | CRITICAL | > trước đây ô tô là thực thể đơn lẻ, tấn công đòi hỏi truy cập vật lý và thiết bị đắt; ngày nay có kết nối nên bề mặt tấn công lớn hơn
- Phân loại / Thành phần:
  - Ví dụ: Jeep Cherokee bị điều khiển từ xa trên đường cao tốc, Tesla Model X bị tấn công chìa khóa, Tesla Model S bị hack bởi chuyên gia (slide 48–50)
  - Lý do cần bảo mật hiện nay: giao tiếp và độ phức tạp tăng, giao diện mở, mức độ tấn công được chứng minh rẻ, hậu quả chi phí và hình ảnh cao (slide 54)
  - Tiêu chuẩn: ISO/SAE 21434 về kỹ thuật bảo mật ô tô; UNECE WP.29 về phê duyệt loại xe và hệ thống quản lý bảo mật, với mốc 7/2022, 7/2024 và 5/2026 (slide 55)
- So sánh: lĩnh vực IT và viễn thông đã có bảo mật từ 1985–2000; ô tô nhúng theo sau từ khoảng 2005 (slide 54)
- | FORMULAR | > Tấn công cần: truy cập vật lý + thiết bị đắt + kỹ năng cao → ngày nay: kết nối từ xa, chi phí tấn công thấp (slide 52–54)

```ascii
Xe cô lập (vật lý, đắt) -> Xe kết nối (từ xa, rẻ) -> Cần bảo mật ở mọi giao diện
```

Tham khảo thêm: loại bảo mật cần thiết (slide 56)

<!-- RMB
Bảo mật không phải là lựa chọn: quy định (WP.29) đang bắt buộc hệ thống quản lý bảo mật khi phê duyệt loại xe.
-->

---

## 10. Thuật ngữ mật mã: đối xứng, bất đối xứng, tiêu chuẩn kỹ thuật (slide/trang 57–64)

- Khái niệm mật mã đối xứng: hai bên cùng biết một khóa bí mật chung; dùng để mã hóa, giải mã và tạo, kiểm tra mã xác thực thông điệp (MAC) (slide 57–58) | CRITICAL | > khóa đối xứng không chống được người từ chối, vì cả hai đều có khóa
- Phân loại / Thành phần:
  - Mật mã bất đối xứng: mỗi bên có khóa riêng (bí mật) và khóa công khai; dùng để mã hóa bằng khóa công khai và giải mã bằng khóa riêng, hoặc ký bằng khóa riêng và kiểm tra bằng khóa công khai (slide 59–60)
  - Trạng thái kỹ thuật tiên tiến (state-of-the-art): biện pháp tránh rủi ro đã biết, dựa trên kiến thức đã được chứng minh, sẵn sàng sản xuất và thực tế (slide 62)
  - HSM (Hardware Security Module): vùng thực thi riêng cho chức năng bảo mật, bảo vệ khóa và bí mật bằng phần cứng (slide 64)
- So sánh: đối xứng nhanh, cần chia sẻ khóa an toàn; bất đối xứng chậm hơn nhưng không cần chia sẻ khóa riêng (slide 61)
- | FORMULAR | > MAC = tag(K, thông điệp); MAC tạo bằng khóa bí mật, kiểm tra bằng cùng khóa (slide 58)
- | FORMULAR | > Chữ ký số: ký bằng khóa riêng, xác minh bằng khóa công khai (slide 60)

```ascii
Đối xứng:   [Key A] --mã hóa/giải mã--> [Key A]   (cùng một khóa)
Bất đối xứng: [Public] mã hóa  ->  [Private] giải mã   ;   [Private] ký  ->  [Public] xác minh
```

Tham khảo thêm: TARA (slide 65–68), HSM (slide 63–64)

<!-- RMB
Mã hóa dùng khóa công khai để gửi; ký dùng khóa riêng để chứng minh người ký. Đừng nhầm hai chiều.
-->

---

## 11. TARA và tính năng bảo mật (slide/trang 65–84)

- Khái niệm TARA (Threat and Risk Analysis): chuỗi phân tích gồm mục tiêu bảo mật, mô hình hóa mối đe dọa, đánh giá rủi ro, xử lý rủi ro, rồi đưa ra biện pháp, tính năng và khái niệm bảo mật (slide 65–68) | CRITICAL | > đối tượng phân tích là ECU, gọi là TOE (Target of Evaluation)
- Phân loại / Thành phần:
  - Mười tính năng bảo mật: Secure Access, Secure Lifecycle, Secure Flashing, Hardware Interface Protection, Secure In-Vehicle Communication, Trusted Boot, Runtime Manipulation Detection, Secure Data Storage, Secure Logging, Secure Feature Activation (slide 69)
  - Truy cập an toàn (Secure Access): dùng seed và key để xác thực tester hoặc FOTA master, bằng mật mã đối xứng hoặc bất đối xứng (slide 70–79)
  - Vòng đời an toàn (Secure Life Cycle): mô hình vai trò và quyền theo từng giai đoạn: phát triển, kiểm thử, sản xuất, vận hành, phân tích khi có sự cố (slide 80–81)
  - Cập nhật phần mềm an toàn (Secure Flashing): firmware có chữ ký số, băm và xác minh; không hợp lệ thì từ chối (slide 82)
  - Bảo vệ giao diện phần cứng: khóa JTAG hoặc giao diện đặc quyền, kiểm soát bằng bí mật, máy chủ khóa khi sản xuất (slide 83)
  - Giao tiếp an toàn trong xe: MAC bằng AES và khóa chia sẻ trước, MAC rút gọn gửi kèm dữ liệu (slide 84)
- So sánh: Secure Access đối xứng dùng khóa chia sẻ giữa tester và ECU; bất đối xứng dùng cặp khóa để tránh chia sẻ bí mật (slide 72, 75)
- | FORMULAR | > Luồng Secure Access: yêu cầu → ECU gửi seed → tester mã hóa seed bằng Key A → gửi key → ECU so sánh → mở khóa (slide 70–74)

```ascii
Tester  --request-->  ECU  --seed-->  Tester  --Enc(seed, Key A)-->  ECU  --so sánh-->  mở khóa
```

Tham khảo thêm: các slide chi tiết về Secure Access bất đối xứng (75–79), vòng đời (80–81), bảo vệ giao diện (83)

<!-- RMB
Symmetric Secure Access: seed là ngẫu nhiên để chống phát lại. Thiếu seed là lỗ hổng.
Secure Flashing: chỉ ký không đủ, phải xác minh chữ ký trước khi ghi.
-->

---

## 12. Lập trình an toàn (slide/trang 85–93)

- Khái niệm secure coding: viết mã dễ đọc, dễ hiểu, kiểm tra dữ liệu đầu vào, xử lý lỗi, dự đoán trường hợp ngoại lệ (slide 91–92) | CRITICAL | > đừng dựa vào hành vi không xác định (unspecified behavior); luôn kiểm tra dữ liệu đầu vào
- Phân loại / Thành phần:
  - Ví dụ Heartbleed: đọc độ dài do người dùng gửi mà không kiểm tra, memcpy trả về dữ liệu vượt quá vùng hợp lệ (slide 85–86)
  - Ví dụ mã khó hiểu: biểu thức có tác dụng phụ như x++ và x*++x, sizeof(a++) (slide 87–88)
  - Ví dụ có kiểm tra: validate đầu vào, malloc không kiểm tra kích thước đúng, strcpy vượt bộ đệm (slide 89–90)
  - Nguyên tắc: dễ đọc, dễ hiểu, kiểm tra đầu vào, kiểm tra và xử lý lỗi, dự kiến ngoại lệ, dựa vào đặc tả và kiểm thử (slide 91–92)
- So sánh: mã dễ đọc giảm lỗi; mã dựa vào hành vi không xác định gây lỗi khó tái hiện (slide 91)
- | FORMULAR | > memcpy(dest, src, n): copy n byte từ src đến dest, không kiểm tra kích thước đích (slide 85, 93)

```ascii
Heartbleed: request(Length=65535, Data=1 byte) -> memcpy(pD, pS, 65535) -> rò rỉ 65534 byte bộ nhớ
```

Tham khảo thêm: ví dụ memcpy với short int và mảng char, mong đợi 0x1234 (slide 93)

<!-- RMB
Kiểm tra độ dài trước khi copy; dữ liệu do người dùng gửi luôn là không tin cậy.
-->

---

## 13. Tổng kết nhóm và so sánh safety với security (slide/trang 94–95)

- Khái niệm nhóm bảo mật: thiết kế tính năng bảo mật để bảo vệ xe điện mới (slide 94)
- Phân loại / Thành phần:
  - Safety tập trung rủi ro từ lỗi ngẫu nhiên và hệ thống; mục tiêu ngăn gây hại không mong muốn cho người (slide 95)
  - Security tập trung rủi ro từ tấn công cố ý có chủ đích; mục tiêu ngăn người gây hại cố ý cho hệ thống (slide 95)
- So sánh: hai mặt có thể mâu thuẫn; ví dụ kiểm tra RAM và CRC so với CMAC (slide 95)
- | FORMULAR | > Safety: lỗi và tai nạn; Security: tấn công và kẻ gian; ràng buộc: hai mặt phải được phân tích cùng nhau (slide 95)

```ascii
Safety  <-- có thể mâu thuẫn -->  Security
```

---

## Câu hỏi tự kiểm tra

- [ ] Phân biệt safety và security theo nguồn rủi ro và mục tiêu bảo vệ (slide 14, 95)
- [ ] Phân biệt lỗi hệ thống và lỗi ngẫu nhiên phần cứng, và cách phòng ngừa mỗi loại (slide 23, 39)
- [ ] Tính ASIL cho ví dụ S3, E4, C3 (slide 29)
- [ ] Vì sao cùng một lỗi giữ xe có thể là QM hoặc ASIL C tùy tài xế có trong xe không? (slide 33–34)
- [ ] Mô tả luồng Secure Access bằng mật mã đối xứng (slide 70–74)
- [ ] Phân biệt mã hóa bằng khóa công khai và ký bằng khóa riêng (slide 59–60)
- [ ] Vì sao lỗi Heartbleed xảy ra và cách sửa (slide 85–86, 89–90)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 32 (HARA → ASIL): bảng dùng hàng E·C và cột S, chưa rõ ô nào ánh xạ với cột S0 và S1; cần xem bảng gốc để chắc chắn
- [ ] Slide 29: bảng ASIL nguồn từ tài liệu "Functional Safety of Software Determined Systems" (KMC), cần xác nhận có phải tiêu chuẩn chính thức hay bảng hướng dẫn nội bộ
- [ ] Slide 93: đoạn code memcpy với short int và char array; kết quả 0x1234 mong đợi chỉ đúng trên hệ big-endian. Trên hệ little-endian (phổ biến ở ô tô) kết quả là 0x3412, cần giảng viên xác nhận ý đồ
- [ ] Slide 65–68 (TARA): sơ đồ có nhãn "Sec concept" nhưng không ghi rõ đầu ra cuối cùng
- [ ] Slide 71–79: nhiều trang có sơ đồ gần giống nhau (slide 75–79), có thể là các bước trình bày lặp lại; cần xem bản gốc để nắm trình tự đúng

## Ghi chú nguồn

- Slide 1, 4, 41, 46, 96 là trang tiêu đề hoặc cảm ơn. Slide 5 là agenda có chữ.
- Slide 11–12, 17, 22–25, 27–29, 31–33, 35–36, 38, 40, 45, 48–50, 53–56, 57–64, 65–68, 69–84, 93 có sơ đồ, bảng hoặc hình ảnh. Nội dung trong hình đã được đọc bằng ảnh trang. Slide 29 (bảng ASIL) không có chữ trong văn bản, nội dung được đọc từ ảnh.
- Slide 49, 73–79, 85–92 chủ yếu là hình hoặc code; phần văn bản rất ít. Các slide 75–79 gần như lặp nhau.
- Slide 20, 21, 33, 34 có văn bản đầy đủ, số liệu ví dụ đối chiếu được với ảnh.
