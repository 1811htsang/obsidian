---
tags:
- ce124
- ghi-chu-mon-hoc
cap-nhat: 2026-12-28
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 6 - Mạch khuếch đại thuật toán Op-Amp (C6.pdf)

> Trước: [[ce124/note/C5-N|C5-N]] · PDF: [C6.pdf](../pdf/C6.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Cấu tạo và đặc tính Op-Amp (slide 3–7) → Các chế độ hoạt động: khuếch đại hở mạch, khuếch đại hồi tiếp, vi sai và đồng pha (8–14, 21–24) → Đặc tính truyền đạt vòng hở và bão hòa (15–19) → Các thông số cơ bản (25–32) → Bài tập (20)
- Điểm quan trọng nhất: Op-Amp lý tưởng có $A_{OL} \to \infty$, $Z_{in} \to \infty$, $Z_{out} = 0$; khi có hồi tiếp âm, độ lợi chỉ phụ thuộc mạch hồi tiếp chứ không phụ thuộc $A$ (slide 4, 12, 14)

---

## 1. Cấu tạo và đặc tính Op-Amp (slide/trang 3–7)

- Khái niệm Op-Amp: linh kiện khuếch đại độ chênh lệch của hai tín hiệu đầu vào (slide 3) | CRITICAL | > Op-Amp khuếch đại hiệu $v_d = v^+ - v^-$, không khuếch đại tổng hai đầu vào
- Phân loại / Thành phần:
  - Năm cổng: đầu vào đảo (−), đầu vào không đảo (+), nguồn âm $-V_{CC}$, nguồn dương $+V_{CC}$, đầu ra (slide 3)
  - Cấu trúc bên trong ba tầng: tầng vi sai đầu vào, tầng khuếch đại điện áp, tầng đẩy-kéo đầu ra (slide 6)
  - Hầu hết mạch hoạt động trong khoảng $-V_{CC}$ đến $+V_{CC}$ (slide 3)
- So sánh Op-Amp lý tưởng và thực tế (slide 4–5):
  - Lý tưởng: độ lợi vô cùng, trở kháng vào vô cùng, trở kháng ra bằng không, băng thông vô cùng, điện áp bù bằng không
  - Thực tế: độ lợi lớn, trở kháng vào lớn, trở kháng ra nhỏ, băng thông giới hạn, có dòng phân cực và điện áp bù, có nhiễu
- | FORMULAR | > $v_d = v^+ - v^-$ (slide 16)

```ascii
v- ---|-\
       |   >----- v_o
v+ ---|+/
```

<!-- RMB
Op-Amp thực tế ghi nhớ: lợi lớn, vào lớn, ra nhỏ, băng thông hẹp, có offset.
-->

---

## 2. Khuếch đại hở mạch và đặc tính vòng hở (slide/trang 8–10, 15–19)

- Khái niệm khuếch đại hở mạch: đầu ra để hở, $v_2 = k\,v_1$ với $k = A_V$ là hệ số khuếch đại (slide 9) | CRITICAL | > khi không có hồi tiếp, Op-Amp bị bão hòa rất nhanh nên chỉ dùng khi so sánh
- Phân loại / Thành phần:
  - Mô hình thực tế: $R_i$ đầu vào, $R_o$ đầu ra, nguồn phụ thuộc $kv_1$ (slide 9)
  - Mô hình lý tưởng: $R_i = \infty$, $R_o = 0$ (slide 9)
  - Đặc tính vòng hở: tuyến tính trong vùng $|v_o| < V_{CC}$, bão hòa ở $\pm V_{CC}$ (slide 16)
- So sánh: vùng tuyến tính rất hẹp, $|v_d| < V_{CC}/A$; ngoài vùng này đầu ra bão hòa (slide 16–17)
- | FORMULAR | > $v_o = A\,v_d$ trong vùng tuyến tính (slide 16)
- | FORMULAR | > Điều kiện tuyến tính: $|v_d| < \dfrac{V_{CC}}{A}$ (slide 16–17)
- | FORMULAR | > Ví dụ slide 17: $V_{CC}=15\,\text{V}$, $A=10^5$ thì $|v^+| < \dfrac{15}{10^5} = 150\,\mu\text{V}$

```ascii
v_o
+Vcc  ____________
       /  slope = A
------/---------------- v_d
     /
-Vcc
```

Tham khảo thêm: ví dụ cắt sóng với $V_{CC}=5\,\text{V}$, $A=10^5$, $v^+ = 100\sin 2\pi t\ \mu\text{V}$ cho $v_o$ bị cắt ở $\pm 5\,\text{V}$ (slide 18–19)

<!-- RMB
Ví dụ slide 18: $v_o = 10\sin 2\pi t$ bị cắt ở $\pm 5$ V; $\sin 2\pi t = 0{,}5$ cho $t = 1/12$ và $5/12$ s.
-->

---

## 3. Khuếch đại hồi tiếp (slide/trang 10–14)

- Khái niệm hồi tiếp: lấy một phần tín hiệu ra đưa về đầu vào để kiểm soát độ lợi (slide 12) | CRITICAL | > hồi tiếp âm làm độ lợi ổn định, ít phụ thuộc vào $k$; hệ số hồi tiếp $b$ quyết định độ lợi
- Phân loại / Thành phần:
  - Mạch khuếch đại có tải và trở kháng: độ lợi phụ thuộc $R_i$, $R_s$, $R_L$, $R_o$ (slide 10–11)
  - Mạch hồi tiếp qua $R_2$ với $R_1$ phân áp: hệ số hồi tiếp $b = \dfrac{R_1}{R_1+R_2}$ (slide 12–14)
- So sánh: khi $k$ rất lớn, độ lợi không còn phụ thuộc $k$; với $k$ hữu hạn, độ lợi được tính chính xác bằng công thức đầy đủ (slide 14)
- | FORMULAR | > Khuếch đại có tải: $v_2 = k\,v_1\dfrac{R_L}{R_L+R_o}$ (slide 11)
- | FORMULAR | > Khuếch đại điện áp có $R_s$: $A_V = \dfrac{v_2}{v_s} = \dfrac{k\,R_i}{R_i+R_s}$ (slide 10)
- | FORMULAR | > Độ lợi hồi tiếp: $\dfrac{v_2}{v_s} = \dfrac{R_2 k}{R_2 + R_1 - R_1 k} = \dfrac{(1-b)\,k}{1-bk}$, $b = \dfrac{R_1}{R_1+R_2}$ (slide 14)
- | FORMULAR | > Khi $k \to \infty$: $\dfrac{v_2}{v_s} \to -\dfrac{R_2}{R_1}$ (suy ra từ công thức slide 14)

```ascii
v_s --R1--+-- v_1 --[ k v_1 ]-- v_2
          |                     |
          +------R2-------------+   (hồi tiếp âm)
```

Tham khảo thêm: ví dụ tìm hệ số khuếch đại và biểu diễn theo tỷ lệ $b$ (slide 13–14), bài tập tìm $v_2/v_1$ với $R_1 = 10\,\text{k}\Omega$, $R_2 = 50\,\text{k}\Omega$, $R_i = 500\,\text{k}\Omega$, $A = 10^5$, $R_o = 0$ (slide 20)

<!-- RMB
$k \to \infty$: độ lợi chỉ phụ thuộc tỷ lệ điện trở hồi tiếp. Đây là cơ sở của mạch khuếch đại đảo.
-->

---

## 4. Các chế độ tín hiệu: vi sai và đồng pha (slide/trang 21–24)

- Khái niệm chế độ vi sai (differential mode): tín hiệu đưa vào hai đầu vào ngược pha (slide 21–23) | CRITICAL | > tín hiệu có ích khuếch đại mạnh, nhiễu đồng pha bị triệt tiêu
- Phân loại / Thành phần:
  - Vi sai đơn đầu (single-ended): một đầu vào nhận tín hiệu, đầu còn lại nối đất (slide 22–23)
    - (a) đưa vào đầu đảo: đầu ra ngược pha với đầu vào (slide 22)
    - (b) đưa vào đầu không đảo: đầu ra cùng pha với đầu vào (slide 22)
  - Vi sai đôi (double-ended): hai đầu vào đều có tín hiệu, ngược pha nhau (slide 23)
  - Chế độ đồng pha (common mode): hai đầu vào có cùng pha, tần số, biên độ, đầu ra bằng không (slide 24)
- So sánh: vi sai khuếch đại, đồng pha bị triệt tiêu; nhiễu xuất hiện đồng thời ở hai đầu vào sẽ bị khử (slide 24)
- | FORMULAR | > Điện áp vi sai: $v_d = v^+ - v^-$; điện áp đồng pha: $v_{cm} = \dfrac{v^+ + v^-}{2}$ (chuẩn, không có trong slide)

```ascii
Nhiễu chung (cùng pha) ---> bị triệt tiêu ở đầu ra
Tín hiệu có ích (vi sai) ---> khuếch đại
```

<!-- RMB
Đảo: ngược pha. Không đảo: cùng pha. Đồng pha: đầu ra bằng không.
-->

---

## 5. Các thông số cơ bản (slide/trang 25–32)

- Khái niệm thông số Op-Amp: đặc tính thực tế cần biết để thiết kế, gồm CMRR, độ lợi hở, điện áp ra tối đa, offset, dòng phân cực, trở kháng, slew rate (slide 25) | CRITICAL | > CMRR, $A_{OL}$, $V_{OS}$, $I_{BIAS}$ và slew rate là năm thông số hay gặp nhất khi thiết kế
- Phân loại / Thành phần:
  - Hệ số triệt đồng pha CMRR: tỷ lệ khuếch đại vi sai trên đồng pha (slide 26)
  - Độ lợi vòng hở $A_{OL}$: khuếch đại nội tại khi không có linh kiện ngoài, thường khoảng $200\,000$, tương đương $106\,\text{dB}$ (slide 27)
  - Điện áp ra tối đa $V_{O(p-p)}$: nhỏ hơn $V_{CC}$, phụ thuộc tải (slide 28)
  - Điện áp bù đầu vào $V_{OS}$: chênh lệch điện áp hai đầu vào để đầu ra bằng không, chỉ có ở Op-Amp thực tế (slide 29)
  - Dòng phân cực $I_{BIAS}$ và dòng bù $I_{OS}$: $I_{BIAS}$ là trung bình hai dòng vào, $I_{OS}$ là chênh lệch (slide 30)
  - Trở kháng vào $Z_{IN(d)}$, $Z_{IN(cm)}$ và trở kháng ra $Z_{OUT}$ (slide 31)
  - Slew rate: khả năng đầu ra theo kịp tín hiệu ở tần số cao (slide 32)
- So sánh: CMRR càng lớn càng tốt; $V_{O(p-p)}$ phụ thuộc tải, ví dụ KA741 với $V_{CC}=15\,\text{V}$ cho $13\,\text{V}$ khi tải $2\,\text{k}\Omega$ và $14\,\text{V}$ khi tải $10\,\text{k}\Omega$ (slide 28)
- | FORMULAR | > $\text{CMRR} = \dfrac{A_{OL}}{A_{cm}}$, với $A_{OL} \approx 200\,000$, $A_{cm} < 1$ (slide 26)
- | FORMULAR | > $\text{CMRR} = 100\,000$ nghĩa là tín hiệu có ích được khuếch đại gấp $100\,000$ lần tín hiệu nhiễu (slide 26)
- | FORMULAR | > $\text{CMRR}\,(\text{dB}) = 20\log_{10}\dfrac{A_{OL}}{A_{cm}}$ (chuẩn, slide ghi "tính theo dB" không có công thức)
- | FORMULAR | > $A_{OL}\,(\text{dB}) = 20\log_{10}(200\,000) \approx 106\,\text{dB}$ (slide 27)
- | FORMULAR | > $I_{BIAS} = \dfrac{I_{B^+} + I_{B^-}}{2}$, $I_{OS} = |I_{B^+} - I_{B^-}|$ (slide 30, dạng chuẩn)

```ascii
Thông số lý tưởng ------------> Thông số thực tế
A = inf       ----------> A_OL ~ 2e5 (106 dB)
Vos = 0       ----------> Vos ~ mV
Zout = 0      ----------> Zout nhỏ nhưng khác 0
BW = inf      ----------> giới hạn, đo bằng slew rate
```

Tham khảo thêm: ngưỡng áp $V_{O(p-p)}$ phụ thuộc tải (slide 28), sơ đồ trở kháng vi sai và đồng pha (slide 31)

<!-- RMB
Nhớ: CMRR cao, $A_{OL}$ cao, $V_{OS}$ thấp, $I_{BIAS}$ thấp, slew rate cao là Op-Amp tốt.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Liệt kê các đặc tính lý tưởng của Op-Amp (slide 4)
- [ ] Vì sao Op-Amp thực tế có $V_{OS}$ và $I_{BIAS}$? (slide 29–30)
- [ ] Tính khoảng tuyến tính của đầu vào với $V_{CC}=15\,\text{V}$, $A=10^5$ (đáp án $150\,\mu\text{V}$, slide 17)
- [ ] Viết công thức độ lợi hồi tiếp và chứng minh khi $k \to \infty$ thì $v_2/v_s \to -R_2/R_1$ (slide 14)
- [ ] Phân biệt vi sai đơn đầu đảo và không đảo (slide 22)
- [ ] Vì sao nhiễu đồng pha không xuất hiện ở đầu ra? (slide 24)
- [ ] Tính CMRR (dB) khi $A_{OL}=200\,000$, $A_{cm}=1$ (slide 26)
- [ ] KA741 với $V_{CC}=15\,\text{V}$ tải $2\,\text{k}\Omega$ cho $V_{O(p-p)}$ bao nhiêu? (slide 28)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 26: slide ghi CMRR "còn được tính theo dB" nhưng không có công thức, mình ghi công thức chuẩn $20\log_{10}$, cần xác nhận
- [ ] Slide 14: dấu của công thức hồi tiếp phụ thuộc quy ước chiều của $v_1$ và $v_s$; cần đối chiếu với sơ đồ slide 13
- [ ] Slide 17: chữ "10^5" và "A" có vẻ không đồng nhất, mình hiểu $A=10^5$ theo ví dụ slide 18
- [ ] Slide 20: bài tập chưa có lời giải trong slide, cần giảng viên hoặc tự giải theo công thức slide 14
- [ ] Slide 32: slew rate chỉ có khái niệm, chưa có công thức $SR = \left.\dfrac{dv_o}{dt}\right|_{max}$, cần bổ sung
- [ ] Slide 6–7: sơ đồ mạch bên trong nhiều transistor khó đọc ở độ phân giải đã xem, không chắc chắn về tên từng tầng chi tiết

## Ghi chú nguồn

- Slide 1, 2, 33 là trang tiêu đề, mục tiêu hoặc cảm ơn. Slide 2 có mục tiêu có chữ đầy đủ.
- Slide 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 28, 29, 31 có sơ đồ hoặc công thức. Mình đã xem ảnh các trang này.
- Slide 4, 5, 21, 23–27, 30, 32 chủ yếu là chữ và đã được đọc từ văn bản.
- Phần công thức CMRR theo dB, $V_{cm}$, $I_{BIAS}$ bằng công thức và ký hiệu $I_{B^+}$, $I_{B^-}$ là dạng chuẩn mình thêm vào, không có trong slide.
