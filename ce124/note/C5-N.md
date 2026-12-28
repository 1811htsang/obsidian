---
tags:
- ce124
- ghi-chu-mon-hoc
cap-nhat: 2026-12-28
---

# Tổng hợp kiến thức cần ghi nhớ: Chương 5 - Transistor hiệu ứng trường FET (C5.pdf)

> Trước: [[ce124/note/C4-N|C4-N]] · PDF: [C5.pdf](../pdf/C5.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Khái niệm và ưu nhược điểm FET (slide 2–4, 7) → Cấu tạo và ký hiệu JFET (4–6) → Nguyên tắc hoạt động và phương trình dòng $I_D$ (8–16) → Đặc tính và phương trình Shockley (17–21) → Phân cực JFET (23–31) → MOSFET: D-MOSFET và E-MOSFET (32–40) → Câu hỏi và bài tập (41, 43)
- Điểm quan trọng nhất: FET điều khiển dòng $I_D$ bằng điện áp $V_{GS}$ qua vùng nghèo, không dùng dòng cực gate. JFET luôn phân cực nghịch mối nối G–S; E-MOSFET cần $V_{GS} > V_{GS(th)}$ mới dẫn (slide 8–9, 38)

---

## 1. Khái niệm và ưu nhược điểm của FET (slide/trang 2–4, 7)

- Khái niệm FET (Field Effect Transistor): transistor điều khiển dòng bằng điện trường, có thể xem như một khóa đóng ở trạng thái bình thường và chuyển dần sang mở khi phân cực (slide 4) | CRITICAL | > dòng $I_D$ phụ thuộc điện áp $V_{GS}$, dòng cực cổng $I_G \approx 0$
- Phân loại / Thành phần:
  - Lịch sử: Lilienfeld đề xuất ý tưởng năm 1930; FET đầu tiên ra đời năm 1959 (Kahng và Atalla) (slide 2)
  - Hai họ chính: JFET và MOSFET (slide 4, 32)
  - Cấu tạo chung: kênh bán dẫn nối Drain và Source, cổng Gate tạo vùng nghèo để bóp kênh (slide 4)
- So sánh với BJT (slide 7):
  - Ưu điểm: trở kháng vào cao, tạp âm thấp, ổn định nhiệt tốt, làm việc ở tần số cao
  - Nhược điểm: hệ số khuếch đại thấp hơn nhiều so với transistor lưỡng cực
- | FORMULAR | > $I_G = 0, \quad I_D = I_S$ (dòng cổng bằng 0, dòng máng bằng dòng nguồn) (slide 21)

```ascii
Gate (điều khiển) --V_GS--> vùng nghèo --bóp kênh--> I_D giữa Drain và Source
```

<!-- RMB
FET: điều khiển bằng điện áp, trở kháng cao. BJT: điều khiển bằng dòng, hệ số khuếch đại cao hơn.
-->

---

## 2. Cấu tạo và ký hiệu JFET (slide/trang 4–6)

- Khái niệm JFET (Junction FET): kênh bán dẫn loại N hoặc P, cổng được nối vào vùng bán dẫn ngược loại (slide 6) | CRITICAL | > JFET kênh N: Drain và Source nối kênh N, Gate nối vào hai vùng P
- Phân loại / Thành phần:
  - JFET kênh N: kênh N, cổng P (slide 6)
  - JFET kênh P: kênh P, cổng N (slide 6)
  - Ký hiệu có mũi tên trên cực G chỉ chiều của mối nối PN (slide 5)
- So sánh: kênh N dùng electron làm hạt tải đa số; kênh P dùng lỗ trống, nên điện áp phân cực ngược dấu (slide 6, 41)

```ascii
JFET kênh N:   D --[ kênh N ]-- S
                        |
                    G (vùng P)
```

<!-- RMB
Kênh N: cổng phân cực âm so với nguồn. Kênh P: ngược lại.
-->

---

## 3. Nguyên tắc hoạt động của JFET (slide/trang 8–16)

- Khái niệm vùng nghèo (depletion): khi $V_{GS}=0$ và $V_{DS}=0$, hai tiếp giáp PN cân bằng và vùng nghèo mở rộng về phía bán dẫn N (vì P được pha tạp đậm hơn) tạo thành kênh dẫn (slide 8) | CRITICAL | > $V_{GS} < 0$ làm vùng nghèo mở rộng, thu hẹp kênh dẫn và giảm $I_D$
- Phân loại / Thành phần, ba trường hợp:
  - $V_{GS}=0$, $V_{DS}=0$: vẫn có dòng hạt tải đa số do kênh tồn tại sẵn (slide 8, 13)
  - $V_{GS}<0$, $V_{DS}=0$: vùng nghèo mở rộng, bóp kênh (slide 9)
  - $V_{GS}<0$, $V_{DS}>0$: electron chạy từ Source sang Drain, dòng $I_D$ đi từ Drain sang Source (slide 10)
  - Bão hòa: khi $V_{GD} = V_P$ hay $V_{DS}=V_G - V_{TH}$, kênh thắt tại gần Drain và $I_D$ không tăng nữa (slide 11, 16)
- So sánh: vùng nghèo gần Drain lớn hơn vùng nghèo gần Source vì chịu ảnh hưởng của cả $V_{GS}$ và $V_{DS}$ (slide 11)
- | FORMULAR | > Độ rộng vùng nghèo: $x_{depl} = \sqrt{\dfrac{2\varepsilon_{Si}}{qN_d}V_{tx}}$ (slide 13)
- | FORMULAR | > Điện thế nội tại: $V_{tx} = \dfrac{kT}{q}\ln\left(\dfrac{N_a N_d}{n_i^2}\right)$ (slide 13)
- | FORMULAR | > Khi có $V_G<0$: $x_{depl} = \sqrt{\dfrac{2\varepsilon_{Si}}{qN_d}\,(V_{tx}-V_G)}$ (slide 14)
- | FORMULAR | > Dọc kênh tại vị trí $y$: $x_{depl}(y) = \sqrt{\dfrac{2\varepsilon_{Si}}{qN_d}\,(V_{tx}-V_G+V_y)}$ (slide 14–15)
- | FORMULAR | > Điện dẫn kênh: $g_o = \dfrac{2q\mu_n N_d\, a\, W}{L}$ (slide 10, 16)
- | FORMULAR | > Dòng máng (vùng tuyến tính): $I_D = g_o\left\{V_D - \dfrac{2}{3}\sqrt{\dfrac{2\varepsilon_{Si}}{qN_d a^2}}\left[(V_D+\Phi_0-V_G)^{3/2}-(\Phi_0-V_G)^{3/2}\right]\right\}$ (1) (slide 10, 16)
- | FORMULAR | > Dòng bão hòa: $I_{D,sat} = g_o\left\{\dfrac{qN_d a^2}{6\varepsilon_{Si}}(\Phi_0-V_G)+\dfrac{2}{3}\sqrt{\dfrac{2\varepsilon_{Si}}{qN_d a^2}}(\Phi_0-V_G)^{3/2}\right\}$ (2) (slide 11, 16)
- | FORMULAR | > Điều kiện bão hòa: $V_D = V_G - V_{TH}$ (slide 16)

```ascii
V_GS = 0 -> kênh rộng, I_DSS
V_GS < 0 -> vùng nghèo nở -> kênh hẹp -> I_D giảm
V_DS tăng đến V_GS - V_P -> thắt kênh -> I_D bão hòa
```

Tham khảo thêm: sơ đồ kênh và vùng nghèo (slide 9, 14–15), đường cong $I_D$ theo $V_{DS}$ với các $V_{GS}$ khác nhau (slide 10)

<!-- RMB
Điều kiện bão hòa: $V_{GS} - V_{DS} = V_P$. Điện áp cắt $V_P$ là điện áp làm kênh hết dẫn.
-->

---

## 4. Đặc tính và phương trình Shockley (slide/trang 17–21)

- Khái niệm đặc tính JFET: đồ thị $I_D$ theo $V_{DS}$ với các giá trị $V_{GS}$ khác nhau (slide 17–19) | CRITICAL | > $V_{GS}=0$ cho $I_{DSS}$ lớn nhất; $V_{GS}$ càng âm, $I_D$ càng nhỏ đến khi bằng 0 tại $V_{GS(off)}$
- Phân loại / Thành phần:
  - Vùng tuyến tính (ohmic) và vùng bão hòa (pinch-off) (slide 20)
  - Điện áp cắt: thông thường $|V_{pinch-off}| = |V_{cut-off}|$ (slide 20)
- So sánh: vùng tuyến tính $I_D$ tăng gần như tuyến tính theo $V_{DS}$; vùng bão hòa $I_D$ gần như không đổi (slide 20)
- | FORMULAR | > Phương trình Shockley: $I_D = I_{DSS}\left(1-\dfrac{V_{GS}}{V_{GS(off)}}\right)^2$ (slide 21)
- | FORMULAR | > Điện áp cắt: $V_{GS(off)} = -V_{P0}$ (slide 21)
- | FORMULAR | > Hệ số truyền dẫn: $g_m = g_{m0}\left(1-\dfrac{V_{GS}}{V_{GS(off)}}\right)$, với $g_{m0} = \left|\dfrac{-2I_{DSS}}{V_{GS(off)}}\right|$ (slide 21)
- | FORMULAR | > Độ lợi điện áp: $A_V = \dfrac{V_0}{V_i} = -g_m Z_0$ (slide 21, xem chỗ chưa hiểu về dấu)

```ascii
I_D = I_DSS (1 - V_GS / V_GS(off))^2
V_GS = 0 -> I_D = I_DSS      V_GS = V_GS(off) -> I_D = 0
```

Để có dòng điện chạy từ Drain sang Source (electron đi từ S sang D) khi $V_{DS} > 0$, $V_{GS}$ phải **chưa chạm tới mức khóa** — tức là nằm **trong khoảng cho phép dẫn**:

$$V_{GS(\text{off})} < V_{GS} \le 0 \quad (\text{hay } V_P < V_{GS} \le 0)$$

- **Nếu $V_{GS} = 0$:** Kênh mở rộng nhất → khi $V_{DS} > 0$, dòng dễ đi nhất (tối đa đạt $I_{DSS}$ ở vùng bão hòa).
- **Nếu $V_{GS}$ âm nhẹ (ví dụ $-1\,\text{V}$ khi $V_{GS(\text{off})} = -4\,\text{V}$):** Vùng nghèo hẹp hơn mức khóa $\to$ $V_{DS} > 0$ vẫn kéo dòng bình thường (nhưng nhỏ hơn $I_{DSS}$).
- **Nếu $V_{GS}$ chạm hoặc âm hơn $V_{GS(\text{off})}$ (ví dụ $\le -4\,\text{V}$):** Kênh bị khóa kín (cut-off) $\to$ dù có $V_{DS} > 0$, dòng $I_D$ vẫn bị chặn (coi như $\approx 0$, trừ khi đánh thủng).

Tham khảo thêm: các điểm đo trên đường cong JFET với $I_{DSS} = 12\,\text{mA}$ (slide 20)

<!-- RMB
Shockley: đặt $V_{GS}=0$ để có $I_{DSS}$, đặt $V_{GS}=V_{GS(off)}$ để có $I_D=0$.

- **$V_{GS(\text{off})}$ / $V_P$ = ngưỡng "tắt" (cutoff):** Càng tiến về $V_{GS(\text{off})}$, dòng càng giảm về $0$.
- **Muốn "mở/dẫn":** Giữ $V_{GS}$ **cao hơn** (ít âm hơn) $V_{GS(\text{off})}$ với kênh N (hoặc thấp hơn/ít dương hơn với kênh P), rồi mới xét $V_{DS}$.
-->

---

## 5. Phân cực JFET (slide/trang 23–31)

- Khái niệm phân cực: đặt điểm làm việc Q cho JFET bằng nguồn một chiều, với mối nối G–S luôn phân cực nghịch (slide 27, 31) | CRITICAL | > JFET phải có $V_{GS} < 0$ (kênh N) để hoạt động; tránh điểm làm việc trôi ra khỏi vùng khuếch đại
- Phân loại / Thành phần:
  - Phân cực cố định (fixed bias) (slide 24–25) | IMG | > ![[JFET Fix Bias.png]]
  - Tự phân cực (self-bias): cổng nối đất qua $R_G$, nguồn có $R_S$ (slide 26–27) | IMG | > ![[JFET Self Bias.png]]
  - Phân cực bằng cầu chia thế (voltage divider): $R_1$, $R_2$ cấp điện cho cổng, ổn định hơn tự phân cực (slide 29–31) | IMG | > ![[JFET VD Bias.png]]
- So sánh: tự phân cực đơn giản, dùng nhiều nhất; cầu chia thế ổn định hơn nhưng phải chọn $R_1$, $R_2$, $R_S$ cẩn thận (slide 31)
- | FORMULAR | > Tự phân cực: $V_{GS} = V_G - V_S = 0 - I_S R_S = -I_D R_S$ (slide 27)
- | FORMULAR | > Đường phân cực tự phân cực: $I_D = -\dfrac{1}{R_S}V_{GS}$ (slide 26)
- | FORMULAR | > Điểm làm việc tự phân cực: $I_D = I_{DSS}\left(1+\dfrac{R_S I_D}{V_{GS(off)}}\right)^2$ (slide 28)
- | FORMULAR | > Cầu chia thế: $V_G = \dfrac{R_2}{R_1+R_2}V_{DD}$, $V_S = I_D R_S$, $V_{GS} = V_G - V_S < 0$ (slide 29, 31)
- | FORMULAR | > Điện áp máng–nguồn: $V_{DS} = V_{DD} - I_D(R_D+R_S)$ (slide 29)

```ascii
Tự phân cực:    V_G = 0,   V_S = I_D R_S,   V_GS = -I_D R_S
Cầu chia thế:   V_G = R_2/(R_1+R_2) V_DD,   V_GS = V_G - I_D R_S
```

Tham khảo thêm: đường phân cực và điểm Q trên đồ thị (slide 26, 29)

<!-- RMB
Tự phân cực: $V_G=0$ nên $V_{GS}$ chỉ phụ thuộc $I_D R_S$. Cầu chia thế: thêm $V_G>0$ để dịch điểm Q.
-->

Phần tương đương Thevenin có thể tìm kiếm tại | IMG | > ![[JFET Fix Bias Thevenin.png]] , | IMG | > ![[JFET Self Bias Thevenin.png]] và | IMG | > ![[JFET VD Bias Thevenin.png]]

- **Phân cực cố định:** $V_{TH} = -V_{GG}$, $R_{TH} = R_G$. Vì nguồn không có RS nên $V_{GS} = V_{TH} = -V_{GG}$.
- **Tự phân cực:** $V_{TH} = 0$, $R_{TH} = R_G$. Phương trình là $V_{GS} = -I_D R_S$.
- **Cầu chia áp:** $V_{TH} = \dfrac{R_2}{R_1+R_2}V_{DD}$, $R_{TH} = R_1 \parallel R_2 = \dfrac{R_1 R_2}{R_1+R_2}$. Phương trình là $V_{GS} = V_{TH} - I_D R_S$.

---

## 6. MOSFET: cấu tạo và phân loại (slide/trang 32–34)

- Khái niệm MOSFET (Metal Oxide Semiconductor FET): cổng cách ly với kênh bằng lớp $SiO_2$, nên dòng cổng gần bằng không (slide 32) | CRITICAL | > MOSFET có hai loại: kênh liên tục (D-MOSFET) và kênh gián đoạn (E-MOSFET)
- Phân loại / Thành phần:
  - D-MOSFET (Depletion mode): có kênh sẵn, làm việc ở cả $V_{GS}<0$ và $V_{GS}>0$ (slide 33–34)
  - E-MOSFET (Enhancement mode): không có kênh sẵn, phải có $V_{GS}$ đủ lớn để tạo kênh (slide 33, 36)
- So sánh: D-MOSFET dẫn khi $V_{GS}=0$; E-MOSFET không dẫn khi $V_{GS}=0$ (slide 35, 38)
- | FORMULAR | > Đặc tính D-MOSFET: dòng $I_D$ phụ thuộc $V_{GS}$, dạng n-channel và p-channel (slide 34)

```ascii
D-MOSFET: [Drain]---[kênh N có sẵn]---[Source], Gate cách bằng SiO2
E-MOSFET: [Drain]---[ không kênh ]---[Source], Gate cách bằng SiO2
```

<!-- RMB
D-MOSFET: "có sẵn kênh" (depletion). E-MOSFET: "phải bơm kênh" (enhancement).
-->

---

## 7. Đặc tính và phân cực MOSFET (slide/trang 35–40)

- Khái niệm đặc tính D-MOSFET: $I_D$ là hàm của $V_{GS}$, với $I_{DSS}$ tại $V_{GS}=0$ (slide 34–35) | CRITICAL | > D-MOSFET thường được phân cực bằng cách nối Gate xuống đất để $V_{GS}=0$ và $I_D = I_{DSS}$
- Khái niệm đặc tính E-MOSFET: $I_D$ tăng theo $V_{GS}$ khi $V_{GS} > V_{GS(th)}$ (slide 37) | CRITICAL | > E-MOSFET dẫn khi $V_{GS}>V_{GS(th)}$; hai cách phân cực là cầu phân áp và hồi tiếp drain
- Phân loại / Thành phần:
  - D-MOSFET: phân cực bằng Gate nối đất (slide 35)
  - E-MOSFET: cầu phân áp (slide 39, 40) và drain-feedback (hồi tiếp từ Drain về Gate qua $R_G$) (slide 38, 40)
- So sánh: E-MOSFET hồi tiếp drain dùng $R_G$ lớn để $V_{GS}=V_{DS}$ (slide 38, 40)
- | FORMULAR | > E-MOSFET: $I_D = K\,(V_{GS}-V_{GS(th)})^2$ (slide 37–39)
- | FORMULAR | > Hệ số K: $K = \dfrac{I_{D(on)}}{(V_{GS}-V_{GS(th)})^2}$ (suy ra từ slide 39)
- | FORMULAR | > Cầu phân áp E-MOSFET: $V_G = \dfrac{R_2}{R_1+R_2}V_{DD}$ (slide 39)
- | FORMULAR | > $V_{DS} = V_{DD} - I_D R_D$ (slide 39)

```ascii
Ví dụ E-MOSFET cầu phân áp: V_DD=24 V, R1=100 kΩ, R2=15 kΩ, R_D=200 Ω
Biết I_D(on)=200 mA tại V_GS=4 V, V_GS(th)=2 V
```

Gợi ý lời giải ví dụ slide 39 (phép tính của mình, cần đối chiếu):

- $K = \dfrac{0{,}2}{(4-2)^2} = 0{,}05\ \text{A/V}^2$
- $V_G = \dfrac{15}{115}\cdot 24 \approx 3{,}13\ \text{V}$, với nguồn nối đất nên $V_{GS} \approx 3{,}13\ \text{V}$
- $I_D = 0{,}05\,(3{,}13-2)^2 \approx 64\ \text{mA}$
- $V_{DS} = 24 - 0{,}064 \cdot 200 \approx 11{,}2\ \text{V}$

Tham khảo thêm: ví dụ E-MOSFET hồi tiếp drain với voltmeter 5 V (slide 40), chưa có đủ dữ liệu để giải

<!-- RMB
E-MOSFET cầu phân áp: $V_G$ tính từ chia áp, $V_{GS}=V_G$ khi nguồn nối đất.
Hồi tiếp drain: $V_{GS}=V_{DS}$ khi không có dòng qua $R_G$.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Kể tên ba cực của JFET và vai trò từng cực (slide 41)
- [ ] Để JFET kênh N hoạt động, $V_{GS}$ dương hay âm? Vì sao? (slide 41)
- [ ] Khi $V_{GS}$ thay đổi, dòng cực Drain thay đổi thế nào? (slide 41)
- [ ] JFET kênh N tự phân cực, $I_D=8$ mA, $R_S=1$ kΩ: tính $V_{GS}$ (đáp án $-8$ V) (slide 41)
- [ ] Hai loại MOSFET cơ bản là gì? (slide 41)
- [ ] E-MOSFET: $V_{GS}$ tăng thì $I_D$ tăng hay giảm? (slide 41)
- [ ] D-MOSFET: $V_{GS}$ giảm thì $I_D$ tăng hay giảm? (slide 41)
- [ ] Viết phương trình Shockley và giải thích $V_{GS(off)}$ (slide 21)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 21: công thức độ lợi ghi $A_V = V_0/V_i - g_m Z_0$ trong văn bản, còn ghi chú chuẩn là $A_V = -g_m Z_0$; cần đối chiếu dấu với giảng viên
- [ ] Slide 35: câu "Để E-MOSFET hoạt động, ta phải cấp cho VGS ... VGS(off)" đúng ra là D-MOSFET, có thể là lỗi đánh máy
- [ ] Slide 36: tiêu đề "Cấu tạo của E-MOSFET" ghi "3 phần" nhưng mô tả chỉ có 2 phần bán dẫn, cần làm rõ
- [ ] Slide 40: voltmeter đo 5 V (tại Gate) nhưng slide không cho $K$ hay $V_{GS(th)}$, nên không tính được $I_D$ và $V_{DS}$ đầy đủ
- [ ] Slide 15: một số công thức (điện trở $R$, điện dẫn $\sigma$, $dR(y)$) trình bày bị chồng chữ, phần suy ra đạo hàm cần xem bản gốc
- [ ] Slide 16: đáp án có dạng $I_{D,sat}$ với $V_D = V_G - V_{TH}$, cần xác nhận ký hiệu $V_{TH}$ và $V_P$ có trùng nhau không

## Ghi chú nguồn

- Slide 1, 42, 44 là trang tiêu đề, cảm ơn hoặc trống. Slide 3 chỉ có tiêu đề, hình minh họa lịch sử.
- Slide 5, 17–19, 22–25, 36 có hình đồ thị hoặc sơ đồ mình **chưa xem chi tiết** (chỉ có tiêu đề và chữ tối thiểu trong văn bản). Riêng slide 17–19 là đồ thị đặc tính JFET, mình chỉ nắm được qua slide 20.
- Slide 10–16, 21, 26, 28–29, 33–34, 37–41, 43 mình đã xem ảnh để lấy đúng công thức và số liệu.
- Slide 43 là sơ đồ bài tập hai tầng khuếch đại BJT ($\beta = 150$), không thuộc nội dung FET; mình chỉ ghi nhận sự có mặt của nó.
- Lời giải ví dụ slide 39 là phép tính của mình, không phải đáp án chính thức.
