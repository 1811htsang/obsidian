---
tags:
  - project
---

# Tổng quan ghi chú về project cho CE124

- Linh kiện sử dụng: BJT 2N3904 LINK [2N3904 thegioiic](https://www.thegioiic.com/2n3904-transistor-npn-40v-0-2a-3-chan-to-92)

## Biểu thức sử dụng

Dạng phức tạp:

$$F = \overline{(A + B)(\overline{A} + C)(B + \overline{C})} + \overline{A}\,\overline{B}$$

Dạng rút gọn:

$$F = \overline{B} + A\overline{C}$$

## Bảng chân trị (3 biến $A, B, C$)

| Minterm | $A$ | $B$ | $C$ | $\overline{A}$ | $\overline{B}$ | $\overline{C}$ | $A\overline{C}$ | $X = \overline{(\overline{B} + A\overline{C})}$ | $F$ | Nhánh 2N3904 kích hoạt chính (RTL) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $m_0$ | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | **1** | Q2 tắt ($\overline{B}=1$); Q3, Q4 tắt ($A\overline{C}=0$) |
| $m_1$ | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | **1** | Q2 tắt ($\overline{B}=1$); Q3, Q4 dẫn/tắt cho $A\overline{C}=0$ |
| $m_2$ | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | **0** | Q2 dẫn ($\overline{B}=0$); Q5 bật kéo $X \to 0$, Q7 tắt |
| $m_3$ | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | **0** | Q2 dẫn ($\overline{B}=0$); Q5 bật kéo $X \to 0$, Q7 tắt |
| $m_4$ | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | **1** | Q2 tắt ($\overline{B}=1$); Q3, Q4 tắt cho $A\overline{C}=1$ |
| $m_5$ | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | **1** | Q2 tắt ($\overline{B}=1$); Q3, Q4 dẫn cho $A\overline{C}=0$ |
| $m_6$ | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 | **1** | Q2 dẫn ($\overline{B}=0$); Q6 bật kéo $X \to 0$, Q7 bật |
| $m_7$ | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | **0** | Q2 dẫn ($\overline{B}=0$); Q5 bật kéo $X \to 0$, Q7 tắt |

## Logic gate with BJT

Cổng NOT:

![[Pasted image 20261219155720.png]]

Cổng AND:

![[Pasted image 20261219155753.png]]

Cổng NAND:

![[Pasted image 20261219155806.png]]

Cổng OR:

![[Pasted image 20261219155821.png]]

Cổng NOR:

![[Pasted image 20261219155832.png]]

## Biểu đồ mô phỏng mạch

- LINK [[prj-ce124.txt]]
- | IMG | > ![[Pasted image 20261219213704.png]]

## Bảng linh kiện dự trù

LINK [[BJT Logic Circuit – Parts List.xlsx]]

## Kết quả mô phỏng LTSpice

| IMG | > ![[Pasted image 20261219220203.png]]
